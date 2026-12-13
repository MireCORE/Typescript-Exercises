// Function Echo with generic type parameter T
function echo<T>(input: T): T {
    return input;
}

const result1 = echo<string>("Hello, TypeScript!");
const result2 = echo<number>(42);

console.log(result1);
console.log(result2);

// Generic interface 
interface ApiResult<T> {
    data: T;
    status: string;
}

const apiResponse1: ApiResult<string> = {
    data: "Success",
    status: "200 OK"
}; 

const apiResponse2: ApiResult<{ id: number; name: string }> = {
    data: { id: 1, name: "John Doe" },
    status: "200 OK"
};

console.log(apiResponse1);
console.log(apiResponse2);

// first iterm function with generic type parameter T

function first<T>(iterm: T[]): T {
    return iterm[0];
}

const firstString = first<string>(["apple", "banana", "cherry"]);

const firstNumber = first<number>([10, 20, 30]);

const firstObject = first<{ id: number; name: string }>([
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" }
]);

console.log(firstString);
console.log(firstNumber);
console.log(firstObject);   