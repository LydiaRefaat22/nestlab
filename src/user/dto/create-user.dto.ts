export class CreateUserDto {
  firstName: string;
  lastName: string;
  age: any;
  password: string;
  email: string;
  courses?: string[];
  avatar?: string;
}