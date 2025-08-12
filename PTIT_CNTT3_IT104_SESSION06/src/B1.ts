abstract class Shape {
    protected name: string;
    constructor(name: string) {
        this.name = name;
    }
    public getName(): string {
        return this.name;
    }
    public abstract getSize(): void;
}

class Rectangle extends Shape {
    private width: number;
    private height: number;

    constructor(name: string, width: number, height: number) {
        super(name);
        this.width = width;
        this.height = height;
    }

    public getSize(): void {
        let area = this.width * this.height;
        console.log(`Kích thước của ${this.getName()} là: ${area}`);
    }
}

let rect = new Rectangle("Hình chữ nhật A", 5, 4);
console.log("Tên:", rect.getName());
rect.getSize();
