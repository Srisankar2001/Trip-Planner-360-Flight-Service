import { OnModuleInit } from '@nestjs/common';
import { FlightDto } from './dto/flight.dto';
import { Flight } from './entity/flight.entity';
import { Repository } from 'typeorm';
import { ResponseDto } from './dto/reponseDto.dto';
export declare class FlightService implements OnModuleInit {
    private readonly repo;
    constructor(repo: Repository<Flight>);
    onModuleInit(): Promise<void>;
    getAllByFromAndToAndDate(from: string, to: string, date: string): Promise<ResponseDto<FlightDto[] | null>>;
}
