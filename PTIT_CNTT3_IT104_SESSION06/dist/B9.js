class Book {
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}
class Member {
    constructor(id, name, contact, status = "đang hoạt động") {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.lendingBooks = [];
        this.status = status;
    }
}
class LendBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Library {
    constructor() {
        this.books = [];
        this.members = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        if (this.books.length === 0) {
            console.log("Thư viện chưa có sách nào.");
            return;
        }
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach(book => {
            console.log(`ID: ${book.id}, Tiêu đề: ${book.title}, Tác giả: ${book.author}, Số lượng: ${book.stock}, Tình trạng: ${book.status}`);
        });
    }
    registerMember(id, name, contact) {
        let existing = this.members.find(m => m.id === id);
        if (existing) {
            console.log(`Thành viên với ID ${id} đã tồn tại.`);
            return;
        }
        let newMember = new Member(id, name, contact);
        this.members.push(newMember);
        console.log(`Đã đăng ký thành viên mới: ${name} (ID: ${id})`);
    }
    blockMember(id) {
        let member = this.members.find(m => m.id === id);
        if (!member) {
            console.log(`Không tìm thấy thành viên với ID ${id}.`);
            return;
        }
        member.status = "bị khóa";
        console.log(`Thành viên ID ${id} đã bị khóa.`);
    }
    showMembers() {
        if (this.members.length === 0) {
            console.log("Chưa có thành viên nào trong thư viện.");
            return;
        }
        console.log("Danh sách thành viên thư viện:");
        this.members.forEach(m => {
            console.log(`ID: ${m.id}, Tên: ${m.name}, Liên hệ: ${m.contact}, Trạng thái: ${m.status}`);
        });
    }
}
let library = new Library();
library.registerMember(1, "Nguyễn Văn A", n, "0909123456");
library.registerMember(2, "Trần Thị Bích", "0987654321");
library.registerMember(3, "Lê Văn Chiến", "0911222333");
library.showMembers();
library.blockMember(2);
library.showMembers();
