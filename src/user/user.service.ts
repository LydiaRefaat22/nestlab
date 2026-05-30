import { Inject, Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { LOGGER_SERVICE, USER_CONFIG } from './config/user.config';
import { LoggerService } from './logger.service';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @Inject(LOGGER_SERVICE) private readonly logger: LoggerService,
    @Inject(USER_CONFIG) private readonly config: { maxAge: number; minAge: number; allowedDomains: string[] },
  ) {
    this.logger.log('UserService initialized');
  }

  async create(createUserDto: CreateUserDto): Promise<User> {
    const existing = await this.userModel.findOne({ email: createUserDto.email });
    if (existing) {
      throw new BadRequestException(`Email ${createUserDto.email} already exists`);
    }
    const user = new this.userModel({
      ...createUserDto,
      age: +createUserDto.age,
    });
    this.logger.log(`Created user with email=${createUserDto.email}`);
    return user.save();
  }

  async findAll(): Promise<User[]> {
    this.logger.log('Finding all users');
    return this.userModel.find().populate('courses').exec();
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userModel.findById(id).populate('courses').exec();
    if (!user) throw new NotFoundException(`User #${id} not found`);
    return user;
  }
}