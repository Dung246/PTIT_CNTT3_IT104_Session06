class Animal {
    constructor(name) {
        this.name = name;
    }
    greet() {
        console.log(`Hello, I am a ${this.name}`);
    }
}
class Dog extends Animal {
    constructor() {
        super("Dog");
    }
    makeSound() {
        console.log("Gâu gâu!");
    }
}
class Cat extends Animal {
    constructor() {
        super("Cat");
    }
    makeSound() {
        console.log("Meo meo!");
    }
}
let dog = new Dog();
dog.greet();
dog.makeSound();
let cat = new Cat();
cat.greet();
cat.makeSound();
