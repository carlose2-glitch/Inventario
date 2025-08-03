import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary()

      table.string('name')
      table.string('username')
      table.string('email')
      table.string('password')
      table.string('role')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
