import { Injectable } from '@nestjs/common'
import { IUserRepository } from './user.repository.interface'
import { InjectRepository } from '@nestjs/typeorm'
import { User } from '../entities/user.entity'
import { Repository } from 'typeorm'
import { toObjectId } from '../utils/database.util'

@Injectable()
export class TypeOrmUserRepository implements IUserRepository {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  private mapToUserEntity(user: User): User {
    return {
      id: user.id,
      email: user.email,
      password: user.password,
      tenantId: user.tenantId,
      role: user.role,
      active: user.active,
      createdAt: user.createdAt,
    }
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.userRepository.findOne({ where: { email } })
    return user ? this.mapToUserEntity(user) : null
  }

  async findById(userId: string): Promise<User | null> {
    const user = await this.userRepository.findOne({
      where: { id: toObjectId(userId) },
    })
    return user ? this.mapToUserEntity(user) : null
  }

  async create(user: Partial<User>): Promise<User | null> {
    const newUser = this.userRepository.create(user)
    const savedUser = await this.userRepository.save(newUser)
    return this.mapToUserEntity(savedUser)
  }

  async update(userId: string, updates: Partial<User>): Promise<User | null> {
    await this.userRepository.update({ id: toObjectId(userId) }, updates)
    const updatedUser = await this.userRepository.findOne({
      where: { id: toObjectId(userId) },
    })
    return updatedUser ? this.mapToUserEntity(updatedUser) : null
  }
}
