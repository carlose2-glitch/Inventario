export interface LoginDto {
  username: string
  password: string
}

export interface ChangePasswordDto {
  username: string
  currentPassword: string
  newPassword: string
}

export interface CreateUserDto {
  name: string
  username: string
  email: string
  password: string
  role: string
}
