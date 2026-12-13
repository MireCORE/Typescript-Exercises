"use strict";
// Function Echo with generic type parameter T
function echo(input) {
    return input;
}
const result1 = echo("Hello, TypeScript!");
const result2 = echo(42);
console.log(result1);
console.log(result2);
const apiResponse1 = {
    data: "Success",
    status: "200 OK"
};
const apiResponse2 = {
    data: { id: 1, name: "John Doe" },
    status: "200 OK"
};
console.log(apiResponse1);
console.log(apiResponse2);
// first iterm function with generic type parameter T
function first(iterm) {
    return iterm[0];
}
const firstString = first(["apple", "banana", "cherry"]);
const firstNumber = first([10, 20, 30]);
const firstObject = first([
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" }
]);
console.log(firstString);
console.log(firstNumber);
console.log(firstObject);
