import { InjectModel } from '@nestjs/mongoose';
import { HttpException, Injectable, NotFoundException } from '@nestjs/common';
import { User } from 'src/schema/User.schema';
import mongoose, { Model } from 'mongoose';
import { Role } from 'src/schema/User.schema';
import { CreateUserDTO } from './dto/CreateUser.dto';
import { UpdateUserDTO } from './dto/UpdateUser.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private UserModel: Model<User>){}

  async onModuleInit() {
  const owner = await this.UserModel.findOne({ role: Role.OWNER });

  if (!owner) {
    const hash = await bcrypt.hash('ownerpassword', 10);

    await this.UserModel.create({
      username: 'owner',
      password: hash,
      role: Role.OWNER,
    });

    console.log('Owner account created');
  }
}

  findUser(){
    return this.UserModel.find();
  }

  async findUserByID(id: string){
    const isValid = mongoose.Types.ObjectId.isValid(id);

    if (!isValid){
      throw new HttpException('ID is invalid', 400);
    }

    const user = await this.UserModel.findById(id);

    if(!user){
      throw new NotFoundException;
    }

    return user;
  }

  async findOne(username: string): Promise<User | null> {
    return this.UserModel.findOne({ username });
  }

  async createUser(createUserDTO: CreateUserDTO){
    const hashedPassword = await bcrypt.hash(createUserDTO.password, 10);

    const user = new this.UserModel({
      username: createUserDTO.username,
      password: hashedPassword,
      role: Role.CUSTOMER
    });

    return user.save();
  }

  async updateUser(id: string, updateUser: UpdateUserDTO){
    const isValid = mongoose.Types.ObjectId.isValid(id);

    if (!isValid){
      throw new HttpException('ID is invalid', 400);
    }

    const user = await this.UserModel.findById(id);

    if (!user){
      throw new NotFoundException();
    }

    if (user.role !== Role.CUSTOMER){
      throw new HttpException('Only customers can be updated', 403);
    }

    // prevent role updates
    if ('role' in updateUser){
      delete (updateUser as any).role;
    }

    const updatedUser = await this.UserModel.findByIdAndUpdate(
      id,
      updateUser,
      { new: true, runValidators: true }
    );

    return updatedUser;
  }

  async deleteUser(id: string){
    const isValid = mongoose.Types.ObjectId.isValid(id);

    if (!isValid){
      throw new HttpException('ID is invalid', 400);
    }

    const user = await this.UserModel.findById(id);

    if (!user){
      throw new NotFoundException();
    }

    if (user.role !== Role.CUSTOMER){
      throw new HttpException('Only customers can be deleted', 403);
    }

    await this.UserModel.findByIdAndDelete(id);

    return { message: 'Customer deleted successfully' };
  }
}
