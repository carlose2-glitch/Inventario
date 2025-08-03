import vine from '@vinejs/vine'

export const productValidator = vine.compile(
  vine.object({
    name: vine.string(),
  })
)
