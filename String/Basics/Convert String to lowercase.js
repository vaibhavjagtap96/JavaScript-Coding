let str = "Hello WORLD 123!";
let result = "";

for (let i = 0; i < str.length; i++) {

    let ch = str[i];

    // check uppercase letter
    if (ch >= 'A' && ch <= 'Z') {
        result += String.fromCharCode(ch.charCodeAt(0) + 32);
    } else {
        result += ch;
    }
}

console.log("Lowercase string:", result);


// 🔍 Simple explanation

// 👉 Loop through each character
// 👉 If uppercase → convert using ASCII math
// 👉 Otherwise → keep same
// 👉 Build new string