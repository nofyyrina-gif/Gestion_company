import { Controller, Get, Post, Body, Param, Put, Patch, Delete, BadRequestException } from '@nestjs/common';
import { TypeCongeService } from './types-conges.service';
import { CreateTypeCongeDto } from './dto/create-types-conge.dto';
import { UpdateTypeCongeDto } from './dto/update-types-conge.dto';
import { isValidObjectId } from 'mongoose';

@Controller('types-conges')
export class TypeCongeController {
  constructor(private readonly typeCongeService: TypeCongeService) {}

  @Post()
  create(@Body() createTypeCongeDto: CreateTypeCongeDto) {
    return this.typeCongeService.create(createTypeCongeDto);
  }

  @Get()
  findAll() {
    return this.typeCongeService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
   
    if (!isValidObjectId(id)) {
      throw new BadRequestException('ID invalide');
    }
  
    return this.typeCongeService.findOne(id);
  }
  

  @Put(':id')
  replace(@Param('id') id: string, @Body() updateDto: UpdateTypeCongeDto) {
  return this.typeCongeService.update(id, updateDto); // même logique que PATCH
}

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDto: UpdateTypeCongeDto) {
  return this.typeCongeService.update(id, updateDto);
}



  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.typeCongeService.remove(id);
  }
  
  
}
