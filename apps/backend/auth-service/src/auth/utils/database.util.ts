import { BadRequestException } from '@nestjs/common'
import { ObjectId } from 'mongodb'

export const toObjectId = (id: string): ObjectId => {
  if (!ObjectId.isValid(id)) {
    throw new BadRequestException(`Invalid database ID format: ${id}`)
  }
  return new ObjectId(id)
}

export const toStringId = (id: ObjectId): string => {
  if (!id) return ''
  return typeof id === 'string' ? id : id.toHexString()
}
