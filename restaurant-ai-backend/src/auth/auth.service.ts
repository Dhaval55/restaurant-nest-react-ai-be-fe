import {
    Injectable,
    BadRequestException,
    UnauthorizedException,
  } from '@nestjs/common';
  import * as bcrypt from 'bcrypt';
  import { JwtService } from '@nestjs/jwt';
  import { RegisterDto } from './dto/register.dto';
  import { UsersService } from '../users/users.service';
  import { LoginDto } from './dto/login.dto';

  
  @Injectable()
  export class AuthService {
    constructor(
      private readonly usersService: UsersService,
      private readonly jwtService: JwtService,
    ) {}
  
    async register(registerDto: RegisterDto) {
      const existingUser = await this.usersService.findByEmail(
        registerDto.email,
      );
  
      if (existingUser) {
        throw new BadRequestException(
          'Email already exists',
        );
      }
  
      const hashedPassword = await bcrypt.hash(
        registerDto.password,
        10,
      );
  
      const user = await this.usersService.create({
        ...registerDto,
        password: hashedPassword,
      });
  
      return {
        message: 'User registered successfully',
        user,
      };
    }

    async login(loginDto: LoginDto) {
        const user = await this.usersService.findByEmail(
          loginDto.email,
        );
      
        if (!user) {
          throw new UnauthorizedException(
            'Invalid email or password',
          );
        }
      
        const isPasswordMatched = await bcrypt.compare(
          loginDto.password,
          user.password,
        );
      
        if (!isPasswordMatched) {
          throw new UnauthorizedException(
            'Invalid email or password',
          );
        }
      
        const payload = {
          userId: user.id,
          email: user.email,
        };
      
        const accessToken = this.jwtService.sign(payload);
      
        return {
          accessToken,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
        };
      }
    
    async getProfile(userId: number) {
        return this.usersService.findById(
          userId,
        );
      }
  }