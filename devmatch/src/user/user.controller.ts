import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { UpdateUserDTO } from './dto/UpdateUser.dto';
import { CreateUserDTO } from './dto/CreateUser.dto';
import { Roles } from 'src/auth/role.decorator';
import { Role } from 'src/schema/User.schema';


@Controller('user')
export class UserController {
  constructor(private userService: UserService){}

  @Roles(Role.OWNER)
  @Get()
  findAll(){
    return this.userService.findUser();
  }

  // Get by Username
  @Get('by-username')
  findByUsername(@Query('username') username: string){
    return this.userService.findOne(username);
  }

  // Get By ID
  @Get(':id')
  findById(@Param('id') id: string){
    return this.userService.findUserByID(id);
  }

  // Create User (only CUSTOMER will be created by service)
  @Post()
  createUser(@Body() createUserDTO: CreateUserDTO){
    return this.userService.createUser(createUserDTO);
  }

  // Update User
  @Patch(':id')
  updateUser(
    @Param('id') id: string,
    @Body() updateUser: UpdateUserDTO
  ){
    return this.userService.updateUser(id, updateUser);
  }

  // Delete User
  @Delete(':id')
  deleteUser(@Param('id') id: string){
    return this.userService.deleteUser(id);
  }
}
