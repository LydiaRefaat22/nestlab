import { Injectable } from '@nestjs/common';

@Injectable()
export class UserRepositoryService {
private users: any[] = [];
  findAll() {
    return this.users;
  }

  save(user: any) {
    this.users.push(user);
    return user;
  }
}