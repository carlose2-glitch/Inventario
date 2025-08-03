import { inject } from '@adonisjs/core'
import { HttpContext } from '@adonisjs/core/http'
import { createUserValidator, loginValidator } from './validators/user.validators.js'
import { UserUseCases } from '../application/user.use-cases.js'

@inject()
export class UserController {
  constructor(private readonly userUseCases: UserUseCases) {}

  public createUser = async (ctx: HttpContext) => {
    // eslint-disable-next-line prettier/prettier
    const { request } = ctx;
    // eslint-disable-next-line prettier/prettier
    const data = await request.validateUsing(createUserValidator);

    try {
      return await this.userUseCases.create(data)
    } catch (error) {
      return error.message
    }
  }

  public getUsers = async () => {
    try {
      return await this.userUseCases.findAll()
    } catch (error) {
      error.message
    }
  }

  public login = async (ctx: HttpContext) => {
    try {
      const data = await ctx.request.validateUsing(loginValidator)
      const res = await this.userUseCases.login(data)
      if (!res) throw new Error()
      return res
    } catch (error) {
      return ctx.response.badRequest('User or password invalid')
    }
  }
}
