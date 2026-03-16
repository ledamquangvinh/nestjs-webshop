import { IsString } from "class-validator";
import { Role } from "src/schema/User.schema";

export class UpdateUserDTO{
  @IsString()
  username: string;

  @IsString()
  password: string;
  
  role: Role;
}