import User from '#models/user'
import encryption from '@adonisjs/core/services/encryption'

import { LoginEntity, UserEntity } from '../../domain/user.entity.js'
import { UserRepository } from '../../domain/user.repository.js'

import { Exception } from '@adonisjs/core/exceptions'

export class UserPostgreRepository implements UserRepository {
  public create = async (user: UserEntity): Promise<UserEntity> => {
    const { password, ...dataUser } = user
    try {
      const findUser = await User.query().where('username', dataUser.username).first()
      const model = new User()
      if (findUser) {
        throw new Exception('this user already exist', { status: 401 })
      }
      return await model.fill({ ...dataUser, password: encryption.encrypt(password) }).save()
    } catch (error) {
      return error.message
    }
  }
  public findAll = async (): Promise<UserEntity[] | []> => {
    return await User.all()
  }

  public login = async ({ username, password }: LoginEntity): Promise<UserEntity | null> => {
    try {
      const user = await User.findByOrFail({ username })

      if (password === encryption.decrypt(user.password)) return user
      return null
    } catch (error) {
      throw error
    }
  }

  public findById = async (id: string): Promise<UserEntity | null> => {
    try {
      const user = await User.findByOrFail({ id })

      return user
    } catch (error) {
      throw new Error('User not found')
    }
  }
}
