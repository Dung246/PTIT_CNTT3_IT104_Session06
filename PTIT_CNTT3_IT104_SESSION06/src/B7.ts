class Student {
  private id: number;
  private name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  public getId(): number {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  public setName(newName: string): void {
    this.name = newName;
  }

  public toString(): string {
    return `ID: ${this.id}, Name: ${this.name}`;
  }
}

let allStudents: Student[] = [];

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
    let index = allStudents.findIndex((student) => student.getId() === id);
    if (index === -1) {
      console.log(`Không tìm thấy sinh viên có ID: ${id} trong danh sách tất cả sinh viên.`);
      return;
    }
    let  student = allStudents[index];
    this.addStudent(student);
    allStudents.splice(index, 1);
  }

  public removeStudent(id: number): void {
   let index = this.students.findIndex((student) => student.getId() === id);
    if (index === -1) {
      console.log(`Không tìm thấy sinh viên có ID: ${id} trong lớp.`);

    const removedStudent = this.students.splice(index, 1)[0];
    allStudents.push(removedStudent);
    console.log(`Đã loại bỏ sinh viên ID: ${id} khỏi lớp và trả lại vào danh sách tất cả sinh viên.`);
  }
  public editStudent(id: number, newName: string): void {
   let student = this.students.find((s) => s.getId() === id);
    if (!student) {
      console.log(`Không tìm thấy sinh viên có ID: ${id} trong lớp.`);
      return;
    }
    student.setName(newName);
    console.log(`Đã cập nhật tên sinh viên ID: ${id} thành "${newName}".`);
  }
}
allStudents.push(new Student(1, "Nguyễn Văn A"));
allStudents.push(new Student(2, "Trần Thị B"));
allStudents.push(new Student(3, "Lê Văn C"));
allStudents.push(new Student(4, "Phạm Thị D"));
allStudents.push(new Student(5, "Hoàng Văn E"));
allStudents.push(new Student(6, "Đặng Thị F"));

let class1 = new Classroom();
let class2 = new Classroom();

class1.addStudentInClass(1);
class1.addStudentInClass(2);
class1.addStudentInClass(3);

class2.addStudentInClass(4);
class2.addStudentInClass(5);
class2.addStudentInClass(6);

console.log("=== Lớp 1 ban đầu ===");
class1.showStudents();

console.log("\n=== Thực hiện editStudent (ID=2) ===");
class1.editStudent(2, "Trần Thị Bích");
class1.showStudents();

console.log("\n=== Thực hiện removeStudent (ID=3) ===");
class1.removeStudent(3);
class1.showStudents();

console.log("\n=== Danh sách allStudents sau khi removeStudent ===");
allStudents.forEach(s => console.log(s.toString()));
