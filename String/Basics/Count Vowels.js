let str = "JavaScript is very easy";
let count = 0;

for (let i = 0; str[i] !== undefined; i++) {

    // जर character vowel असेल (a, e, i, o, u)
    if (
        str[i] === 'a' || str[i] === 'e' || str[i] === 'i' ||
        str[i] === 'o' || str[i] === 'u' ||
        str[i] === 'A' || str[i] === 'E' || str[i] === 'I' ||
        str[i] === 'O' || str[i] === 'U'
    ) {
        count++; // vowel सापडला म्हणून count वाढवतो
    }
}

// एकूण किती vowels आहेत ते print करतो
console.log("Total vowels:", count);
