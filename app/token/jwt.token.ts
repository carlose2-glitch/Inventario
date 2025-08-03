import env from '#start/env'

import jwt, { JwtPayload } from 'jsonwebtoken'

export const generateToken = async (id: string, username: string) => {
  return new Promise<string | undefined>((resolve, reject) => {
    const payload = { id, username }
    jwt.sign(payload, env.get('APP_KEY'), { expiresIn: '12h' }, (err, token) => {
      if (err) {
        reject('Err generate token session')
      } else {
        resolve(token)
      }
    })
  })
}

export const verifyToken = async (token: string) => {
  try {
    const decoded = <JwtPayload>jwt.verify(token, env.get('APP_KEY'))
    return decoded
  } catch (error) {
    throw new Error('Token expired or invalid')
  }
}
