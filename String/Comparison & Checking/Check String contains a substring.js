let str = "HelloWorld";
let sub = "World";
let found = false;

for (let i = 0; str[i] !== undefined; i++) {
    let j = 0;

    while (str[i + j] !== undefined && sub[j] !== undefined && str[i + j] === sub[j]) {
        j++;
    }

    if (sub[j] === undefined) {
        found = true;
        break;
    }
}

if (found) {
    console.log("Substring found");
} else {
    console.log("Substring not found");
}
