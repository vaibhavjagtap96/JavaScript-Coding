let s = "HelloWorld";
let ch = "d";
let i = 0;

while (s[i] !== undefined) i++;

console.log(s[i - 1] === ch ? "Ends with character" : "Does not end with character");


// ---------------------------------------------

// let s = "HelloWorld";
// let ch = "d";
// let i = 0;

// while (s[i] !== undefined) {
//     i++;
// }

// if (s[i - 1] === ch)
//     console.log("Ends with character");
// else
//     console.log("Does not end with character");
