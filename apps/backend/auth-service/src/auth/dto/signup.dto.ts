import { IsEmail, IsEnum, IsString, MinLength } from 'class-validator'
import { UserRole } from '../types/role.type'

export class SignupDto {
  @IsEmail()
  email!: string

  @IsString()
  @MinLength(6)
  password!: string

  @IsString()
  tenantId!: string

  @IsEnum(UserRole)
  role!: UserRole
}
