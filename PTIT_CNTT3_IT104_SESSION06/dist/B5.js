class Vehicle {
    constructor(initialSpeed = 0) {
        this.speed = initialSpeed;
    }
    speedUp() {
        this.speed += 10;
        console.log(`Tăng tốc: Tốc độ hiện tại là ${this.speed}`);
    }
    slowDown() {
        this.speed = this.speed - 10 < 0 ? 0 : this.speed - 10;
        console.log(`Giảm tốc: Tốc độ hiện tại là ${this.speed}`);
    }
    stop() {
        this.speed = 0;
        console.log(`Dừng xe: Tốc độ hiện tại là ${this.speed}`);
    }
    getSpeed() {
        return this.speed;
    }
}
let vehicle = new Vehicle();
vehicle.speedUp();
vehicle.speedUp();
vehicle.slowDown();
vehicle.stop();
