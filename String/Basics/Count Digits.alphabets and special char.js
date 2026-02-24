let str = "Hello123@#World!";

let alphabets = 0;
let digits = 0;
let special = 0;

for (let i = 0; i < str.length; i++) {

    let ch = str[i];

    // alphabet check
    if ((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z')) {
        alphabets++;
    }

    // digit check
    else if (ch >= '0' && ch <= '9') {
        digits++;
    }

    // everything else = special character
    else {
        special++;
    }
}

console.log("Alphabets:", alphabets);
console.log("Digits:", digits);
console.log("Special characters:", special);