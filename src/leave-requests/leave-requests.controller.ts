import { Controller, Get,Patch,Put,Delete,Query, Res,Post, Body, Req, Param, BadRequestException, HttpStatus, UseGuards } from '@nestjs/common';
import { LeaveRequestsService } from './leave-requests.service';
import { CreateLeaveRequestDto } from './dto/create-leave-request.dto';
import { UpdateLeaveRequestDto } from './dto/update-leave-request.dto';
import { CurrentUserId } from 'src/common/decorators/current-user-id.decorator';
import { isValidObjectId } from 'mongoose';
import { Response } from 'express';
import { JwtAuthGuard } from 'src/auth/guard/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';


@Controller('leave-requests')
@UseGuards(JwtAuthGuard, RolesGuard)
export class LeaveRequestsController {
  constructor(private readonly leaveRequestsService: LeaveRequestsService) {}

  @Roles('employee', 'manager')
  @Post()
  async create(
    @CurrentUserId() userId: string,
    @Body() dto: CreateLeaveRequestDto,
    @Res() res: Response,
  ) {
    try {
      const createdRequest = await this.leaveRequestsService.create(dto, userId);
  
      return res.status(HttpStatus.CREATED).json({
        message: 'Demande de congé créée avec succès.',
        data: createdRequest,
      });
    } catch (error) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: error.message || 'Erreur lors de la création de la demande.',
      });
    }
  }
  
@Get('/manager')
   async findAllUserManager() {
     return this.leaveRequestsService.findAllUserRoleManager();
   }

 
   @Get()
   async findAllForUser(
     @CurrentUserId() userId: string,
     @Res() res: Response,
     @Query('page') page = 1,
     @Query('limit') limit = 10,
   ) {
     const leaverequests = await this.leaveRequestsService.findAllForUser(userId, {
       page: Number(page),
       limit: Number(limit),
     });
     return res.status(HttpStatus.OK).json({
       message: 'Liste des demandes récupérée.',
       data: leaverequests,
     });
   }
   



  @Get(':id')
   async findOne(@Param('id') id: string) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('ID invalide');
    }
    return this.leaveRequestsService.findOne(id);
  }

  
  @Put(':id')
  replace(@Param('id') id: string, @Body() updateDto: UpdateLeaveRequestDto) {
  return this.leaveRequestsService.update(id, updateDto); // même logique que PATCH
}

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateLeaveRequestDto) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('ID invalide');
    }
    return this.leaveRequestsService.update(id, dto);
  }


   @Delete(':id')
   remove(@Param('id') id: string) {
    return this.leaveRequestsService.remove(id);
   }
}


