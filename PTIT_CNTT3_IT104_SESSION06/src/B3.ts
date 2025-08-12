abstract class Animal {
    protected name: string;
    constructor(name: string) {
        this.name = name;
    }
    public greet(): void {
        console.log(`Hello, I am a ${this.name}`);
    }
    public abstract makeSound(): void;
}
class Dog extends Animal {
    constructor() {
        super("Dog");
    }
    public makeSound(): void {
        console.log("Gâu gâu!");
    }
}

class Cat extends Animal {
    constructor() {
        super("Cat");
    }

    public makeSound(): void {
        console.log("Meo meo!");
    }
}
let dog = new Dog();
dog.greet();        
dog.makeSound();   

let cat = new Cat();
cat.greet();         
cat.makeSound();   
