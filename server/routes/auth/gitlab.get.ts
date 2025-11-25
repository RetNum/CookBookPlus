import { type UserRole } from '../../types/auth.d'

// GitLab group paths that grant admin role
// You can create a group in GitLab and add admin users to it
const ADMIN_GROUPS = ['cs590-admins', 'recipe-admins']

// Fetch user's GitLab groups using the access token
async function fetchUserGroups(accessToken: string, gitlabBaseUrl: string): Promise<string[]> {
  try {
    const response = await $fetch<Array<{ path: string; full_path: string }>>(`${gitlabBaseUrl}/api/v4/groups`, {
      headers: {
        Authorization: `Bearer ${accessToken}`
      },
      query: {
        min_access_level: 10 // At least Guest access
      }
    })

    // Return array of group paths
    return response.map(group => group.path)
  } catch (error) {
    console.error('Failed to fetch user groups:', error)
    return []
  }
}

// Determine role based on group membership
function determineRoleFromGroups(groups: string[]): UserRole {
  // Check if user is in any admin group
  const isAdmin = groups.some(group => ADMIN_GROUPS.includes(group))

  if (isAdmin) {
    return 'admin'
  }
  return 'user'
}

export default defineOAuthGitLabEventHandler({
  config: {
    emailRequired: true,
    scope: ['read_user', 'openid', 'profile', 'email', 'read_api']
  },
  async onSuccess(event, { user, tokens }) {
    const gitlabBaseUrl = useRuntimeConfig().oauth?.gitlab?.baseURL || 'https://coursework.cs.duke.edu'

    // Fetch user's groups from GitLab
    const userGroups = await fetchUserGroups(tokens.access_token, gitlabBaseUrl)
    console.log(`User ${user.username} belongs to groups:`, userGroups)

    // Determine role based on group membership
    const role = determineRoleFromGroups(userGroups)

    // 设置用户 session（包含角色和 groups）
    await setUserSession(event, {
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        email: user.email,
        avatar_url: user.avatar_url,
        role: role,
        groups: userGroups
      },
      loggedInAt: Date.now()
    })

    console.log(`User ${user.username} logged in with role: ${role}`)

    // 登录成功后重定向到首页
    return sendRedirect(event, '/')
  },
  onError(event, error) {
    console.error('GitLab OAuth error:', error)
    return sendRedirect(event, '/?error=auth_failed')
  }
})
