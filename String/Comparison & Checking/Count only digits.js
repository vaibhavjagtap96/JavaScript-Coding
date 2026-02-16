let str = "Hello123World456";
let count = 0;
let i = 0;

while (str[i] !== undefined) {
    if (str[i] >= '0' && str[i] <= '9') {
        count++;
    }
    i++;
}

console.log("Number of digits:", count);