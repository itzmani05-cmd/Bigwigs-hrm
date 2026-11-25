import { useAuth } from '@/shared/context/AuthContext'

/**
 * What the signed-in user may do on the asset register, from the same
 * permissions the server checks. Actions a role lacks are hidden instead of
 * failing with a 403.
 */
export const useAssetAccess = () => {
  const { hasPermission } = useAuth()
  return {
    create: hasPermission('assets:create'),
    update: hasPermission('assets:update'),
    remove: hasPermission('assets:delete'),
    assign: hasPermission('assets:assign'),
    maintain: hasPermission('assets:maintain'),
    retire: hasPermission('assets:retire'),
    reviewRequests: hasPermission('asset-requests:review'),
    manageSetup: hasPermission('asset-setup:manage'),
  }
}

export type AssetAccess = ReturnType<typeof useAssetAccess>
