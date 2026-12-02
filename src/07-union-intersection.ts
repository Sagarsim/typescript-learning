// Union types (OR)

type Status = "pending" | "approved" | "rejected";

// Intersection types (AND)

interface Colorful {
  color: string;
}
interface Circle {
  radius: number;
}

type ColorfulCircle = Colorful & Circle;

let myCircle: ColorfulCircle = {
  color: "red",
  radius: 30,
};
