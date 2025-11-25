import type { H3Event } from 'h3'
import type { UserRole } from '../types/auth.d'

/**
 * 要求用户已登录，否则返回 401
 */
export async function requireAuth(event: H3Event) {
  const session = await getUserSession(event)

  if (!session?.user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized',
      message: 'You must be logged in to access this resource'
    })
  }

  return session.user
}

/**
 * 要求用户具有指定角色之一，否则返回 403
 */
export async function requireRole(event: H3Event, allowedRoles: UserRole[]) {
  const user = await requireAuth(event)

  if (!allowedRoles.includes(user.role)) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden',
      message: `This action requires one of these roles: ${allowedRoles.join(', ')}`
    })
  }

  return user
}

/**
 * 要求用户是管理员
 */
export async function requireAdmin(event: H3Event) {
  return requireRole(event, ['admin'])
}

/**
 * 检查用户是否是资源的所有者或管理员
 * @param event - H3 事件
 * @param ownerId - 资源所有者的用户 ID
 */
export async function requireOwnerOrAdmin(event: H3Event, ownerId: number | string) {
  const user = await requireAuth(event)

  // 管理员可以访问任何资源
  if (user.role === 'admin') {
    return user
  }

  // 检查是否是所有者
  if (String(user.id) !== String(ownerId)) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden',
      message: 'You can only modify your own resources'
    })
  }

  return user
}

/**
 * 获取当前用户（可能为 null）
 */
export async function getCurrentUser(event: H3Event) {
  const session = await getUserSession(event)
  return session?.user || null
}

/**
 * 检查用户是否有指定角色（不抛出错误）
 */
export async function hasRole(event: H3Event, role: UserRole): Promise<boolean> {
  const user = await getCurrentUser(event)
  return user?.role === role
}

/**
 * 检查用户是否是管理员（不抛出错误）
 */
export async function isAdmin(event: H3Event): Promise<boolean> {
  return hasRole(event, 'admin')
}
