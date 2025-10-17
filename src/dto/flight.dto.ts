export class FlightDto {
  id: number;
  departTime: string;
  arriveTime: string;
  price: number;
  constructor(
    id: number,
    departTime: string,
    arriveTime: string,
    price: number,
  ) {
    this.id = id;
    this.departTime = departTime;
    this.arriveTime = arriveTime;
    this.price = price;
  }
}
