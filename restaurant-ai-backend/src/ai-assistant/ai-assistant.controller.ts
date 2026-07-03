import {
    Body,
    Controller,
    Post,
  } from '@nestjs/common';
  
  import { AiAssistantService } from './ai-assistant.service';
  import { AiOrderDto } from './dto/ai-order.dto';
  
  @Controller('ai-assistant')
  export class AiAssistantController {
    constructor(
      private readonly aiAssistantService: AiAssistantService,
    ) {}
  
    @Post('order')
    createOrder(
      @Body()
      aiOrderDto: AiOrderDto,
    ) {
      return this.aiAssistantService.createOrder(
        aiOrderDto,
      );
    }
  }