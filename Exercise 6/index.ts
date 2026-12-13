// Make userRole of Enum type

enum UserRole {
    superAdmin = "superAdmin",
    moderator = "moderator",
    viewer = "viewer"
}

function canEditContent(userRole: UserRole): boolean {
    return userRole === UserRole.superAdmin || userRole === UserRole.moderator;
};

const userRole: UserRole = UserRole.moderator;

const userRole2: UserRole = UserRole.viewer;

const userRole3: UserRole = UserRole.superAdmin;

console.log(`User role: ${userRole}, Can edit content: ${canEditContent(userRole)}`);
console.log(`User role: ${userRole2}, Can edit content: ${canEditContent(userRole2)}`); 
console.log(`User role: ${userRole3}, Can edit content: ${canEditContent(userRole3)}`); 


// Type Assertion with as

const btn = document.querySelector("button") as HTMLButtonElement;

btn.disabled = true;