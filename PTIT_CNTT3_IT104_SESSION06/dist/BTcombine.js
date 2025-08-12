//B2:Tạo abstract class Animal
class Animal {
    constructor(name, age, category) {
        this.name = name;
        this.age = age;
        this.category = category;
    }
    sound() {
        return '';
    }
    getDetail() {
        return '';
    }
    move() {
        return '';
    }
    feed() {
        return '';
    }
}
//B3:Tạo các class con kế thừa từ class cha
class Bird extends Animal {
    constructor(name, age, wingSpan) {
        super(name, age, wingSpan);
        this.name = name;
        this.age = age;
        this.wingSpan = wingSpan;
    }
    move() {
        return `Phương thức di chuyển của ${this.name} là bay`;
    }
}
class Mammal extends Animal {
    constructor(name, age, furColor) {
        super(name, age, furColor);
        this.name = name;
        this.age = age;
        this.furColor = furColor;
    }
    move() {
        return `Phương thức di chuyển của ${this.name} là đi bộ`;
    }
}
class RepTitle extends Animal {
    constructor(name, age, venomous) {
        super(name, age, venomous);
        this.name = name;
        this.age = age;
        this.venomous = venomous;
    }
    move() {
        return `Phương thức di chuyển của ${this.name} là bò`;
    }
}
//b4:tẠO MẢNG ĐỘNG VẬT
let animals = [new Bird("Đại bàng", 2, "màu đen"), new Mammal("Hổ", 5, "Màu vàng"), new RepTitle("Rắn", 3, true)];
animals.forEach(animal => {
    console.log(`Tên: ${animal.name}, Tuổi: ${animal.age}, Loại: ${animal.category}`);
    console.log(`Âm thanh: ${animal.sound()}`);
    console.log(`Di chuyển: ${animal.move()}`);
    console.log(`Thức ăn: ${animal.feed()}`);
});
