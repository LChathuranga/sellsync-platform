import { UserRole } from './role.type'

export type JwtPayload = {
  sub: string
  email: string
  role: UserRole
  tenantId: string
}
