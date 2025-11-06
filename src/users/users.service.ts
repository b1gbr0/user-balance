import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { User } from './user.entity';
import { Transaction } from './transaction.entity';
import { PurchaseDto } from './dto/purchase.dto';

@Injectable()
export class UsersService {
  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(User) private usersRepo: Repository<User>,
    // @InjectRepository(Transaction) private transactionsRepo: Repository<Transaction>,
  ) {}

  async makePurchase(userId: number, dto: PurchaseDto) {
    return await this.dataSource.transaction(async (manager) => {
      const user = await manager.findOne(User, {
        where: { id: userId },
        lock: { mode: 'pessimistic_write' },
      });

      if (!user) {
        throw new NotFoundException('User not found');
      }

      if (user.balance < dto.amount) {
        throw new BadRequestException('Insufficient funds');
      }

      user.balance = Number((user.balance - dto.amount).toFixed(2));
      await manager.save(user);

      const transaction = manager.create(Transaction, {
        user,
        action: 'purchase',
        amount: dto.amount,
      });
      await manager.save(transaction);

      return { balance: user.balance };
    });
  }

  async getUserBalance(userId: number) {
    const user = await this.usersRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');
    return { balance: user.balance };
  }
}
