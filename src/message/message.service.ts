import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model, Types } from 'mongoose';
import { Message, MessageDocument } from './schema/message.schema';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';
import { MessageGateway } from './message.gateway';


@Injectable()
export class MessagesService {
  constructor(
    @InjectModel(Message.name)
    private messageModel: Model<MessageDocument>,
    private readonly messageGateway: MessageGateway,
  )
   {}

  async sendMessage(senderId: string, createMessageDto: CreateMessageDto) {
    const message =  new this.messageModel({
      
      
      sender: new Types.ObjectId(senderId),
      receiver: new Types.ObjectId(createMessageDto.receiverId),
      content: createMessageDto.content,
    });
    
    this.messageGateway.messageUpdated(message);
    return await message.save();
  }

 
async getReceivedMessages(userId: string) {
  const messages = await this.messageModel
    .find({ receiver: new Types.ObjectId(userId) })
    .populate('sender', 'firstName lastName')
    .sort({ createdAt: -1 });

  if (messages.length === 0) {
    return { message: "Vous n'avez reçu aucun message." };
  }

  return messages;
}

async getSentMessages(userId: string) {
  const messages = await this.messageModel
    .find({ sender: new Types.ObjectId(userId) })
    .populate('receiver', 'firstName lastName')
    .sort({ createdAt: -1 });

  if (messages.length === 0) {
    return { message: "Vous n'avez envoyé aucun message." };
  }

  return messages;
}

  

async update(id: string, updateData: UpdateMessageDto) {
  if (!isValidObjectId(id)) {
    throw new NotFoundException('ID non valide');
  }

  const updated = await this.messageModel.findByIdAndUpdate(
    id,
    updateData,
    { new: true },
  );
  

  if (!updated) {
    throw new NotFoundException('Message non trouvé');
  }
  this.messageGateway.messageUpdated(updated);
  return updated;
}





async remove(id: string): Promise<{ message: string }> {
  const result = await this.messageModel.findByIdAndDelete(id);
  
  if (!result) {
    throw new NotFoundException('Message introuvable');
  }
  this.messageGateway.messageUpdated(result);
  return { message: 'Message supprimée avec succès' };
}


}
