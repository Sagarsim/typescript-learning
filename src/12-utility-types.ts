interface Todo {
  title: string;
  description: string;
  createdAt: Date | undefined;
}

// Partial - make all fields optional

type PartialTodo = Partial<Todo>;
let updateTodo: PartialTodo = {
  description: "test",
};

// Required - all fields are required

type RequiredTodo = Required<Todo>;

// Readonly - make all fields readonly

type ReadonlyTodo = Readonly<Todo>;

// Pick - pick only specific properties

type PickTodo = Pick<Todo, "title" | "description">;

// Omit - omit specific properties

type OmitTodo = Omit<Todo, "description">;

// Record - construct object type with specific keys and value type

type PageInfo = {
  title: string;
  url: string;
};

type Pages = "home" | "about";

type Merged = Record<Pages, PageInfo>;

let myPages: Merged = {
  home: { title: "home", url: "/home" },
  about: { title: "about", url: "/about" },
};

// ReturnType - get return type of function

function createUser() {
  return {
    id: 1,
    name: "Sam",
  };
}

type UserType = ReturnType<typeof createUser>;
