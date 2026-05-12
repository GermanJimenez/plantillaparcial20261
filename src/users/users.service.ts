import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  /* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-argument */
  async create(dto: CreateUserDto): Promise<User> {
    await this.ensureUsernameIsUnique(dto.username);

    const user = this.usersRepository.create({
      username: dto.username,
      bio: dto.bio ?? null,
      followers: dto.followers ?? 0,
    });

    return this.usersRepository.save(user);
  }
  /* eslint-enable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-argument */

  findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  private async ensureUsernameIsUnique(username: string) {
    const existing = await this.usersRepository.findOne({ where: { username } });

    if (existing) {
      throw new BadRequestException('Los datos son inválidos');
    }
  }
}