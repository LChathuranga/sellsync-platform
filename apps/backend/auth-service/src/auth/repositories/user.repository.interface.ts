import { User } from '../entities/user.entity'

export const USER_REPOSITORY = Symbol('USER_REPOSITORY')

export interface IUserRepository {
  findByEmail(email: string): Promise<User | null>
  findById(userId: string): Promise<User | null>
  create(user: Partial<User>): Promise<User | null>
  update(userId: string, updates: Partial<User>): Promise<User | null>
}
