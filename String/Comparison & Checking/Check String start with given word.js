let str = "HelloWorld";
let start = "Hello";
let match = true;

for (let i = 0; start[i] !== undefined; i++) {
    if (str[i] !== start[i]) {
        match = false;
        break;
    }
}

console.log(match ? "String starts with given word" : "Does not start with given word");