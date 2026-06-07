import { Column, CreateDateColumn, Entity, ObjectIdColumn } from 'typeorm'
import { UserRole } from '../types/role.type'
import { ObjectId } from 'mongodb'

@Entity('users')
export class User {
  @ObjectIdColumn({ name: '_id' })
  id!: ObjectId

  @Column()
  email!: string

  @Column()
  password!: string

  @Column()
  tenantId!: string

  @Column({ type: 'enum', enum: UserRole })
  role!: UserRole

  @Column()
  active!: boolean

  @CreateDateColumn()
  createdAt!: Date
}
