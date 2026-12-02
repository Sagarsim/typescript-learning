"use strict";
// Primitives
let username = "Sam";
let age = 29;
let isAdmin = false;
// Arrays
let numbers = [1, 2, 3, 4];
let names = ["Sam", "Bill"];
//Tuples
let person = ["Sam", 34];
//Enum
var Color;
(function (Color) {
    Color[Color["Red"] = 0] = "Red";
    Color[Color["Green"] = 1] = "Green";
    Color[Color["Blue"] = 2] = "Blue";
})(Color || (Color = {}));
let myColor = Color.Blue;
// Any (avoid when possible)
let random = 10;
random = "Sam";
random = true;
//Unknown (safer than any)
let user;
user = 5;
user = "text";
// Void (for functions that do not return anything)
function test(text) {
    console.log(text);
}
// Null and undefined
let nullValue = null;
let undefinedValue = undefined;
