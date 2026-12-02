"use strict";
// type assertions
let someValue = "Hellow world";
let strLength = someValue.length;
// OR
let strLength2 = someValue.length;
// Type guards
function processValue(value) {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    }
    else {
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
function makeSound(animal) {
    if (animal instanceof Dog) {
        animal.bark();
    }
    else {
        animal.meow();
    }
}
