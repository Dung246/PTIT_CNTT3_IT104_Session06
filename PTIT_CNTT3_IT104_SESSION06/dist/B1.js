class Shape {
    constructor(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
}
class Rectangle extends Shape {
    constructor(name, width, height) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize() {
        let area = this.width * this.height;
        console.log(`Kích thước của ${this.getName()} là: ${area}`);
    }
}
let rect = new Rectangle("Hình chữ nhật A", 5, 4);
console.log("Tên:", rect.getName());
rect.getSize();
