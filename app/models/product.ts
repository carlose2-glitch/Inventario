import { BaseModel, beforeCreate, column } from '@adonisjs/lucid/orm'
import { generateUuid } from '../helpers/generate_id.js'

export default class Product extends BaseModel {
  @column({ isPrimary: true })
  declare id: string

  @column()
  declare name: string

  @beforeCreate()
  static assignUuid(product: Product) {
    product.id = generateUuid()
  }
}
