// Primitives

let username: string = "Sam";
let age: number = 29;
let isAdmin: boolean = false;

// Arrays
let numbers: number[] = [1, 2, 3, 4];
let names: string[] = ["Sam", "Bill"];

//Tuples
let person: [string, number] = ["Sam", 34];

//Enum
enum Color {
  Red,
  Green,
  Blue,
}

let myColor: Color = Color.Blue;

// Any (avoid when possible)
let random: any = 10;
random = "Sam";
random = true;

//Unknown (safer than any)
let user: unknown;
user = 5;
user = "text";

// Void (for functions that do not return anything)

function test(text: string): void {
  console.log(text);
}

// Null and undefined
let nullValue: null = null;
let undefinedValue: undefined = undefined;
