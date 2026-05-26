/*
1. Write a function for each operation listed above using the Math
module.
2. Test each function with sample inputs to ensure it works as intended.
3. Combine the individual functions into a single "calculator" program
where the user can select an operation and input the required values.
4. Test the calculator by performing the following:
● Find the absolute value of -45.67. %
● Raise 5 to the power of 3.%
● Calculate the square root of 144. %
● Determine the largest and smallest values from [3, 78, -12,
0.5, 27]. 
● Generate a random number between 1 and 50.

The
calculator must include functionality to perform the following:
● Absolute Value Calculation: Given any number, return its absolute
value.
*/
function absoluteDigit(num1) {
let absolute = Math.abs(num1);
return absolute;
}
console.log(absoluteDigit(-45.67));

//● Power Calculation: Calculate and return the value of a base raised to
//a specific power.
function toThePower(num2,num3) {
let power = Math.pow(num2, num3);
return power;
}
console.log(toThePower(5,3));
console.log(toThePower(2,4));
console.log(toThePower(9,2));

//● Square Root Finder: Calculate the square root of a number.
function squareRoot(num1) {
    let root = Math.sqrt(num1);
    return root;
}
console.log(squareRoot(144));


//● Maximum and Minimum Finder: From a given set of numbers,
//determine the largest and smallest values.
function maxMinFinder(...num1) {
    let rangeMin = Math.min(...num1); 
    let rangeMax = Math.max(...num1);
return {min: rangeMin, max: rangeMax};
}
console.log(maxMinFinder(2,5,7,13,44,56,87,10,31,1029));
console.log(maxMinFinder(3, 78, -12, 0.5, 27));


//● Random Number Generator: Generate a random integer within a
//specified range.
function randomGenerator() {
    let randomNumber = Math.random() * 50 + 1; 
    let result = Math.trunc(randomNumber);
    //let rangeMin = Math.min(1); 
    //let rangeMax = Math.max(50)
    return result;
}
console.log(randomGenerator());
console.log(Math.random());
console.log(Math.random() * 50);

//● Custom Rounding: Round a number to a specified number of decimal
//places.
function roundHundred (num1) {
    let roundedNumber = Math.round(num1 * 100)/100;
    return roundedNumber;
}
console.log(roundHundred(34.0923));
console.log(roundHundred(23.653));