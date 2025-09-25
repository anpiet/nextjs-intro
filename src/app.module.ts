import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { PostsController } from './posts/posts.controller';
import { PostsService } from './posts/providers/posts.service';
import { PostsModule } from './posts/posts.module';
import { UsersController } from './users/users.controller';
import { UsersService } from './users/providers/users.service';
import { AuthModule } from './auth/auth.module';
import { AuthService } from './auth/prividers/auth.service';
import { AuthController } from './auth/auth.controller';

@Module({
  imports: [UsersModule, PostsModule, AuthModule],
  controllers: [AppController, PostsController, UsersController, AuthController],
  providers: [AppService, PostsService, UsersService, AuthService],
})
export class AppModule { }
