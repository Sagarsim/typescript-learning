"use strict";
//Object type annotation
let userDetails = {
    name: "Sam",
    age: 29,
    id: 1,
};
let laptop = {
    name: "Mac",
    price: 200000,
    getDiscount(percent) {
        return this.price * (percent / 100);
    },
};
