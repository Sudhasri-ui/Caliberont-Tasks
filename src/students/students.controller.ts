
import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get()
  getAllStudents() {
    return this.studentsService.getAllStudents();
  }

  @Get('filter')
    getStudentsByClass(@Query('class') className: string) {
    return this.studentsService.getStudentsByClass(className);
    }
  @Get(':id')
  getStudentById(@Param('id', ParseIntPipe) id: number) {
    return this.studentsService.getStudentById(id);
  }

  @Post()
  createStudent(@Body() student: CreateStudentDto) {
    return this.studentsService.createStudent(student);
  }
}
