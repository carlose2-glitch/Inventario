import router from '@adonisjs/core/services/router'
import { productsController } from '../dependencies.js'
import { middleware } from '#start/kernel'

export default () => {
  router.post('/', productsController.createProduct).use([middleware.validationUser()])
  router.get('/', productsController.getProducts)
  router.delete('/:id', productsController.deleteProduct).use([middleware.validationUser()])
}
