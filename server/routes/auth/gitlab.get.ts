export default defineOAuthGitLabEventHandler({
  config: {
    emailRequired: true,
    scope: ['read_user', 'openid', 'profile', 'email', 'read_api']
  },
  async onSuccess(event, { user, tokens }) {
    // 设置用户 session
    await setUserSession(event, {
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        email: user.email,
        avatar_url: user.avatar_url
      },
      loggedInAt: Date.now()
    })

    // 登录成功后重定向到首页
    return sendRedirect(event, '/')
  },
  onError(event, error) {
    console.error('GitLab OAuth error:', error)
    return sendRedirect(event, '/?error=auth_failed')
  }
})
