"use strict";
class Person {
    //Constructor
    constructor(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    introduce() {
        return `Hi I am ${this.name}`;
    }
    getName() {
        return this.name;
    }
}
//OR
class Employee {
    constructor(id, name, department) {
        this.id = id;
        this.name = name;
        this.department = department;
    }
    getDetails() {
        return `${this.name} works in ${this.department}`;
    }
}
// Inheritence
class Manager extends Employee {
    constructor(id, name, department, teamSize) {
        super(id, name, department); //call constructor of parent class
        this.teamSize = teamSize;
    }
    getTeamInfo() {
        return `${this.name} manages ${this.teamSize} people`;
    }
}
const newEmp = new Manager(2, "sam", "eng", 4);
console.log(newEmp.getTeamInfo());
console.log(newEmp.getDetails());
