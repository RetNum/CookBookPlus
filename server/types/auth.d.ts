// 定义角色类型
export type UserRole = 'admin' | 'user' | 'guest'

declare module '#auth-utils' {
  interface User {
    id: number
    username: string
    name: string
    email: string
    avatar_url: string
    role: UserRole
    groups: string[]  // GitLab groups the user belongs to
  }

  interface UserSession {
    user: User
    loggedInAt: number
  }
}

export {}
