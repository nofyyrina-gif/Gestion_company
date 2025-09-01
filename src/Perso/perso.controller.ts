import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CreatePersoDto } from './dto/create-perso.dto';
import { UpdatePersoDto } from './dto/update-perso.dto';
import { PersoService } from './perso.service';


@Controller('perso')
export class PersoController {
  constructor(private readonly persoService: PersoService) {}

  @Post()
  create(@Body() createPersoDto: CreatePersoDto) {
    return this.persoService.create(createPersoDto);
  }

  @Get()
  findAll() {
    return this.persoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.persoService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePersoDto: UpdatePersoDto) {
    return this.persoService.update(id, updatePersoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.persoService.remove(id);
  }
}
