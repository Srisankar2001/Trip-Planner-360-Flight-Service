import { Controller, Get, Query } from '@nestjs/common';
import { FlightDto } from './dto/flight.dto';
import { FlightService } from './flight.service';
import { ResponseDto } from './dto/reponseDto.dto';

@Controller('flight')
export class FlightController {
  constructor(private readonly flightService: FlightService) {}
  @Get()
  async getAllByFromAndToAndDate(
    @Query('from') from: string,
    @Query('to') to: string,
    @Query('date') date: string,
  ): Promise<ResponseDto<FlightDto[] | null>> {
    return this.flightService.getAllByFromAndToAndDate(from, to, date);
  }
}
