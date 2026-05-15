import { prisma } from '../../common/config/database';
import { Loan, LoanStatus, Prisma } from '@prisma/client';

export class LoansRepository {
  async findAll(params: { skip?: number; take?: number } = {}): Promise<Loan[]> {
    return prisma.loan.findMany({
      skip: params.skip || 0,
      take: params.take || 100,
      include: {
        book: true,
        student: true,
      },
      orderBy: { borrowedAt: 'desc' },
    });
  }

  async findById(id: string): Promise<Loan | null> {
    return prisma.loan.findUnique({
      where: { id },
      include: {
        book: true,
        student: true,
      },
    });
  }

  async findByStudentId(studentId: string): Promise<Loan[]> {
    return prisma.loan.findMany({
      where: { studentId },
      include: {
        book: true,
      },
      orderBy: { borrowedAt: 'desc' },
    });
  }

  async findByBookId(bookId: string): Promise<Loan[]> {
    return prisma.loan.findMany({
      where: { bookId },
      include: {
        student: true,
      },
      orderBy: { borrowedAt: 'desc' },
    });
  }

  async findActive(): Promise<Loan[]> {
    return prisma.loan.findMany({
      where: { status: LoanStatus.ACTIVE },
      include: {
        book: true,
        student: true,
      },
    });
  }

  async findOverdue(): Promise<Loan[]> {
    return prisma.loan.findMany({
      where: {
        status: LoanStatus.ACTIVE,
        dueDate: { lt: new Date() },
      },
      include: {
        book: true,
        student: true,
      },
    });
  }

  async create(data: Prisma.LoanCreateInput): Promise<Loan> {
    return prisma.loan.create({
      data,
      include: {
        book: true,
        student: true,
      },
    });
  }

  async update(id: string, data: Prisma.LoanUpdateInput): Promise<Loan> {
    return prisma.loan.update({
      where: { id },
      data,
      include: {
        book: true,
        student: true,
      },
    });
  }

  async count(): Promise<number> {
    return prisma.loan.count();
  }

  async countActive(): Promise<number> {
    return prisma.loan.count({
      where: { status: LoanStatus.ACTIVE },
    });
  }
}

export const loansRepository = new LoansRepository();