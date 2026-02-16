let str = "Hello123 World!@#"; 
let count = 0;
let i = 0;

while (str[i] !== undefined) {
    if ((str[i] >= 'A' && str[i] <= 'Z') || 
        (str[i] >= 'a' && str[i] <= 'z') || 
        (str[i] >= '0' && str[i] <= '9')) {
        count++;
    }
    i++;
}

console.log("Number of alphanumeric characters:", count);