// Typescript Function

function fullName(firstName: string, lastName: string): string{
    return firstName + " " + lastName
}

console.log(fullName("Mire", "Core"));

// Optional and default parameters
function registerUser(username: string, isAdmin?: boolean, language: string = "eng") {
    return {
        username,
        isAdmin: isAdmin ?? false,
        language
    }
};

const user1 = registerUser("Mire");

const user2 = registerUser("Mire", true);

const user3 = registerUser("Mire", false, "fr");

console.log(user1);
console.log(user2);
console.log(user3);

// Rest Function
function average(...scores: number[]): number {
    if (scores.length === 0) {
        throw new Error("At least one score is required.");
    }

    const total = scores.reduce((a, b) => a + b, 0);

    return total / scores.length;
}

console.log(average(78, 75, 90));


 
