
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('students')
export class Student {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
schoolId: number;

@Column()
branchId: number;
  @Column()
  name: string;

  @Column()
  age: number;

  @Column()
  className: string;

  @Column({ type: 'timestamp', nullable: true })
  deletedAt: Date | null;
}
