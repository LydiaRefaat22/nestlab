import { User } from '../../user/entities/user.entity';

export class Course {
  name: string;
  grade: string;
  students: User[];
}