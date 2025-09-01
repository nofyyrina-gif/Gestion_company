import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, Types, isValidObjectId } from 'mongoose';
import { Planning, PlanningDocument } from './schema/planning.schema';
import { CreatePlanningDto } from './dto/create-planning.dto';
import { UpdatePlanningDto } from './dto/update-planning.dto';
import { User } from 'src/user/schemas/user.schema';
import { PaginationOptions } from 'src/interfaces/pagination-options.interface';
import { PaginationResult } from 'src/interfaces/pagination-result.interface';
import { PlanningGateway } from './planning.gateway';

@Injectable()
export class PlanningService {


  constructor(
    @InjectModel(Planning.name)
    private readonly planningModel: Model<PlanningDocument>,

    @InjectModel('User')
    private readonly userModel: Model<User>,
    private readonly planningGateway: PlanningGateway,
  ) {}

  async create(dto: CreatePlanningDto, userId: string) {
    const user = await this.userModel.findById(userId);
    if (!user) throw new NotFoundException('Utilisateur introuvable');
  
    const planning = new this.planningModel({
      ...dto,
      userId: new Types.ObjectId(userId),
    });
 
  
  const newPlanning =   await planning.save();


    this.planningGateway.planningCreated(planning);
    return newPlanning;
  }
  
  
  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
  
    const [data, total] = await Promise.all([
      this.planningModel
        .find()
        .populate('userId', 'firstName lastName email')
        .populate('managerIds', 'firstName lastName email')
        .skip(skip)
        .limit(limit)
        .exec(),
      this.planningModel.countDocuments().exec()
    ]);
  
    return {
      data,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }
  

  async findOne(id: string) {
    if (!isValidObjectId(id)) throw new NotFoundException('ID invalide');
    const plan = await this.planningModel
      .findById(id)
      .populate('userId', 'firstName lastName email')
      .populate('managerIds', 'firstName lastName email')
      

    if (!plan) throw new NotFoundException('Planning introuvable');
    return plan;
  }


  async findAllForUser(
    id: string,
    paginationOptions: PaginationOptions = { page: 1, limit: 10 },
  ): Promise<PaginationResult<Planning>> {
    const { page, limit } = paginationOptions;
    const skip = (page - 1) * limit;
    // const userPlanning = await this.planningModel.findOne({userId:new mongoose.Types.ObjectId(id)})
    // console.log(userPlanning)
    const [planning, total] = await Promise.all([
      this.planningModel
        .find({
          $or: [{ userId: new mongoose.Types.ObjectId(id) }],
        })
        .populate('userId', 'lastName firstName email')
        .skip(skip)
        .limit(limit)
        .exec(),
      this.planningModel
        .countDocuments({
          $or: [{ userId: new mongoose.Types.ObjectId(id) }],
        })
        .exec(),
    ]);

    return {
      data: planning,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
  


  async findAllForManager() {
    // 1. Trouver tous les users avec rôle 'managerIds'
    const managers = await this.userModel.find({ roles: 'managerIds' }, '_id').exec();
    const managerIds = managers.map(m => m._id);
  
    // 2. Trouver tous les plannings dont userId est dans cette liste
    return this.planningModel.find({ userId: { $in: managerIds } }).populate('userId', 'firstName lastName roles');
  }
 
  async remove(id: string) {
    const deleted = await this.planningModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('Planning introuvable');

    this.planningGateway.planningDeleted(deleted);
    return { message: 'Planning supprimé avec succès' };
  }


  async search(filters: {
    name?: string;
    date?: string;
    statut?: string;
    priority?: string;
  }) {
    const query: any = {};
  
    if (filters.name) {
      // Recherche insensible à la casse sur "name"
      query.name = { $regex: filters.name, $options: 'i' };
    }
  
    if (filters.date) {
      // On filtre par date, exemple pour la date précise (jour entier)
      // convertit la chaîne en date, et recherche sur la plage du jour
      const day = new Date(filters.date);
      const nextDay = new Date(day);
      nextDay.setDate(day.getDate() + 1);
  
      query.date = { $gte: day, $lt: nextDay };
    }
  
    if (filters.statut) {
      query.statut = filters.statut;
    }
  
    if (filters.priority) {
      query.priority = filters.priority;
    }
  
    return this.planningModel
      .find(query)
      .populate('userId', 'firstName lastName email')
      .populate('managerIds', 'firstName lastName email')
      .exec();
  }
  
  async update(id: string, dto: UpdatePlanningDto) {
    if (!isValidObjectId(id)) throw new NotFoundException('ID invalide');
    const updated = await this.planningModel.findByIdAndUpdate(id, dto, { new: true });
    if (!updated) throw new NotFoundException('Planning introuvable');
  
    await updated.populate('userId', 'firstName lastName email');
    await updated.populate('managerIds', 'firstName lastName email');
    this.planningGateway.planningUpdated(updated);
    return updated;
  }
  

  
}
