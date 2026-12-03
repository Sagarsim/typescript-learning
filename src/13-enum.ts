enum Direction {
  Up = 1, //here Up is an initializer, so eg: Right = 4
  Down,
  Left,
  Right,
}

let dir: Direction = Direction.Right;

//String enum

enum MyStatus {
  Pending = "PENDING",
  Approved = "APPROVED",
  Rejected = "REJECTED",
}

let stat: MyStatus = MyStatus.Approved;

// const enum (more performant)

const enum HttpStatus {
  OK = 200,
  BadRequest = 400,
  Unauthorized = 401,
  NotFound = 404,
}

function handleResponse(status: HttpStatus) {
  if (status === HttpStatus.OK) {
    console.log("success");
  }
}
