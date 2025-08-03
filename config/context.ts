declare module '@adonisjs/core/http' {
  export interface HttpContext {
    user: Partial<string>
  }
}
