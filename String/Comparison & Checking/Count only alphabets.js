let str = "Hello123World!"; 
let count = 0;
let i = 0;

while (str[i] !== undefined) {
    if ((str[i] >= 'A' && str[i] <= 'Z') || (str[i] >= 'a' && str[i] <= 'z')) {
        count++;
    }
    i++;
}

console.log("Number of alphabets:", count);