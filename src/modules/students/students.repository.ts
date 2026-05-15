import { prisma } from '../../common/config/database';
import { Student, Prisma } from '@prisma/client';

export class StudentsRepository {
  async findAll(params: { skip?: number; take?: number } = {}): Promise<Student[]> {
    return prisma.student.findMany({
      skip: params.skip || 0,
      take: params.take || 100,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string): Promise<Student | null> {
    return prisma.student.findUnique({
      where: { id },
    });
  }

  async findByEmail(email: string): Promise<Student | null> {
    return prisma.student.findUnique({
      where: { email },
    });
  }

  async create(data: Prisma.StudentCreateInput): Promise<Student> {
    return prisma.student.create({
      data,
    });
  }

  async update(id: string, data: Prisma.StudentUpdateInput): Promise<Student> {
    return prisma.student.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<void> {
    await prisma.student.delete({
      where: { id },
    });
  }

  async count(): Promise<number> {
    return prisma.student.count();
  }
}

export const studentsRepository = new StudentsRepository();