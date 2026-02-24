let str = "Hello World";

let vowels = 0;
let consonants = 0;

for (let i = 0; i < str.length; i++) {

    let ch = str[i];

    // check if alphabet
    if ((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z')) {

        // vowel check (manual — no function)
        if (ch === 'A' || ch === 'E' || ch === 'I' || ch === 'O' || ch === 'U' ||
            ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
            vowels++;
        } else {
            consonants++;
        }
    }
}

console.log("Vowels:", vowels);
console.log("Consonants:", consonants);