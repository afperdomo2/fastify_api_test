import { loansRepository } from './loans.repository';
import { booksRepository } from '../books/books.repository';
import { studentsRepository } from '../students/students.repository';
import { LoanStatus, Prisma } from '@prisma/client';

export interface CreateLoanDTO {
  bookId: string;
  studentId: string;
  dueDate: string; // ISO date string
}

export interface ReturnLoanDTO {
  returnedAt?: string;
}

const DEFAULT_LOAN_DAYS = 14;

export class LoansService {
  async getAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      loansRepository.findAll({ skip, take: limit }),
      loansRepository.count(),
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
    const loan = await loansRepository.findById(id);
    if (!loan) {
      throw new Error('Loan not found');
    }
    return loan;
  }

  async getByStudent(studentId: string) {
    return loansRepository.findByStudentId(studentId);
  }

  async getByBook(bookId: string) {
    return loansRepository.findByBookId(bookId);
  }

  async getActiveLoans() {
    return loansRepository.findActive();
  }

  async getOverdueLoans() {
    return loansRepository.findOverdue();
  }

  async create(dto: CreateLoanDTO) {
    const book = await booksRepository.findById(dto.bookId);
    if (!book) {
      throw new Error('Book not found');
    }

    if (book.status !== 'AVAILABLE') {
      throw new Error('Book is not available');
    }

    const student = await studentsRepository.findById(dto.studentId);
    if (!student) {
      throw new Error('Student not found');
    }

    const dueDate = new Date(dto.dueDate);
    if (dueDate <= new Date()) {
      throw new Error('Due date must be in the future');
    }

    const [loan] = await Promise.all([
      loansRepository.create({
        book: { connect: { id: dto.bookId } },
        student: { connect: { id: dto.studentId } },
        dueDate,
        status: LoanStatus.ACTIVE,
      }),
      booksRepository.update(dto.bookId, { status: 'BORROWED' }),
    ]);

    return loan;
  }

  async returnBook(id: string, dto: ReturnLoanDTO = {}) {
    const loan = await loansRepository.findById(id);
    if (!loan) {
      throw new Error('Loan not found');
    }

    if (loan.status !== LoanStatus.ACTIVE) {
      throw new Error('Loan is not active');
    }

    const returnedAt = dto.returnedAt ? new Date(dto.returnedAt) : new Date();

    const [updatedLoan] = await Promise.all([
      loansRepository.update(id, {
        returnedAt,
        status: returnedAt > loan.dueDate ? LoanStatus.RETURNED : LoanStatus.RETURNED,
      } as Prisma.LoanUpdateInput),
      booksRepository.update(loan.bookId, { status: 'AVAILABLE' }),
    ]);

    if (returnedAt > loan.dueDate) {
      (updatedLoan as any).wasOverdue = true;
    }

    return updatedLoan;
  }

  async getStats() {
    const [total, active, overdue] = await Promise.all([
      loansRepository.count(),
      loansRepository.countActive(),
      loansRepository.findOverdue(),
    ]);

    return {
      total,
      active,
      overdue: overdue.length,
    };
  }
}

export const loansService = new LoansService();