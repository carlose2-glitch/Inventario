import type { ApplicationService } from '@adonisjs/core/types'
import { UserRepository } from '../app/user/domain/user.repository.js'
import { ProductsRepository } from '../app/products/domain/products.repository.js'

export default class AppProvider {
  constructor(protected app: ApplicationService) {}

  /**
   * Register bindings to the container
   */
  register() {}

  /**
   * The container bindings have booted
   */
  async boot() {
    const { UserPostgreRepository } = await import(
      '../app/user/infrastructure/repository/user.pg-repository.js'
    )

    const { ProductPostgreRepository } = await import(
      '../app/products/infrastructure/repository/product.pg-repository.js'
    )

    this.app.container.singleton(UserRepository, () => {
      return new UserPostgreRepository()
    })

    this.app.container.singleton(ProductsRepository, () => {
      return new ProductPostgreRepository()
    })
  }

  /**
   * The application has been booted
   */
  async start() {}

  /**
   * The process has been started
   */
  async ready() {}

  /**
   * Preparing to shutdown the app
   */
  async shutdown() {}
}
