//Interface
interface User {
  name: string;
  age: number;
  email?: string; // optional property
  readonly id: number; // read only property
}

//Object type annotation
let userDetails: User = {
  name: "Sam",
  age: 29,
  id: 1,
};

// user.id = 2; not allowed as it is readonly

// Interface with methods

interface Product {
  name: string;
  price: number;
  getDiscount: (percent: number) => number;
}

let laptop: Product = {
  name: "Mac",
  price: 200000,
  getDiscount(percent: number): number {
    return this.price * (percent / 100);
  },
};
