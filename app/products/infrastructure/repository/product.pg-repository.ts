import Product from '#models/product'
import { Exception } from '@adonisjs/core/exceptions'
import { ProductsEntity } from '../../domain/products.entity.js'
import { ProductsRepository } from '../../domain/products.repository.js'

export class ProductPostgreRepository implements ProductsRepository {
  public create = async (product: ProductsEntity): Promise<ProductsEntity> => {
    try {
      const model = new Product()
      const findProduct = await Product.query().where('name', product.name).first()

      if (findProduct) throw new Exception('this products already exist', { status: 401 })
      return await model.fill(product).save()
    } catch (error) {
      return error.message
    }
  }
  public getProducts = async () => {
    return await Product.all()
  }
  public delete = async (id: string): Promise<ProductsEntity | void> => {
    try {
      const product = await Product.find(id)
      if (!product) throw new Error('Product not found')
      return await product?.delete()
    } catch (error) {
      throw new Error(error.message)
    }
  }
}
