import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Comment } from '../comments/comment.entity';
import { Post } from '../posts/post.entity';
import { User } from './user.entity';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
  imports: [TypeOrmModule.forFeature([User, Post, Comment]), AuthModule],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}