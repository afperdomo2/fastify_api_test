import { booksRepository } from './books.repository';
import { Book, Prisma } from '@prisma/client';

export interface CreateBookDTO {
  title: string;
  author: string;
  isbn?: string;
}

export interface UpdateBookDTO {
  title?: string;
  author?: string;
  isbn?: string;
  status?: 'AVAILABLE' | 'BORROWED' | 'MAINTENANCE';
}

export class BooksService {
  async getAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      booksRepository.findAll({ skip, take: limit }),
      booksRepository.count(),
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
    const book = await booksRepository.findById(id);
    if (!book) {
      throw new Error('Book not found');
    }
    return book;
  }

  async create(dto: CreateBookDTO) {
    if (dto.isbn) {
      const existing = await booksRepository.findByISBN(dto.isbn);
      if (existing) {
        throw new Error('ISBN already exists');
      }
    }

    return booksRepository.create({
      title: dto.title,
      author: dto.author,
      isbn: dto.isbn,
      status: 'AVAILABLE',
    });
  }

  async update(id: string, dto: UpdateBookDTO) {
    const book = await booksRepository.findById(id);
    if (!book) {
      throw new Error('Book not found');
    }

    if (dto.isbn && dto.isbn !== book.isbn) {
      const existing = await booksRepository.findByISBN(dto.isbn);
      if (existing) {
        throw new Error('ISBN already exists');
      }
    }

    return booksRepository.update(id, dto as Prisma.BookUpdateInput);
  }

  async delete(id: string) {
    const book = await booksRepository.findById(id);
    if (!book) {
      throw new Error('Book not found');
    }

    if (book.status === 'BORROWED') {
      throw new Error('Cannot delete a borrowed book');
    }

    await booksRepository.delete(id);
  }

  async getAvailable() {
    return booksRepository.findAvailable();
  }
}

export const booksService = new BooksService();