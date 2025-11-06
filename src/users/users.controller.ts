import { Controller, Post, Param, Body, Get } from '@nestjs/common';
import { UsersService } from './users.service';
import { PurchaseDto } from './dto/purchase.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly service: UsersService) {}

  @Post(':id/purchase')
  async purchase(@Param('id') id: string, @Body() dto: PurchaseDto) {
    return this.service.makePurchase(Number(id), dto);
  }

  @Get(':id/balance')
  async balance(@Param('id') id: string) {
    return this.service.getUserBalance(Number(id));
  }
}
