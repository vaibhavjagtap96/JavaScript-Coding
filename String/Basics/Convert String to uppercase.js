let str = "Hello world 123!";
let result = "";

for (let i = 0; i < str.length; i++) {

    let ch = str[i];

    // check lowercase letter
    if (ch >= 'a' && ch <= 'z') {
        result += String.fromCharCode(ch.charCodeAt(0) - 32);
    } else {
        result += ch;
    }
}

console.log("Uppercase string:", result);