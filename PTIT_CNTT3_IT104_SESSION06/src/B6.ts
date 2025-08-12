// Định nghĩa lớp Sinh viên với các thuộc tính riêng tư id, name
class Student {
  private id: number;
  private name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  // Phương thức lấy id (do id private)
  public getId(): number {
    return this.id;
  }

  // Phương thức lấy tên
  public getName(): string {
    return this.name;
  }

  // In thông tin sinh viên
  public toString(): string {
    return `ID: ${this.id}, Name: ${this.name}`;
  }
}

// Mảng tất cả sinh viên (khởi tạo rỗng)

class Classroom {
  private students: Student[] = [];
  public showStudents(): void {
    if (this.students.length === 0) {
      console.log("Lớp không có sinh viên nào.");
      return;
    }
    console.log("Danh sách sinh viên trong lớp:");
    this.students.forEach((student) => {
      console.log(student.toString());
    });
  }

  public addStudent(student: Student): void {
    this.students.push(student);
  }

  public filterStudent(id: number): Student[] {
    return this.students.filter((student) => student.getId() === id);
  }

  public addStudentInClass(id: number): void {
    const index = allStudents.findIndex((student) => student.getId() === id);
    if (index === -1) {
      console.log(`Không tìm thấy sinh viên có ID: ${id} trong danh sách tất cả sinh viên.`);
      return;
    }
    let student = allStudents[index];
    this.addStudent(student);
    allStudents.splice(index, 1);
  }
}

allStudents.push(new Student(1, "Nguyễn Văn A"));
allStudents.push(new Student(2, "Trần Thị B"));
allStudents.push(new Student(3, "Lê Văn C"));
allStudents.push(new Student(4, "Phạm Thị D"));
allStudents.push(new Student(5, "Hoàng Văn E"));
allStudents.push(new Student(6, "Đặng Hoàng"));
const class1 = new Classroom();
const class2 = new Classroom();

class1.addStudentInClass(1);
class1.addStudentInClass(2);

class1.addStudentInClass(3);
class2.addStudentInClass(4);

class2.addStudentInClass(5);
class2.addStudentInClass(6);
console.log("=== Lớp 1 ===");
class1.showStudents();

console.log("=== Lớp 2 ===");
class2.showStudents();
console.log("=== Tất cả sinh viên còn lại ===");
if (allStudents.length === 0) {
  console.log("Không còn sinh viên nào trong danh sách tất cả sinh viên.");
} else {
  allStudents.forEach(student => console.log(student.toString()));
}
