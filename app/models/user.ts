import { BaseModel, beforeCreate, column } from '@adonisjs/lucid/orm'
import { generateUuid } from '../helpers/generate_id.js'

export default class User extends BaseModel {
  @column({ isPrimary: true })
  declare id: string

  @column()
  declare name: string

  @column()
  declare username: string

  @column()
  declare email: string

  @column()
  declare password: string

  @column()
  declare role: string

  @beforeCreate()
  static assignUuid(user: User) {
    user.id = generateUuid()
  }
}
