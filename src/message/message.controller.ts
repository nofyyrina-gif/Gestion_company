import { Controller,Put, Post, Get, Body, UseGuards, Req, Param, Delete, BadRequestException, Patch } from '@nestjs/common';
import { MessagesService } from './message.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard';
import { UpdateMessageDto } from './dto/update-message.dto';
import { isValidObjectId } from 'mongoose';

@Controller('messages')
@UseGuards(JwtAuthGuard) 
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  async sendMessage(@Req() req, @Body() createMessageDto: CreateMessageDto) {
    const senderId = req.user.userId; 
    return this.messagesService.sendMessage(senderId, createMessageDto);
  }

  @Get('received')
  async getReceived(@Req() req) {
    const userId = req.user.userId; 
    return this.messagesService.getReceivedMessages(userId);
  }

 
  @Get('sent')
  async getSent(@Req() req) {
    const userId = req.user.userId;
    return this.messagesService.getSentMessages(userId);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
   return this.messagesService.remove(id);
  }

  @Put(':id')
  replace(@Param('id') id: string, @Body() updateDto: CreateMessageDto) {
  return this.messagesService.update(id, updateDto); 
}


  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateMessageDto) {
  if (!isValidObjectId(id)) {
    throw new BadRequestException('ID invalide');
  }
  return this.messagesService.update(id, dto);
}

}
