let str = "HeLLo World 123!";
let result = "";

for (let i = 0; i < str.length; i++) {

    let ch = str[i];

    // uppercase → lowercase
    if (ch >= 'A' && ch <= 'Z') {
        result += String.fromCharCode(ch.charCodeAt(0) + 32);
    }

    // lowercase → uppercase
    else if (ch >= 'a' && ch <= 'z') {
        result += String.fromCharCode(ch.charCodeAt(0) - 32);
    }

    // other characters stay same
    else {
        result += ch;
    }
}

console.log("Toggled string:", result);
2

// 🔍 Simple logic

// Loop each character →

// ✅ If uppercase → convert to lowercase
// ✅ If lowercase → convert to uppercase
// ✅ Else → keep same

// ASCII math handles conversion.