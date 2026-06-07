import {
  ConflictException,
  Inject,
  InternalServerErrorException,
  Injectable,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { USER_REPOSITORY } from './repositories/user.repository.interface'
import type { IUserRepository } from './repositories/user.repository.interface'
import { JwtPayload } from './types/jwt-payload.type'
import {
  AccessTokenResponse,
  TokenPairResponse,
  ValidateAccessTokenResult,
} from './types/auth-response.type'
import { SignupDto } from './dto/signup.dto'

@Injectable()
export class AuthService {
  private readonly accessTokenTtlSeconds: number
  private readonly refreshTokenTtlSeconds: number

  constructor(
    private readonly jwtService: JwtService,
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {
    this.accessTokenTtlSeconds = parseInt(
      process.env.JWT_ACCESS_EXPIRES_IN || '900',
      10,
    )
    this.refreshTokenTtlSeconds = parseInt(
      process.env.JWT_REFRESH_EXPIRES_IN || '604800',
      10,
    )
  }

  async signup(payload: SignupDto): Promise<TokenPairResponse> {
    const existingUser = await this.userRepository.findByEmail(payload.email)

    if (existingUser) {
      throw new ConflictException('Email already registered')
    }

    const createdUser = await this.userRepository.create({
      email: payload.email,
      password: payload.password,
      tenantId: payload.tenantId,
      role: payload.role,
      active: true,
    })

    if (!createdUser) {
      throw new InternalServerErrorException('Failed to create user')
    }

    const jwtPayload: JwtPayload = {
      sub: createdUser.id.toHexString(),
      email: createdUser.email,
      role: createdUser.role,
      tenantId: createdUser.tenantId,
    }

    const accessToken = await this.jwtService.signAsync(jwtPayload, {
      expiresIn: this.accessTokenTtlSeconds,
    })
    const refreshToken = await this.jwtService.signAsync(jwtPayload, {
      expiresIn: this.refreshTokenTtlSeconds,
    })

    return {
      accessToken,
      refreshToken,
      tokenType: 'Bearer',
      expiresIn: this.accessTokenTtlSeconds,
    }
  }

  async login(email: string, password: string): Promise<TokenPairResponse> {
    const user = await this.userRepository.findByEmail(email)
    if (!user || user.password !== password || !user.active) {
      throw new UnauthorizedException('Invalid credentials or inactive user')
    }

    const payload: JwtPayload = {
      sub: user.id.toHexString(),
      email: user.email,
      role: user.role,
      tenantId: user.tenantId,
    }

    const accessToken = await this.jwtService.signAsync(payload, {
      expiresIn: this.accessTokenTtlSeconds,
    })
    const refreshToken = await this.jwtService.signAsync(payload, {
      expiresIn: this.refreshTokenTtlSeconds,
    })

    return {
      accessToken,
      refreshToken,
      tokenType: 'Bearer',
      expiresIn: this.accessTokenTtlSeconds,
    }
  }

  async refreshToken(refreshToken: string): Promise<AccessTokenResponse> {
    try {
      const decoded =
        await this.jwtService.verifyAsync<JwtPayload>(refreshToken)
      const payload: JwtPayload = {
        sub: decoded.sub,
        email: decoded.email,
        role: decoded.role,
        tenantId: decoded.tenantId,
      }

      const accessToken = await this.jwtService.signAsync(payload, {
        expiresIn: this.accessTokenTtlSeconds,
      })

      return {
        accessToken,
        tokenType: 'Bearer',
        expiresIn: this.accessTokenTtlSeconds,
      }
    } catch (error) {
      Logger.error(
        'Failed to refresh token',
        error instanceof Error ? error.stack : String(error),
      )
      throw new UnauthorizedException('Invalid refresh token')
    }
  }

  async validateAccessToken(token: string): Promise<ValidateAccessTokenResult> {
    try {
      const decoded = await this.jwtService.verifyAsync<JwtPayload>(token)
      return {
        valid: true,
        userId: decoded.sub,
        role: decoded.role,
        tenantId: decoded.tenantId,
      }
    } catch (error) {
      Logger.error(
        'Failed to validate access token',
        error instanceof Error ? error.stack : String(error),
      )
      throw new UnauthorizedException('Invalid access token')
    }
  }

  async getUserById(userId: string) {
    const user = await this.userRepository.findById(userId)

    if (!user) {
      Logger.warn(`User with ID ${userId} not found`)
      throw new NotFoundException('User not found')
    }

    return {
      id: user.id,
      email: user.email,
      tenantId: user.tenantId,
      role: user.role,
      active: user.active,
    }
  }
}
