// string literal types
let fruits: "apple" | "orange" | "mango";

//number literal types
let diceRole: 1 | 2 | 3 | 4 | 5 | 6;

// Combining  with other types

type SuccessResponse = {
  status: "success";
  message: string;
};

type FailureRepsonse = {
  statue: "error";
  method: string;
};

type ApiResponse = SuccessResponse | FailureRepsonse;
