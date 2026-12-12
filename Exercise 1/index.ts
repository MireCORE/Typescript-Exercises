
// declaring variables with type annotations
let productName: string = "Gadget";
let price: number = 99.99;
let discountAvailable: boolean = true;


// Converting a javascript function to TypeScript with type annotations
function calculateDiscountedPrice(price: number, discount: number): number {
    return price - (price * discount);
}

calculateDiscountedPrice(price, 0.1); // Example usage with a 10% discount

// using unknown type for a variable
function printLength(x:unknown): void {
    if (typeof x === "string") {
        console.log(`Length of the string is: ${x.length}`);
    } else if (Array.isArray(x)) {
        console.log(`Length of the array is: ${x.length}`);
    } else {
        console.log("Input is neither a string nor an array.");
    }
}

printLength("Hello, World!");
printLength([1, 2, 3, 4, 5])