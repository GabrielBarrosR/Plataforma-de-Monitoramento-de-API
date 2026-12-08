import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';
import { Types } from 'mongoose';

@Injectable()
export class ObjectIdPipe implements PipeTransform<string, Types.ObjectId> {
  transform(value: string, _metadata: ArgumentMetadata): Types.ObjectId {
    if (!Types.ObjectId.isValid(value)) {
      throw new BadRequestException('ObjectId não é válido');
    }

    const objectId = new Types.ObjectId(value);

    if (objectId.toHexString() !== value) {
      throw new BadRequestException('ObjectId não é válido');
    }

    return objectId;
  }
}