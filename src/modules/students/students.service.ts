import { studentsRepository } from './students.repository';
import { prisma } from '../../common/config/database';
import { Prisma } from '@prisma/client';

export interface CreateStudentDTO {
  name: string;
  email: string;
  phone?: string;
}

export interface UpdateStudentDTO {
  name?: string;
  email?: string;
  phone?: string;
}

export class StudentsService {
  async getAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      studentsRepository.findAll({ skip, take: limit }),
      studentsRepository.count(),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getById(id: string) {
    const student = await studentsRepository.findById(id);
    if (!student) {
      throw new Error('Student not found');
    }
    return student;
  }

  async create(dto: CreateStudentDTO) {
    const existing = await studentsRepository.findByEmail(dto.email);
    if (existing) {
      throw new Error('Email already exists');
    }

    return studentsRepository.create({
      name: dto.name,
      email: dto.email,
      phone: dto.phone,
    });
  }

  async update(id: string, dto: UpdateStudentDTO) {
    const student = await studentsRepository.findById(id);
    if (!student) {
      throw new Error('Student not found');
    }

    if (dto.email && dto.email !== student.email) {
      const existing = await studentsRepository.findByEmail(dto.email);
      if (existing) {
        throw new Error('Email already exists');
      }
    }

    return studentsRepository.update(id, dto as Prisma.StudentUpdateInput);
  }

  async delete(id: string) {
    const student = await studentsRepository.findById(id);
    if (!student) {
      throw new Error('Student not found');
    }

    const activeLoans = await prisma.loan.count({
      where: { studentId: id, status: 'ACTIVE' },
    });

    if (activeLoans > 0) {
      throw new Error('Cannot delete student with active loans');
    }

    await studentsRepository.delete(id);
  }
}

export const studentsService = new StudentsService();