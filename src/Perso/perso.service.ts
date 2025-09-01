import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreatePersoDto } from './dto/create-perso.dto';
import { UpdatePersoDto } from './dto/update-perso.dto';
import { Perso, PersoDocument } from './Schemas/perso.schema';

@Injectable()
export class PersoService {
  constructor(@InjectModel(Perso.name) private persoModel: Model<PersoDocument>) {}

  create(createPersoDto: CreatePersoDto) {
    
    const newTodo = new this.persoModel(createPersoDto);
    return newTodo.save();
  }

  findAll() {
    const allPerso = this.persoModel.find()
    return allPerso;
  }

  findOne(id: string) {
    const perso = this.persoModel.findById(id).exec();
    if (!perso) throw new NotFoundException('Perso not found');
    return perso;
    
  }

   async update(id: string, updatePersoDto: UpdatePersoDto) {
    const updated = await this.persoModel.findByIdAndUpdate(id, updatePersoDto, { new: true }).exec();
    if (!updated) throw new NotFoundException('Perso not found');
    return updated;
  }

  async remove(id: string) {
    const result = await this.persoModel.findByIdAndDelete(id).exec();
    if (!result) throw new NotFoundException('Perso not found');
  }
}
