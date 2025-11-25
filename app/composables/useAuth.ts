/**
 * 前端权限检查 composable
 * 注意：这只用于 UI 显示控制，真正的权限检查在服务器端
 */
export function useAuth() {
  const { loggedIn, user } = useUserSession()

  // 检查是否是管理员
  const isAdmin = computed(() => user.value?.role === 'admin')

  // 检查是否是指定用户（用于检查资源所有权）
  const isOwner = (authorId: number | string) => {
    return computed(() => String(user.value?.id) === String(authorId))
  }

  // 检查是否可以编辑资源（是所有者或管理员）
  const canEdit = (authorId: number | string) => {
    return computed(() => {
      if (!loggedIn.value) return false
      if (isAdmin.value) return true
      return String(user.value?.id) === String(authorId)
    })
  }

  // 检查是否可以删除资源（是所有者或管理员）
  const canDelete = (authorId: number | string) => {
    return canEdit(authorId)
  }

  return {
    loggedIn,
    user,
    isAdmin,
    isOwner,
    canEdit,
    canDelete
  }
}
