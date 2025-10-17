"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const flight_module_1 = require("./flight.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(flight_module_1.FlightModule);
    await app.listen(3001);
}
bootstrap();
//# sourceMappingURL=main.js.map