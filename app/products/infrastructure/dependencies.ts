import app from '@adonisjs/core/services/app'
import { ProductsController } from './product.controller.js'

export const productsController = await app.container.make(ProductsController)
