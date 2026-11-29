/** Serializable predicates for the metadata the caller actually consumes.
 * Lists retain absent/new matching members, not merely their current entries. */
export interface FileListSelection {
  /** Parent archive enumeration excludes existing direct child Task namespaces. */
  archiveScope?: { root: string; childTaskIds: readonly string[] }
  /** Exact logical path structure; null matches one complete path segment. */
  pathSegments?: readonly (string | null)[]
  paths?: readonly string[]
  namePrefix?: string
  nameSuffix?: string
  names?: readonly string[]
  excludeNames?: readonly string[]
  /** Existing Worker notification grammar, including legacy URI spellings. */
  workerId?: string
  /** Instance publication consumes only valid registration membership. */
  instanceRegistration?: true
}
interface PreparedFileListSelection {
  archiveChildTaskIds?: ReadonlySet<string>
  paths?: ReadonlySet<string>
  names?: ReadonlySet<string>
  excludeNames?: ReadonlySet<string>
}
const archiveChildMatches = (first: string, childTaskIds: ReadonlySet<string>): boolean => {
  if (childTaskIds.has(first)) return true
  for (let separator = first.indexOf('_'); separator >= 0; separator = first.indexOf('_', separator + 1)) {
    if (childTaskIds.has(first.slice(separator + 1))) return true
  }
  return false
}
const matchesArchiveScope = (path: string, archiveScope: NonNullable<FileListSelection['archiveScope']>,
  childTaskIds?: ReadonlySet<string>): boolean => {
  const { root } = archiveScope
  if (path !== root && !path.startsWith(root + '/')) return false
  const first = path.slice(root.length + 1).split('/')[0]!.toLowerCase()
  return !(childTaskIds
    ? archiveChildMatches(first, childTaskIds)
    : archiveScope.childTaskIds.some(id => first === id.toLowerCase() || first.endsWith('_' + id.toLowerCase())))
}
const matchesPreparedFileSelection = (path: string, selected?: FileListSelection,
  prepared?: PreparedFileListSelection): boolean => {
  if (!selected) return true
  if (selected.pathSegments) {
    const parts = path.split('/')
    if (parts.length !== selected.pathSegments.length
      || selected.pathSegments.some((part, index) => part !== null && part !== parts[index])) return false
  }
  if (selected.archiveScope) {
    if (!matchesArchiveScope(path, selected.archiveScope, prepared?.archiveChildTaskIds)) return false
  }
  if (selected.instanceRegistration) {
    const match = /^(?:instances|heartbeats)\/([^/]+)_Workers(\d+)_([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.json$/i.exec(path)
    if (!match || /[\\\0\r\n]/.test(match[1]!) || match[1] === '.' || match[1] === '..' || !Number.isSafeInteger(Number(match[2]))) return false
  }
  const name = path.slice(path.lastIndexOf('/') + 1)
  if (selected.paths && !(prepared?.paths ? prepared.paths.has(path) : selected.paths.includes(path))) return false
  if (selected.excludeNames && (prepared?.excludeNames ? prepared.excludeNames.has(name) : selected.excludeNames.includes(name))) return false
  if (selected.nameSuffix !== undefined && !name.endsWith(selected.nameSuffix)) return false
  if ((selected.namePrefix !== undefined || selected.names !== undefined)
    && !(selected.namePrefix !== undefined && name.startsWith(selected.namePrefix))
    && !(selected.names && (prepared?.names ? prepared.names.has(name) : selected.names.includes(name)))) return false
  if (selected.workerId !== undefined) {
    const match = /^Worker_(.+)_Planner$/.exec(name) ?? /^Worker_(.+)$/.exec(name)
    if (!match) return false
    try {
      const child = decodeURIComponent(match[1]!)
      if (!child || /[\\/\0\r\n]/.test(child) || child === '.' || child === '..' || child !== selected.workerId) return false
    } catch { return false }
  }
  return true
}
/** Apply the exact serializable selection to the requested metadata. */
export function matchesFileSelection(path: string, selected?: FileListSelection): boolean {
  return matchesPreparedFileSelection(path, selected)
}
const prepareFileSelection = (selected: FileListSelection): [FileListSelection, PreparedFileListSelection] => {
  const stable: FileListSelection = {
    ...selected,
    ...(selected.archiveScope ? { archiveScope: { root: selected.archiveScope.root, childTaskIds: [...selected.archiveScope.childTaskIds] } } : {}),
    ...(selected.pathSegments ? { pathSegments: [...selected.pathSegments] } : {}),
    ...(selected.paths ? { paths: [...selected.paths] } : {}),
    ...(selected.names ? { names: [...selected.names] } : {}),
    ...(selected.excludeNames ? { excludeNames: [...selected.excludeNames] } : {}),
  }
  const prepared: PreparedFileListSelection = {
    ...(stable.archiveScope ? { archiveChildTaskIds: new Set(stable.archiveScope.childTaskIds.map(id => id.toLowerCase())) } : {}),
    ...(stable.paths ? { paths: new Set(stable.paths) } : {}),
    ...(stable.names ? { names: new Set(stable.names) } : {}),
    ...(stable.excludeNames ? { excludeNames: new Set(stable.excludeNames) } : {}),
  }
  return [stable, prepared]
}
/** Compile immutable membership indexes once for one list operation. */
export function compileFileSelection(selected?: FileListSelection): (path: string) => boolean {
  if (!selected) return () => true
  const [stable, prepared] = prepareFileSelection(selected)
  return path => matchesPreparedFileSelection(path, stable, prepared)
}
const mayContainPreparedFiles = (path: string, selected?: FileListSelection,
  prepared?: PreparedFileListSelection): boolean => {
  if (selected?.archiveScope && !matchesArchiveScope(path, selected.archiveScope, prepared?.archiveChildTaskIds)) return false
  const pattern = selected?.pathSegments
  if (pattern) {
    const parts = path.split('/')
    if (parts.length >= pattern.length
      || parts.some((part, index) => pattern[index] !== null && pattern[index] !== part)) return false
  }
  return true
}
/** Prune only directories that cannot contain this exact selected structure.
 * This is not a depth/item cap; every matching Host directory is still visited. */
export function mayContainSelectedFiles(path: string, selected?: FileListSelection): boolean {
  return mayContainPreparedFiles(path, selected)
}
/** Compile recursive descent predicates once for one list operation. */
export function compileMayContainSelectedFiles(selected?: FileListSelection): (path: string) => boolean {
  if (!selected) return () => true
  const [stable, prepared] = prepareFileSelection(selected)
  return path => mayContainPreparedFiles(path, stable, prepared)
}
export const fileSelectionKey = (selected?: FileListSelection): string => selected ? ':' + JSON.stringify(selected) : ''
