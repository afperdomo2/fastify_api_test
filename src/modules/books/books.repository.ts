import { prisma } from '../../common/config/database';
import { Book, BookStatus, Prisma } from '@prisma/client';

export class BooksRepository {
  async findAll(params: { skip?: number; take?: number } = {}): Promise<Book[]> {
    return prisma.book.findMany({
      skip: params.skip || 0,
      take: params.take || 100,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string): Promise<Book | null> {
    return prisma.book.findUnique({
      where: { id },
    });
  }

  async findByISBN(isbn: string): Promise<Book | null> {
    return prisma.book.findUnique({
      where: { isbn },
    });
  }

  async create(data: Prisma.BookCreateInput): Promise<Book> {
    return prisma.book.create({
      data,
    });
  }

  async update(id: string, data: Prisma.BookUpdateInput): Promise<Book> {
    return prisma.book.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<void> {
    await prisma.book.delete({
      where: { id },
    });
  }

  async count(): Promise<number> {
    return prisma.book.count();
  }

  async findAvailable(): Promise<Book[]> {
    return prisma.book.findMany({
      where: { status: BookStatus.AVAILABLE },
    });
  }
}

export const booksRepository = new BooksRepository();