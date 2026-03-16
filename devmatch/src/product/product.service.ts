import { HttpCode, HttpException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';
import { Product } from 'src/schema/Product.schema';
import { CreateProductDto } from './dto/CreateProduct.dto';
import { UpdateProductDTO } from './dto/UpdateProduct.dto';

@Injectable()
export class ProductService {
  constructor(@InjectModel(Product.name) private productModel: Model<Product> ){}

  findAll(){
    return this.productModel.find();
  }

  async findByID(id: string){
    const isValid = mongoose.Types.ObjectId.isValid(id);
    if(!isValid){
      throw new HttpException('invalid id', 400);
    }

    const product = await this.productModel.findById(id);

    if(!product){
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  createProduct(createProductDTO: CreateProductDto){
    const newProduct = new this.productModel(createProductDTO);
    return newProduct.save();
  }

  async updateProduct(id: string, updateProductDTO: UpdateProductDTO){
    const isValid = mongoose.Types.ObjectId.isValid(id);
    if(!isValid){
      throw new HttpException('invalid id', 400);
    }
    const product = await this.productModel.findById(id);

    if(!product){
      throw new NotFoundException('Product not found');
    }

    return this.productModel.findByIdAndUpdate(
      id,
      updateProductDTO,
      { new: true } // return the updated document
    );
  }

  async deleteProduct(id: string){
    const isValid = mongoose.Types.ObjectId.isValid(id);
    if(!isValid){
      throw new HttpException('invalid id', 400);
    }
    const product = await this.productModel.findById(id);

    if(!product){
      throw new NotFoundException('Product not found');
    }

    return this.productModel.findByIdAndDelete(id);
  }
}
