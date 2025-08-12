class Student {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    setName(newName) {
        this.name = newName;
    }
    toString() {
        return `ID: ${this.id}, Name: ${this.name}`;
    }
}
let allStudents = [];
class Classroom {
    constructor() {
        this.students = [];
    }
    showStudents() {
        if (this.students.length === 0) {
            console.log("Lớp không có sinh viên nào.");
            return;
        }
        console.log("Danh sách sinh viên trong lớp:");
        this.students.forEach((student) => {
            console.log(student.toString());
        });
    }
    addStudent(student) {
        this.students.push(student);
    }
    filterStudent(id) {
        return this.students.filter((student) => student.getId() === id);
    }
    addStudentInClass(id) {
        let index = allStudents.findIndex((student) => student.getId() === id);
        if (index === -1) {
            console.log(`Không tìm thấy sinh viên có ID: ${id} trong danh sách tất cả sinh viên.`);
            return;
        }
        let student = allStudents[index];
        this.addStudent(student);
        allStudents.splice(index, 1);
    }
    removeStudent(id) {
        let index = this.students.findIndex((student) => student.getId() === id);
        if (index === -1) {
            console.log(`Không tìm thấy sinh viên có ID: ${id} trong lớp.`);
            const removedStudent = this.students.splice(index, 1)[0];
            allStudents.push(removedStudent);
            console.log(`Đã loại bỏ sinh viên ID: ${id} khỏi lớp và trả lại vào danh sách tất cả sinh viên.`);
        }
    }
    editStudent(id, newName) {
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
