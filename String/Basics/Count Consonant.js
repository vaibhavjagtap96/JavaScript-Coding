let str = "JavaScript is very easy";
let c = 0;

for (let i = 0; str[i] !== undefined; i++) {

    // जर character alphabet असेल
    if (
        (str[i] >= 'a' && str[i] <= 'z') ||
        (str[i] >= 'A' && str[i] <= 'Z')
    ) {

        // आणि तो vowel नसेल तर तो consonant आहे
        if (
            str[i] != 'a' && str[i] != 'e' && str[i] != 'i' &&
            str[i] != 'o' && str[i] != 'u' &&
            str[i] != 'A' && str[i] != 'E' && str[i] != 'I' &&
            str[i] != 'O' && str[i] != 'U'
        ) {
            c++; // consonant सापडला म्हणून count वाढवतो
        }
    }
}

console.log("Total consonants:", c);
