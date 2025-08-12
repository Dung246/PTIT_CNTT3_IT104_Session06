abstract class Job {
    protected type: string;
    constructor(type: string) {
        this.type = type;
    }

    public printType(): void {
        console.log(`Loại công việc: ${this.type}`);
    }

    public abstract calculateSalary(): number;
}

class ParttimeJob extends Job {
    private workingHours: number;

    constructor(workingHours: number) {
        super("Bán thời gian");
        this.workingHours = workingHours;
    }

    public calculateSalary(): number {
        return this.workingHours * 30000;
    }
}

class FulltimeJob extends Job {
    constructor() {
        super("Toàn thời gian");
    }

    public calculateSalary(): number {
        return 10000000;
    }
}

let parttime = new ParttimeJob(40); 
let fulltime = new FulltimeJob();

parttime.printType();
console.log(`Lương: ${parttime.calculateSalary()} VND\n`);

fulltime.printType();
console.log(`Lương: ${fulltime.calculateSalary()} VND`);
