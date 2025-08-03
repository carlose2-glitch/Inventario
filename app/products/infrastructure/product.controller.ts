import { inject } from '@adonisjs/core'
import { ProductUseCases } from '../application/products.use-cases.js'
import { HttpContext } from '@adonisjs/core/http'
import { productValidator } from './validators/product.validators.js'

@inject()
export class ProductsController {
  constructor(private readonly productUseCase: ProductUseCases) {}

  public createProduct = async (ctx: HttpContext) => {
    const { request } = ctx
    const data = await request.validateUsing(productValidator)
    try {
      return await this.productUseCase.create(data)
    } catch (error) {
      return error.message
    }
  }

  public getProducts = async () => {
    return await this.productUseCase.getProducts()
  }

  public deleteProduct = async (ctx: HttpContext) => {
    try {
      await this.productUseCase.delete(ctx.request.params().id)
      return 'Delete product ok'
    } catch (error) {
      return ctx.response.badRequest(error.message)
    }
  }
}
