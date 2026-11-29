import type { DshModelRoute } from '../adapters/dsh/host-types.js'
import type { FrameworkBackgroundRole, FrameworkClientRole } from './client-contracts.js'

export interface FrameworkRoleModels {
  model?: DshModelRoute
  foreground?: DshModelRoute
  background?: DshModelRoute
  backgroundModels?: Partial<Record<FrameworkBackgroundRole, DshModelRoute>>
}

type CompleteModelRoute = DshModelRoute & { provider: string; model: string }

const complete = (route: DshModelRoute | undefined): CompleteModelRoute | undefined =>
  route?.provider?.trim() && route.model?.trim() ? route as CompleteModelRoute : undefined

export function resolveRoleModel(config: FrameworkRoleModels, role: FrameworkClientRole): { model?: CompleteModelRoute; custom: boolean } {
  const foreground = complete(config.foreground) ?? complete(config.model)
  if (role === 'Foreground') return { model: foreground, custom: false }
  const custom = complete(config.backgroundModels?.[role])
  if (config.backgroundModels !== undefined) return { model: custom ?? foreground, custom: custom !== undefined }
  return { model: complete(config.background) ?? foreground, custom: false }
}
