// type assertions
let someValue: unknown = "Hellow world";
let strLength: number = (someValue as string).length;
// OR
let strLength2: number = (<string>someValue).length;

// Type guards

function processValue(value: string | number) {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(value.toFixed(2)); // we cannot use string methods here
  }
}

// instanceof type guard

class Dog {
  bark() {
    console.log("bhau");
  }
}

class Cat {
  meow() {
    console.log("meow");
  }
}

function makeSound(animal: Dog | Cat) {
  if (animal instanceof Dog) {
    animal.bark();
  } else {
    animal.meow();
  }
}
