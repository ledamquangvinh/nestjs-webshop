import { IsString } from "class-validator";
import { Role } from "src/schema/User.schema";

export class CreateUserDTO{
  @IsString()
  username: string;

  @IsString()
  password: string;
  
  role: Role;
}