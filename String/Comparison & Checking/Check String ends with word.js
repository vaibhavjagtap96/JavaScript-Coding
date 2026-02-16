let str = "HelloWorld";
let end = "World";
let match = true;

let i = 0;
let j = 0;

// find str length
while (str[i] !== undefined) i++;
// find end length
while (end[j] !== undefined) j++;

// check from the end
for (let k = 0; k < j; k++) {
    if (str[i - j + k] !== end[k]) {
        match = false;
        break;
    }
}

console.log(match ? "String ends with given word" : "Does not end with given word");