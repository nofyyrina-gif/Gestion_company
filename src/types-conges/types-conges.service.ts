import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { TypeConge, TypeCongeDocument } from './schema/types-conge.schema';
import { CreateTypeCongeDto } from './dto/create-types-conge.dto';
import { UpdateTypeCongeDto } from './dto/update-types-conge.dto';

@Injectable()
export class TypeCongeService {
  typeConge: any;
  constructor(
    @InjectModel(TypeConge.name) private typeCongeModel: Model<TypeCongeDocument>,
  ) {}

  async create(createTypeCongeDto: CreateTypeCongeDto): Promise<TypeConge> {
    const created = new this.typeCongeModel(createTypeCongeDto);
    return created.save();
  }

  async findAll(): Promise<TypeConge[]> {
    return this.typeCongeModel.find().exec();
  }

  async findOne(id: string): Promise<TypeConge> {
   
    if (!isValidObjectId(id)) {
      throw new BadRequestException('ID invalide');
    }
    return await this.typeCongeModel.findOne({_id:id}) as TypeConge;
  }

  async update(id: string, updateDto: UpdateTypeCongeDto) {
    console.log("id");
    
    if (!isValidObjectId(id)) {
      throw new BadRequestException('ID invalide');
    }
  
    const updated = await this.typeCongeModel.findByIdAndUpdate(id, updateDto, {
      new: true,
    });
  
    if (!updated) {
      throw new NotFoundException('Type de congé non trouvé');
    }
  
    return updated;
  }

  async remove(id: string): Promise<any> {
    const deleted = await this.typeCongeModel.findByIdAndDelete(id);
    if (!deleted) {
      throw new NotFoundException(`Type de congé avec ID ${id} introuvable`);
    }
    return { message: 'Type de congé supprimé avec succès' };
  }
  
  
}
