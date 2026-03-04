import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './user.schema';
import { Model } from 'mongoose';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private readonly jwtService: JwtService
  ){}

  async register(registerDto: RegisterDto) {
    const {username, password, email} = registerDto

    const exitUser = await this.userModel.findOne({
      $or: [{username}, {email}]
    })

    if (exitUser) {
      throw new BadRequestException('用户名密码不存在')
    }

    const newUser = new this.userModel({
      username, email, password
    })

    await newUser.save()

    const result = newUser.toObject();

    delete result.password

    return result
  }

  async login(loginDto: LoginDto) {
    const {email, password} = loginDto

    // 找用户
    const user = await this.userModel.findOne({email})

    if (!user) {
      throw new UnauthorizedException('邮箱或密码不正确')
    }

    // 校验密码
    const isPasswordValid = await user.comparePassword(password)

      if (!isPasswordValid) {
      throw new UnauthorizedException('邮箱或密码不正确')
    }

    const token = this.jwtService.sign({
      userId: user._id.toString(),
      username: user.username,
      email: user.email
    })

    const userInfo  = user.toObject()
    delete userInfo.password

    return {
      token,
      user:userInfo
    }

  }
}
