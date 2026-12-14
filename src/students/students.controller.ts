
import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  ParseIntPipe,
  Query,
  Patch,
  Delete,
  DefaultValuePipe,
  BadRequestException,
  Req,
} from '@nestjs/common';

import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';

@Controller('api/v1/students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  // GET ALL WITH PAGINATION
  @Get()
async getAllStudents(
  @Req() req: any,
  @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
  @Query('limit', new DefaultValuePipe(5), ParseIntPipe) limit: number,
) {
  if (page < 1 || limit < 1 || limit > 100) {
    throw new BadRequestException('Invalid pagination values');
  }

  const result = await this.studentsService.getAllStudents(
    req.user,
    page,
    limit,
  );

  return {
    success: true,
    message: 'Students fetched successfully',
    data: result,
  };
}

  // FILTER BY CLASS
  @Get('filter')
async getStudentsByClass(
  @Query('class') className: string,
  @Req() req: any,
) {
  return {
    success: true,
    message: 'Students filtered successfully',
    data: await this.studentsService.getStudentsByClass(
      className,
      req.user,
    ),
  };
}

  // GET BY ID
  @Get(':id')
async getStudentById(
  @Param('id', ParseIntPipe) id: number,
  @Req() req: any,
) {
  return {
    success: true,
    message: 'Student fetched successfully',
    data: await this.studentsService.getStudentById(id, req.user),
  };
}

  // CREATE
  @Post()
async createStudent(
  @Body() student: CreateStudentDto,
  @Req() req: any,
) {
  return {
    success: true,
    message: 'Student created successfully',
    data: await this.studentsService.createStudent(student, req.user),
  };
}
  @Post('transaction')
async createStudentTransaction(
  @Body() student: CreateStudentDto,
  @Req() req: any,
) {
  return this.studentsService.createStudentWithTransaction(
    student,
    req.user,
  );
}

  // DELETE
  @Delete(':id')
async deleteStudent(
  @Param('id', ParseIntPipe) id: number,
  @Req() req: any,
) {
  return {
    success: true,
    message: 'Student deleted successfully',
    data: await this.studentsService.deleteStudent(
      id,
      req.user,
    ),
  };
}
}
