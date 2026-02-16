let str = "HelloWorld";
let sub = "World";
let found = false;

for (let i = 0; str[i] !== undefined; i++) {
    let j = 0;
    while (sub[j] !== undefined && str[i + j] === sub[j]) {
        j++;
    }
    if (sub[j] === undefined) {
        found = true;
        break;
    }
}

console.log(found ? "Substring found" : "Substring not found");