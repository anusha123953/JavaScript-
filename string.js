
// ==========================================
// JAVASCRIPT STRING METHODS - COMPLETE CODE
// ==========================================


// 1. STRING METHODS

console.log("========== STRING METHODS ==========");

let str = "Hello JavaScript";

console.log("Length:", str.length);
console.log("First character:", str[0]);
console.log("Second character:", str[1]);
console.log("Last character:", str[str.length - 1]);

console.log("Uppercase:", str.toUpperCase());
console.log("Lowercase:", str.toLowerCase());


// 2. TRIM METHOD

console.log("\n========== TRIM METHOD ==========");

let text = "   Hello JavaScript   ";

console.log("Original:", text);
console.log("Trim:", text.trim());
console.log("Trim Start:", text.trimStart());
console.log("Trim End:", text.trimEnd());


// 3. STRINGS ARE IMMUTABLE

console.log("\n========== STRING IMMUTABILITY ==========");

let name = "Hello";

name[0] = "Y";

console.log("After modification:", name);

name = "Y" + name.slice(1);

console.log("New string:", name);


// 4. TOUPPERCASE AND TOLOWERCASE

console.log("\n========== UPPERCASE AND LOWERCASE ==========");

let city = "Bangalore";

console.log("Uppercase:", city.toUpperCase());
console.log("Lowercase:", city.toLowerCase());


// 5. METHODS WITH ARGUMENTS - INDEXOF

console.log("\n========== INDEXOF METHOD ==========");

let language = "JavaScript Programming";

console.log("Index of S:", language.indexOf("S"));
console.log("Index of Programming:", language.indexOf("Programming"));
console.log("Index of Java:", language.indexOf("Java"));
console.log("Index of Python:", language.indexOf("Python"));


// 6. METHOD CHAINING

console.log("\n========== METHOD CHAINING ==========");

let word = "   hello javascript   ";

let result = word.trim().toUpperCase();

console.log(result);

let student = "   anusha   ";

console.log(student.trim().toUpperCase().slice(0, 3));


// 7. SLICE METHOD

console.log("\n========== SLICE METHOD ==========");

let languageName = "JavaScript";

console.log("Slice 0 to 4:", languageName.slice(0, 4));
console.log("Slice 4:", languageName.slice(4));
console.log("Slice 2 to 7:", languageName.slice(2, 7));
console.log("Slice -3:", languageName.slice(-3));
console.log("Slice 0 to -2:", languageName.slice(0, -2));


// 8. REPLACE AND REPLACEALL METHOD

console.log("\n========== REPLACE METHOD ==========");

let sentence = "I love Java";

console.log(sentence.replace("Java", "Python"));

let fruits = "apple apple apple";

console.log(fruits.replace("apple", "mango"));
console.log(fruits.replaceAll("apple", "mango"));


// 9. REPEAT METHOD

console.log("\n========== REPEAT METHOD ==========");

let message = "Hello ";

console.log(message.repeat(3));

let star = "*";

console.log(star.repeat(10));


// 10. PRACTICE QUESTIONS

console.log("\n========== PRACTICE QUESTIONS ==========");


// Question 1: Remove spaces

let q1 = "   JavaScript   ";

console.log("Q1:", q1.trim());


// Question 2: Convert to uppercase

let q2 = "javascript";

console.log("Q2:", q2.toUpperCase());


// Question 3: Find index of a word

let q3 = "I love programming";

console.log("Q3:", q3.indexOf("programming"));


// Question 4: Replace JavaScript with Python

let q4 = "I am learning JavaScript";

console.log("Q4:", q4.replace("JavaScript", "Python"));


// Question 5: Print a word five times

let q5 = "Coding ";

console.log("Q5:", q5.repeat(5));


// Question 6: Extract Java from JavaScript

let q6 = "JavaScript";

console.log("Q6:", q6.slice(0, 4));


// Question 7: Reverse a string

let q7 = "hello";

let reversed = q7.split("").reverse().join("");

console.log("Q7:", reversed);


// Question 8: Count vowels

let q8 = "javascript";

let count = 0;

for (let char of q8) {
    if ("aeiou".includes(char)) {
        count++;
    }
}

console.log("Q8: Vowel count:", count);


// Question 9: Check palindrome

let q9 = "madam";

let reverse = q9.split("").reverse().join("");

if (q9 === reverse) {
    console.log("Q9: Palindrome");
} else {
    console.log("Q9: Not a palindrome");
}


// Question 10: Capitalize first letter

let q10 = "javascript";

let capitalized = q10[0].toUpperCase() + q10.slice(1);

console.log("Q10:", capitalized);


// ==========================================
// END OF JAVASCRIPT STRING METHODS
// ==========================================
