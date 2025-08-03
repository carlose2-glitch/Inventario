import router from '@adonisjs/core/services/router'
import { userController } from '../dependencies.js'

export default () => {
  router.get('/', userController.getUsers)
  router.post('/', userController.createUser)
  router.post('/login', userController.login)
}
