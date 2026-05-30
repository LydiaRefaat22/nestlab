import { Inject, Injectable } from '@nestjs/common';
import { LOGGER_SERVICE, USER_CONFIG, USER_REPOSITORY } from './config/user.config';
import { LoggerService } from './logger.service';
import { UserRepositoryService } from './user-repository.service';

@Injectable()
export class UserService {
  constructor(
    @Inject(LOGGER_SERVICE) private readonly logger: LoggerService,
    @Inject(USER_CONFIG) private readonly config: { maxAge: number; minAge: number; allowedDomains: string[] },
    @Inject(USER_REPOSITORY) private readonly userRepository: UserRepositoryService,
  ) {
    this.logger.log('UserService initialized');
    this.logger.log(`Config: minAge=${this.config.minAge}, maxAge=${this.config.maxAge}`);
  }

  findAll() {
    this.logger.log('Finding all users');
    return this.userRepository.findAll();
  }
}
