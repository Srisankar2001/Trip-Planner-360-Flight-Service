import { Injectable, OnModuleInit } from '@nestjs/common';
import { FlightDto } from './dto/flight.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Flight } from './entity/flight.entity';
import { Repository } from 'typeorm';
import { data } from './seed/data';
import { ResponseDto } from './dto/reponseDto.dto';

@Injectable()
export class FlightService implements OnModuleInit {
  constructor(
    @InjectRepository(Flight)
    private readonly repo: Repository<Flight>,
  ) {}

  async onModuleInit() {
    await this.repo.save(data);
  }

  async getAllByFromAndToAndDate(
    from: string,
    to: string,
    date: string,
  ): Promise<ResponseDto<FlightDto[] | null>> {
    if (!from || !to || !date) {
      return new ResponseDto(false, 'Missing required query parameters', null);
    }

    if (from.trim() === '' || to.trim() === '' || date.trim() === '') {
      return new ResponseDto(false, 'Query parameters cannot be empty', null);
    }

    from = from.trim().toUpperCase();
    to = to.trim().toUpperCase();
    date = date.trim();

    if (from.trim() === to.trim()) {
      return new ResponseDto(
        false,
        'Arrival and Departure destinations cannot be same',
        null,
      );
    }

    const existFrom = await this.repo.exists({
      where: [{ from: from }, { to: from }],
    });

    const existTo = await this.repo.exists({
      where: [{ from: to }, { to: to }],
    });

    if (!existFrom) {
      return new ResponseDto(false, 'Arrival Destination Not Found', null);
    }

    if (!existTo) {
      return new ResponseDto(false, 'Departure Destination Not Found', null);
    }

    const flightList: FlightDto[] = [];
    const data = await this.repo.find({
      where: { from: from, to: to, date: date },
      take: 3,
    });
    data.forEach((item) => {
      flightList.push(
        new FlightDto(item.id, item.departTime, item.arriveTime, item.price),
      );
    });
    return new ResponseDto(true, 'Flights Fetched Successfully', flightList);
  }
}
