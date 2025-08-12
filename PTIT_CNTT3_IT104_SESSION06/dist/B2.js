class Job {
    constructor(type) {
        this.type = type;
    }
    printType() {
        console.log(`Loại công việc: ${this.type}`);
    }
}
class ParttimeJob extends Job {
    constructor(workingHours) {
        super("Bán thời gian");
        this.workingHours = workingHours;
    }
    calculateSalary() {
        return this.workingHours * 30000;
    }
}
class FulltimeJob extends Job {
    constructor() {
        super("Toàn thời gian");
    }
    calculateSalary() {
        return 10000000;
    }
}
let parttime = new ParttimeJob(40);
let fulltime = new FulltimeJob();
parttime.printType();
console.log(`Lương: ${parttime.calculateSalary()} VND\n`);
fulltime.printType();
console.log(`Lương: ${fulltime.calculateSalary()} VND`);
