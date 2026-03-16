
import { UpdateProductDTO } from './dto/UpdateProduct.dto';
import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { CreateProductDto } from './dto/CreateProduct.dto';
import { ProductService } from './product.service';
import { Public } from '../auth/public.decorator';

@Controller('product')
export class ProductController {
  constructor(private productService: ProductService){}
  // Get all
  @Public()
  @Get()
  getAll() {
    return this.productService.findAll();
  }

  // Get by id
  @Public()
  @Get(':id')
  getById(@Param('id') id: string){
    return this.productService.findByID(id);
  }

  // Create
  @Post()
  create(@Body() createProductDTO: CreateProductDto) {
    return this.productService.createProduct(createProductDTO);
  }

  // Update
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDTO: UpdateProductDTO){
    return this.productService.updateProduct(id, updateProductDTO);
  }

  // Delete
  @Delete(':id')
  delete(@Param('id') id: string){
    return this.productService.deleteProduct(id);
  }
}
