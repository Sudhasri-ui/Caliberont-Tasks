import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './entities/student.entity';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
  ) {}

  getAllStudents() {
    return this.studentRepository.find();
  }

  async getStudentById(id: number) {
    const student = await this.studentRepository.findOneBy({ id });
    if (!student) throw new NotFoundException('Student not found');
    return student;
  }

  createStudent(data: Partial<Student>) {
    const student = this.studentRepository.create(data);
    return this.studentRepository.save(student);
  }

  getStudentsByClass(className: string) {
    return this.studentRepository.find({ where: { className } });
  }
}