import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Flight {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  from: string;
  @Column()
  to: string;
  @Column()
  date: string;
  @Column()
  departTime: string;
  @Column()
  arriveTime: string;
  @Column()
  price: number;
}
