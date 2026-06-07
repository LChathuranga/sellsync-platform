export type TokenPairResponse = {
  accessToken: string
  refreshToken: string
  tokenType: 'Bearer'
  expiresIn: number
}

export type AccessTokenResponse = {
  accessToken: string
  tokenType: 'Bearer'
  expiresIn: number
}

export type ValidateAccessTokenResult = {
  valid: boolean
  userId: string
  role: string
  tenantId: string
}
