class Person {
  //Properties
  private name: string;
  protected age: number;
  public email: string;

  //Constructor
  constructor(name: string, age: number, email: string) {
    this.name = name;
    this.age = age;
    this.email = email;
  }

  public introduce(): string {
    return `Hi I am ${this.name}`;
  }

  public getName(): string {
    return this.name;
  }
}

//OR

class Employee {
  constructor(
    private id: number,
    public name: string,
    protected department: string,
  ) {}

  getDetails(): string {
    return `${this.name} works in ${this.department}`;
  }
}

// Inheritence

class Manager extends Employee {
  constructor(
    id: number,
    name: string,
    department: string,
    private teamSize: number,
  ) {
    super(id, name, department); //call constructor of parent class
  }

  getTeamInfo(): string {
    return `${this.name} manages ${this.teamSize} people`;
  }
}

const newEmp = new Manager(2, "sam", "eng", 4);
console.log(newEmp.getTeamInfo());
console.log(newEmp.getDetails());
