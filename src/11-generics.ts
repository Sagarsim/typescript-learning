// Generics in typescript

// Here if we dont know the type, we can ensure the return type is same as arg type like this
function identity<MyType>(arg: MyType): MyType {
  return arg;
}

let op1 = identity("Test");
let op2 = identity(23);

//Generics with arrays

function getFirstElement<T>(arg: T[]): T | undefined {
  return arg[0];
}

let myNum = getFirstElement([1, 2, 3]);
let myName = getFirstElement(["Sam", "Bill", "Alice"]);

//Generic interfaces

interface KeyValuePair<K, V> {
  key: K;
  value: V;
}

let stringNumPair: KeyValuePair<string, number> = {
  key: "age",
  value: 29,
};

// Generic Classes

class DataStorage<T> {
  private data: T[] = [];

  addItem(item: T): void {
    this.data.push(item);
  }

  removeItem(item: T): void {
    this.data = this.data.filter((i) => i !== item);
  }

  getItems(): T[] {
    return [...this.data];
  }
}

let textStorage = new DataStorage<string>();
textStorage.addItem("test");

// Generic constraints

interface LengthWise {
  length: number;
}

function logLength<T extends LengthWise>(arg: T): T {
  console.log(arg.length);
  return arg;
}

logLength("hello");
logLength([1, 2, 3]);
