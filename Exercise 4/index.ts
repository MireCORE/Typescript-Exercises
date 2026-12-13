// Using Interface
interface User {
    username: string,
    password: string,
    email?: string,
    readonly id: number
}

function login(user: User): void{
    console.log(`${user.username} and ${user.password}`)
};

const login1: User ={
    username: "mire",
    password: "mireCore233",
    email: "mire@gmail.com",
    id: 1
};

const login2: User ={
    username: "mire",
    password: "mireCore233",
    id: 2
}

// it return this massege "Cannot assign to 'id' because it is a read-only property."
login2.id =  3;



