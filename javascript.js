
// DAY 74 - 100 DAYS OF CODE

// 1. Splice in Arrays
let fruits = ["Apple", "Banana", "Mango", "Orange"];
fruits.splice(1, 1, "Grapes");
console.log("Splice:", fruits);

// 2. Sort in Arrays
let numbers = [40, 10, 30, 20];
numbers.sort((a, b) => a - b);
console.log("Sorted:", numbers);

// 3. Array References
let arr1 = [10, 20, 30];
let arr2 = arr1;
arr2.push(40);
console.log("Array 1:", arr1);
console.log("Array 2:", arr2);

// 4. Constant Arrays
const colors = ["Red", "Blue", "Green"];
colors.push("Yellow");
console.log("Colors:", colors);

// 5. Nested Arrays
let students = [
    ["Anu", 90],
    ["Rahul", 85],
    ["Priya", 95]
];
console.log("Nested Array:", students);
console.log("Student:", students[0][0]);

// 6. Dry Run
let x = 1;
for (let i = 1; i <= 5; i++) {
    x = x + i;
    console.log("i =", i, "x =", x);
}

// 7. Print Odd Numbers
for (let i = 1; i <= 10; i++) {
    if (i % 2 !== 0) {
        console.log("Odd:", i);
    }
}

// 8. Print Even Numbers
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log("Even:", i);
    }
}

// 9. Infinite Loop concept (safe example)
// Never run an actual infinite loop!
let count = 1;
while (count <= 5) {
    console.log("Count:", count);
    count++;
}

// 10. Multiplication Table
let num = 5;
for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + num * i);
}

// 11. Nested For Loop
for (let i = 1; i <= 3; i++) {
    let pattern = "";
    for (let j = 1; j <= 3; j++) {
        pattern += "* ";
    }
    console.log(pattern);
}

// 12. While Loop
let a = 1;
while (a <= 5) {
    console.log(a);
    a++;
}

// 13. Favorite Movie
let favoriteMovie = "Interstellar";
console.log("Favorite Movie:", favoriteMovie);

// 14. Activity
let activity = "Learning JavaScript";
console.log("Activity:", activity);

// 15. Event Listeners
// Browser-based topics: Event listeners, this,
// keyboard events and form events require HTML + browser DOM.
// They cannot run directly in a normal Node.js terminal.
