interface SpeedControl {
    speedUp(): void;
    slowDown(): void;
    stop(): void;
}

class Vehicle implements SpeedControl {
    private speed: number;

    constructor(initialSpeed: number = 0) {
        this.speed = initialSpeed;
    }

    public speedUp(): void {
        this.speed += 10; 
        console.log(`Tăng tốc: Tốc độ hiện tại là ${this.speed}`);
    }

    public slowDown(): void {
        this.speed = this.speed - 10 < 0 ? 0 : this.speed - 10; 
        console.log(`Giảm tốc: Tốc độ hiện tại là ${this.speed}`);
    }

    public stop(): void {
        this.speed = 0; 
        console.log(`Dừng xe: Tốc độ hiện tại là ${this.speed}`);
    }
    public getSpeed(): number {
        return this.speed;
    }
}
let vehicle = new Vehicle();
vehicle.speedUp();   
vehicle.speedUp();    
vehicle.slowDown();   
vehicle.stop();       
