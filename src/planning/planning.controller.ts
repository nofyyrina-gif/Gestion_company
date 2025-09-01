import {
  Controller, Get, Patch, Put, Delete, Post, Body, Param,Query, BadRequestException,HttpStatus, Res, UseGuards
} from '@nestjs/common';
import { PlanningService } from './planning.service';
import { CreatePlanningDto } from './dto/create-planning.dto';
import { UpdatePlanningDto } from './dto/update-planning.dto';
import { CurrentUserId } from 'src/common/decorators/current-user-id.decorator';
import { isValidObjectId } from 'mongoose';
import { Response } from 'express';
import { JwtAuthGuard } from 'src/auth/guard/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { NotFoundException } from '@nestjs/common';

@Controller('planning')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PlanningController {
  constructor(private readonly planningService: PlanningService) {}

  @Roles('employee', 'manager')
  @Post()
  async create(
    @CurrentUserId() userId: string,
    @Body() dto: CreatePlanningDto,
    @Res() res: Response
  ) {
    try {
      const createdPlan = await this.planningService.create(dto, userId);
      return res.status(HttpStatus.CREATED).json({
        message: 'Planning créé avec succès.',
        data: createdPlan,
      });
    } catch (error) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: error.message || 'Erreur lors de la création du planning.',
      });
    }
  }





  @Get()
  async findAllForUser(
    @CurrentUserId() userId: string,
    @Res() res: Response,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    try {
      const planning = await this.planningService.findAllForUser(userId, {
        page,
        limit,
      });
      return res
        .status(HttpStatus.OK)
        .json({ message: 'Liste des planning récupérée.', data: planning });
    } catch (error) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: error.message || 'Erreur lors de la récupération des tâches.',
      });
    }
  }



  @Get('search')
  async search(
    @Query('name') name?: string,
    @Query('date') date?: string,        
    @Query('statut') statut?: string,
    @Query('priority') priority?: string,
  ) {
    return this.planningService.search({ name, date, statut, priority });
  }

  @Get()
  async findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string
  ) {
    const pageNum = parseInt(page ?? '1', 10);
    const limitNum = parseInt(limit ?? '10', 10);
    return this.planningService.findAll(pageNum, limitNum);
  }

  @Get('manager')
  async findAllForManagers() {
    return this.planningService.findAllForManager();
  }
  
  

  @Get(':id')
  async findOne(@Param('id') id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID invalide');
    return this.planningService.findOne(id);
  }

  @Put(':id')
  async replace(@Param('id') id: string, @Body() dto: UpdatePlanningDto) {
    return this.planningService.update(id, dto);
  }
  
 
  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdatePlanningDto) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID invalide');
    return this.planningService.update(id, dto);
  }


  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.planningService.remove(id);
  }


}
