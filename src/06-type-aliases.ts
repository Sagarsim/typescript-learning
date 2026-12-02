// Type aliases
type Point = {
  x: number;
  y: number;
};

let point: Point = { x: 10, y: 20 };

// Type alias for primitives

type ID = string | number; //here "|" means union

// Type vs Interface

// Interfaces can be extended, type aliases cannot
interface Animal {
  name: string;
}

interface Dog extends Animal {
  breed: string;
}

// Interfaces can be declared 2 or more times and they will merge into each other

interface Animal {
  name: string;
}
interface Animal {
  age: number;
}

// interfaces are used for object shapes,
// type aliases are used for union/intersections
