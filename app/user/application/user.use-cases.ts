import { inject } from '@adonisjs/core'
import { UserRepository } from '../domain/user.repository.js'
import { LoginEntity, UserEntity } from '../domain/user.entity.js'
import { User } from '../domain/user.value.js'
import { generateToken } from '../../token/jwt.token.js'

@inject()
export class UserUseCases {
  constructor(private readonly userRepository: UserRepository) {}
  /*crear usuario */
  public create = async (user: UserEntity) => {
    // eslint-disable-next-line prettier/prettier
    const newUser = new User(user);

    // eslint-disable-next-line prettier/prettier
      return await this.userRepository.create(newUser);
  }
  /*obtener usuarios*/
  public findAll = async () => {
    return await this.userRepository.findAll()
  }
  /*login */
  public login = async (login: LoginEntity) => {
    const user = await this.userRepository.login(login)
    if (user?.id) {
      const dataToken = await generateToken(user.id, user.username)

      return {
        user,
        dataToken,
      }
    }
  }

  public findById = async (id: string) => {
    return await this.userRepository.findById(id)
  }
}
