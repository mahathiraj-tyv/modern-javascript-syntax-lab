// ! Exercise 6:
// a. Define a variable named `propertyName` and assign a string (like 
//    'username', 'age', or 'email') to it.
// 
// b. Create an object named `userProfile`. 
// 
// c. Use `propertyName` as a dynamic key in `userProfile`. Assign it a 
//    relevant value.
//
// d. Console log the `userProfile` object to see the result.
//
// Your code here:

const propertyName = "username";

const userProfile = {
  [propertyName]: "Anna"
};

console.log(userProfile);

//similarly for age, and email just change the propertyName into age or email

//const propertyName = "age";
//const userProfile = {
 // [propertyName]: 22
// };

//const propertyName = "email";
//const userProfile = {
 // [propertyName]: "anna@gmail.com"
// };
