import { Module } from '@nestjs/common';
import { FlightController } from './flight.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Flight } from './entity/flight.entity';
import { FlightService } from './flight.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite',
      entities: [Flight],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([Flight]),
  ],
  controllers: [FlightController],
  providers: [FlightService],
})
export class FlightModule {}
