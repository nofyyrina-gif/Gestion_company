import { Injectable, InternalServerErrorException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, Types ,isValidObjectId} from 'mongoose';
import { LeaveRequest , LeaveRequestDocument } from './schema/leave-request.schema';
import { CreateLeaveRequestDto } from './dto/create-leave-request.dto';
import { UpdateLeaveRequestDto } from './dto/update-leave-request.dto';
import { User } from 'src/user/schemas/user.schema';
import { PaginationOptions } from 'src/interfaces/pagination-options.interface';
import { PaginationResult } from 'src/interfaces/pagination-result.interface';
import { LeaveRequestsGateway } from './leave-requests.gateway';



@Injectable()
export class LeaveRequestsService {
  constructor(
    @InjectModel(LeaveRequest.name)
    private readonly leaveRequestModel: Model<LeaveRequestDocument>,
    
    @InjectModel('User') // nom du modèle User
    private readonly userModel: Model<any>, // ou UserDocument si tu l’as typé
    private readonly LeaveRequestsGateway: LeaveRequestsGateway,
  ) {}

  
    async update(id: string, updateData: UpdateLeaveRequestDto) {
      if (!isValidObjectId(id)) {
        throw new NotFoundException('ID non valide');
      }
  
      const updated = await this.leaveRequestModel.findByIdAndUpdate(
        id,
        updateData,
        { new: true },
      );
      
  
      if (!updated) {
        throw new NotFoundException('Demande de congé non trouvée');
      }
      this.LeaveRequestsGateway.LeaveRequestsUpdated(updated);
      return updated;
    }
  


    async create(createLeaveRequestDto: CreateLeaveRequestDto, userId: string) {
      const user = await this.userModel.findById(userId);
      if (!user) {
        throw new NotFoundException('Utilisateur introuvable');
      }
    
      // Si manager est fourni dans createLeaveRequestDto, le garder, sinon undefined
      const { manager, name, ...rest } = createLeaveRequestDto;
    
      const leaveRequest = new this.leaveRequestModel({
        ...rest,
        userId: new Types.ObjectId(userId),
        employeeName: user.name,
        manager: manager ? new Types.ObjectId(manager) : undefined,
        name,
      });
      this.LeaveRequestsGateway.LeaveRequestsCreated(leaveRequest);
      await leaveRequest.save();
    
      return this.leaveRequestModel
        .findById(leaveRequest._id)
        .populate('leaveTypeId', 'name')
        .populate('userId', 'firstName lastName email')
        .populate('manager', 'firstName lastName'); 
    }
    

  async findAll() {
    return this.leaveRequestModel
      .find()
      .populate('leaveTypeId', 'name')
      .populate('userId', 'firstName lastName email')
      .populate('manager', 'firstname lastname'); // récupère le nom des managers
  }
  
  async findOne(id: string) {
    return this.leaveRequestModel
      .findById(id)
      .populate('leaveTypeId', 'name')
      .populate('userId', 'firstName lastName email')
      .populate('managerIds', 'firstname lastname');
  }
  
  async findAllForUser(
    userId: string,
    paginationOptions: PaginationOptions = { page: 1, limit: 10 },
  ): Promise<PaginationResult<LeaveRequest>> {
    const { page, limit } = paginationOptions;
    const skip = (page - 1) * limit;

    const [leaveRequests, total] = await Promise.all([

      this.leaveRequestModel
        .find({
          $or: [{ userId: new mongoose.Types.ObjectId(userId) }]  
        })
        .populate('userId', 'lastName firstName email')
        .populate('managerIds', 'lastName firstName email')

        .skip(skip)
        .limit(limit)
        .exec(),
      this.leaveRequestModel
        .countDocuments({
          $or: [{ userId: new mongoose.Types.ObjectId(userId) }]
        })
        .exec(),
    ]);

    return {
      data: leaveRequests,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
  


  async remove(id: string): Promise<{ message: string }> {
    const result = await this.leaveRequestModel.findByIdAndDelete(id);
    
    if (!result) {
      throw new NotFoundException('Demande de congé introuvable');
    }
    this.LeaveRequestsGateway.LeaveRequestsDeleted(id);
    return { message: 'Demande de congé supprimée avec succès' };
  }

  async findAllUserRoleManager(): Promise<User[]> {
    try {
      const users = await this.userModel.find({
        roles: { $in: ['manager'] },
      }).exec();
  
      return users;
    } catch (error) {
      throw new InternalServerErrorException('Erreur lors de la récupération des utilisateurs managers');
    }
  }
  async findAllMyLeaveRequest(id:string): Promise<LeaveRequest[]> {
    try {
      const leave = await this.leaveRequestModel.find({
        userId: id,
      }).exec();
  
      return leave;
    } catch (error) {
      throw new InternalServerErrorException('Erreur lors de la récupération des utilisateurs managers');
    }
  }

  async findAllLeaveRequestManager(manager: [string]): Promise<LeaveRequest[]> {
    try {
      const leave = await this.leaveRequestModel.find({
        managerIds: { in: manager},
      }).exec();
  
      return leave;
    } catch (error) {
      throw new InternalServerErrorException('Erreur lors de la récupération des utilisateurs managers');
    }
  }
  async findAllForAdmin(): Promise<LeaveRequest[]> {
    try {
      const leave = await this.leaveRequestModel.find().exec();
  
      return leave;
    } catch (error) {
      throw new InternalServerErrorException('Erreur lors de la récupération utilisateur admin');
    }
  }

}
