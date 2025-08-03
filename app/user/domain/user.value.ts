import { UserEntity } from './user.entity.js'

export class User implements UserEntity {
  public name: string
  public username: string
  public email: string
  public password: string
  public role: string

  constructor(user: UserEntity) {
    this.name = user.name
    this.username = user.username
    this.email = user.email
    this.password = user.password
    this.role = user.role
  }
}
