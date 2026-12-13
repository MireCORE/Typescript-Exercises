"use strict";
// Make userRole of Enum type
var UserRole;
(function (UserRole) {
    UserRole["superAdmin"] = "superAdmin";
    UserRole["moderator"] = "moderator";
    UserRole["viewer"] = "viewer";
})(UserRole || (UserRole = {}));
function canEditContent(userRole) {
    return userRole === UserRole.superAdmin || userRole === UserRole.moderator;
}
;
const userRole = UserRole.moderator;
const userRole2 = UserRole.viewer;
const userRole3 = UserRole.superAdmin;
console.log(`User role: ${userRole}, Can edit content: ${canEditContent(userRole)}`);
console.log(`User role: ${userRole2}, Can edit content: ${canEditContent(userRole2)}`);
console.log(`User role: ${userRole3}, Can edit content: ${canEditContent(userRole3)}`);
// Type Assertion with as
const button = document.querySelector('button');
button.disabled = true;
