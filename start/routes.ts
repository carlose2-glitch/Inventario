/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import userRoutes from '../app/user/infrastructure/routes/user.routes.js'
import productRoutes from '../app/products/infrastructure/routes/product.routes.js'

router.get('/', async () => {
  return {
    hello: 'world',
  }
})

router.group(userRoutes).prefix('users')
router.group(productRoutes).prefix('products')
