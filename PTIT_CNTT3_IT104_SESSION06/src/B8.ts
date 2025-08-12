class Book {
  id: number;
  title: string;
  author: string;
  stock: number;
  status: string;

  constructor(id: number, title: string, author: string, stock: number, status: string) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.stock = stock;
    this.status = status;
  }
}

class Member {
  id: number;
  name: string;
  contact: string;
  lendingBooks: LendBook[];
  status: string;

  constructor(id: number, name: string, contact: string, status: string) {
    this.id = id;
    this.name = name;
    this.contact = contact;
    this.lendingBooks = [];
    this.status = status;
  }
}

class LendBook {
  memberId: number;
  bookId: number;
  dueDate: Date;

  constructor(memberId: number, bookId: number, dueDate: Date) {
    this.memberId = memberId;
    this.bookId = bookId;
    this.dueDate = dueDate;
  }
}

class Library {
  books: Book[];
  members: Member[];

  constructor() {
    this.books = [];
    this.members = [];
  }

  addBook(book: Book): void {
    this.books.push(book);
  }

  showBooks(): void {
    if (this.books.length === 0) {
      console.log("Thư viện chưa có sách nào.");
      return;
    }
    console.log("Danh sách sách trong thư viện:");
    this.books.forEach(book => {
      console.log(`ID: ${book.id}, Tiêu đề: ${book.title}, Tác giả: ${book.author}, Số lượng: ${book.stock}, Tình trạng: ${book.status}`);
    });
  }
  addMember(member: Member): void {
    this.members.push(member);
  }
}
let library = new Library();
let book1 = new Book(1, "Harry Porter", "Nguyễn Văn Nam", 5, "Đang có sẵn");
let book2 = new Book(2, "Tí Quậy", "Trần Thị Bích Linh", 3, "Đang có sẵn");
let book3 = new Book(3, "Thiết kế điền trang", "Lê Văn Chiến", 2, "Đang có sẵn");

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

library.showBooks();
