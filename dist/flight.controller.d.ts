import { FlightDto } from './dto/flight.dto';
import { FlightService } from './flight.service';
import { ResponseDto } from './dto/reponseDto.dto';
export declare class FlightController {
    private readonly flightService;
    constructor(flightService: FlightService);
    getAllByFromAndToAndDate(from: string, to: string, date: string): Promise<ResponseDto<FlightDto[] | null>>;
}
