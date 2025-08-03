import { inject } from '@adonisjs/core'

import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'
import { verifyToken } from '../../../token/jwt.token.js'
import { UserUseCases } from '../../../user/application/user.use-cases.js'

@inject()
export default class ValidationUserMiddleware {
  constructor(private readonly userCases: UserUseCases) {}
  async handle(ctx: HttpContext, next: NextFn) {
    /**
     * Middleware logic goes here (before the next call)
     */
    const token = ctx.request.header('validate-token')

    if (!token) return ctx.response.badRequest('Token is required')

    const dataToken = await verifyToken(token)

    const user = await this.userCases.findById(dataToken.id)

    if (user?.role !== 'root') return ctx.response.badRequest('This user dont have permission')
    await next()
  }
}
