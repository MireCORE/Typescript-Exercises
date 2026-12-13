"use strict";
// Typescript Function
function fullName(firstName, lastName) {
  return firstName + " " + lastName;
}
fullName("Mire", "Core");
// Optional and default parameters
function registerUser(username, isAdmin, language = "eng") {
  return {
    username,
    isAdmin: isAdmin ?? false,
    language,
  };
}
const user1 = registerUser("Mire");
const user2 = registerUser("Mire", true);
const user3 = registerUser("Mire", false, "fr");
console.log(user1);
console.log(user2);
console.log(user3);
// Rest Function
function Avarage(...scores) {
  return scores.reduce((a, b) => a + b, 0);
}
const avg = average(10, 20, 30, 40, 50);
console.log(avg);
