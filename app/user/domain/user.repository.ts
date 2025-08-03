import { LoginEntity, UserEntity } from './user.entity.js'

export abstract class UserRepository {
  // eslint-disable-next-line prettier/prettier
  abstract create(user: UserEntity): Promise<UserEntity>;
  abstract findAll(): Promise<UserEntity[] | []>
  abstract login(login: LoginEntity): Promise<LoginEntity | null>
  abstract findById(id: string): Promise<UserEntity | null>
}
