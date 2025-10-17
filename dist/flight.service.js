"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlightService = void 0;
const common_1 = require("@nestjs/common");
const flight_dto_1 = require("./dto/flight.dto");
const typeorm_1 = require("@nestjs/typeorm");
const flight_entity_1 = require("./entity/flight.entity");
const typeorm_2 = require("typeorm");
const data_1 = require("./seed/data");
const reponseDto_dto_1 = require("./dto/reponseDto.dto");
let FlightService = class FlightService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async onModuleInit() {
        await this.repo.save(data_1.data);
    }
    async getAllByFromAndToAndDate(from, to, date) {
        if (!from || !to || !date) {
            return new reponseDto_dto_1.ResponseDto(false, 'Missing required query parameters', null);
        }
        if (from.trim() === '' || to.trim() === '' || date.trim() === '') {
            return new reponseDto_dto_1.ResponseDto(false, 'Query parameters cannot be empty', null);
        }
        from = from.trim().toUpperCase();
        to = to.trim().toUpperCase();
        date = date.trim();
        if (from.trim() === to.trim()) {
            return new reponseDto_dto_1.ResponseDto(false, 'Arrival and Departure destinations cannot be same', null);
        }
        const existFrom = await this.repo.exists({
            where: [{ from: from }, { to: from }],
        });
        const existTo = await this.repo.exists({
            where: [{ from: to }, { to: to }],
        });
        if (!existFrom) {
            return new reponseDto_dto_1.ResponseDto(false, 'Arrival Destination Not Found', null);
        }
        if (!existTo) {
            return new reponseDto_dto_1.ResponseDto(false, 'Departure Destination Not Found', null);
        }
        const flightList = [];
        const data = await this.repo.find({
            where: { from: from, to: to, date: date },
            take: 3,
        });
        data.forEach((item) => {
            flightList.push(new flight_dto_1.FlightDto(item.id, item.departTime, item.arriveTime, item.price));
        });
        return new reponseDto_dto_1.ResponseDto(true, 'Flights Fetched Successfully', flightList);
    }
};
exports.FlightService = FlightService;
exports.FlightService = FlightService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(flight_entity_1.Flight)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], FlightService);
//# sourceMappingURL=flight.service.js.map