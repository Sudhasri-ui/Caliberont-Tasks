
import { Injectable, NotFoundException,ForbiddenException, } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Student } from './entities/student.entity';
import { DataSource } from 'typeorm';
@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
    private dataSource: DataSource,
  ) {}
validateBranchAccess(user: any, requestedBranchId: number) {
  if (user.branchId !== requestedBranchId) {
    throw new ForbiddenException(
      'You are not allowed to access this branch',
    );
  }

  return true;
}
  // READ ALL - exclude deleted students
async createStudentWithTransaction(
  data: Partial<Student>,
  user: any,
) {
  return this.dataSource.transaction(async (manager) => {
    const student = manager.create(Student, {
      ...data,
      schoolId: user.schoolId,
      branchId: user.branchId,
    });

    const savedStudent = await manager.save(Student, student);

    return {
      message: 'Student created successfully',
      student: savedStudent,
    };
  });
}

async getAllStudents(user: any, page = 1, limit = 5) {
  const [students, total] = await this.studentRepository.findAndCount({
    where: {
      schoolId: user.schoolId,
      branchId: user.branchId,
      deletedAt: IsNull(),
    },
    skip: (page - 1) * limit,
    take: limit,
  });

  return {
    students,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}


  // READ ONE
  async getStudentById(id: number, user: any) {
  const student = await this.studentRepository.findOne({
    where: {
      id,
      schoolId: user.schoolId,
      branchId: user.branchId,
      deletedAt: IsNull(),
    },
  });

  if (!student) throw new NotFoundException('Student not found');
  return student;
}

  // CREATE
  async createStudent(data: Partial<Student>, user: any) {
  const student = this.studentRepository.create({
    ...data,
    schoolId: user.schoolId,
    branchId: user.branchId,
  });

  return this.studentRepository.save(student);
}

  // UPDATE
  async updateStudent(id: number, data: Partial<Student>, user: any) {
  const student = await this.getStudentById(id, user);
  Object.assign(student, data);
  return this.studentRepository.save(student);
}

  // SOFT DELETE
  async deleteStudent(id: number, user: any) {
  const student = await this.getStudentById(id, user);
  student.deletedAt = new Date();
  await this.studentRepository.save(student);

  return { message: 'Student deleted successfully' };
}

  // FILTER BY CLASS
  async getStudentsByClass(className: string, user: any) {
  return this.studentRepository.find({
    where: {
      className,
      schoolId: user.schoolId,
      branchId: user.branchId,
      deletedAt: IsNull(),
    },
  });
}
}
