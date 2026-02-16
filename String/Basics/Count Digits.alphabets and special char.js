let str = "JavaScript@2026!#";
let digits = 0, alphabets = 0, special = 0;

for (let i = 0; str[i] !== undefined; i++) {

    // जर character digit (0 ते 9) असेल
    if (str[i] >= '0' && str[i] <= '9') {
        digits++;
    }

    // जर character alphabet (A-Z किंवा a-z) असेल
    else if (
        (str[i] >= 'A' && str[i] <= 'Z') ||
        (str[i] >= 'a' && str[i] <= 'z')
    ) {
        alphabets++;
    }

    // वरचे दोन्ही नसतील तर तो special character
    else {
        special++;
    }
}

console.log("Digits:", digits);
console.log("Alphabets:", alphabets);
console.log("Special Characters:", special);
