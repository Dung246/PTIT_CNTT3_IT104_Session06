interface IAnimal{
    //CÁC THUỘC TÍNH
    name:string; // tên đọng vật
    age: number; //tuổi động vật
    category:string | number | boolean //loại động vật

    //CÁC PHƯƠNG THỨC
    sound():string; //Trả về âm thanh của động vật
    getDetail():string; // lấy thông tin chi tiết của động vật
    move():string; //Trả về hành động di chuyển của động vật
    feed():string; //Mô tả thức ăn của động vật
}

//B2:Tạo abstract class Animal
abstract class Animal implements IAnimal{
    name:string;
    age:number;
    category:string | number | boolean;
    constructor(name:string, age:number, category:string| number | boolean){
        this.name=name;
        this.age=age;
        this.category=category;
    }    

    sound():string{
        return '';
    }
    getDetail(): string {
        return '';
    }
    move(): string {
        return '';
    }
    feed(): string {
        return '';
    }
}
//B3:Tạo các class con kế thừa từ class cha
 class Bird extends Animal {
    wingSpan: string| number; // khoảng cách giữa hai cánh
    constructor(name:string,age:number,wingSpan:string){
        super(name,age,wingSpan);
            this.name=name;
            this.age=age;
            this.wingSpan=wingSpan;
        }
        move(): string {
            return `Phương thức di chuyển của ${this.name} là bay`;
        }
}
 class Mammal extends Animal {
    furColor: string; 
    constructor(name:string,age:number,furColor:string){
        super(name,age,furColor);
            this.name=name;
            this.age=age;
            this.furColor=furColor;
        }
        move(): string {
            return `Phương thức di chuyển của ${this.name} là đi bộ`;
        }
    }
 class RepTitle extends Animal{
        venomous: boolean;
        constructor(name:string,age:number,venomous:boolean){
            super(name,age,venomous);
            this.name=name;
            this.age=age;
            this.venomous=venomous;
        }   
        move():string{
            return `Phương thức di chuyển của ${this.name} là bò`;
        }
    }
 //b4:tẠO MẢNG ĐỘNG VẬT
 let animals=[new Bird("Đại bàng",2,"màu đen"),new Mammal("Hổ",5,"Màu vàng"),new RepTitle("Rắn",3,true)];       
 animals.forEach(animal=>{
    console.log(`Tên: ${animal.name}, Tuổi: ${animal.age}, Loại: ${animal.category}`);
    console.log(`Âm thanh: ${animal.sound()}`);
    console.log(`Di chuyển: ${animal.move()}`);
    console.log(`Thức ăn: ${animal.feed()}`);
 })