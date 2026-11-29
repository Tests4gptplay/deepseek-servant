import { paths, readJson, type TaskMetadata } from './task-files.js'
import type { FilesSnapshot, FilesStore } from './transactions.js'

/** Only explicit, reciprocal O→P/O links confer control over another Task. */
export function linkedChild(parent: TaskMetadata, child: TaskMetadata): boolean {
  return parent.taskId !== child.taskId && parent.route === 'O' && (child.route === 'P' || child.route === 'O') && child.parent?.taskId === parent.taskId
    && child.parent.owner === parent.owner && (parent.children ?? []).some(link => link.taskId === child.taskId
      && link.objectiveId === child.parent!.objectiveId && link.member === child.owner)
}
const linkedChildFrom = (parent: TaskMetadata, child: TaskMetadata,
  links: readonly NonNullable<TaskMetadata['children']>[number][]): boolean =>
  parent.taskId !== child.taskId && parent.route === 'O' && (child.route === 'P' || child.route === 'O') && child.parent?.taskId === parent.taskId
  && child.parent.owner === parent.owner && links.some(link => link.objectiveId === child.parent!.objectiveId && link.member === child.owner)
export async function taskFamily(files: FilesStore, snapshot: FilesSnapshot, taskId: string,
  readTask = (id: string) => readJson<TaskMetadata>(files, snapshot, paths.task(id))): Promise<TaskMetadata[]> {
  const parent = await readTask(taskId)
  if (!parent) return []
  if (parent.taskId !== taskId) throw new Error('Task metadata identity is inconsistent: ' + taskId)
  const result = [parent]
  const visited = new Set([taskId])
  // Iterative traversal covers every generation without a depth limit or a
  // repository-wide task scan. All edges remain reciprocal and snapshot-scoped.
  for (let index = 0; index < result.length; index++) {
    const current = result[index]!
    const linksByTaskId = new Map<string, NonNullable<TaskMetadata['children']>>()
    for (const link of current.route === 'O' ? current.children ?? [] : []) {
      const id = link.taskId
      const links = linksByTaskId.get(id)
      if (links) links.push(link)
      else linksByTaskId.set(id, [link])
    }
    for (const [id, links] of linksByTaskId) {
      const child = await readTask(id)
      if (!child || child.taskId !== id || !linkedChildFrom(current, child, links)) throw new Error('Task child association is missing or inconsistent: ' + id)
      if (visited.has(id)) throw new Error('Task child association is cyclic: ' + id)
      visited.add(id)
      result.push(child)
    }
  }
  return result
}
