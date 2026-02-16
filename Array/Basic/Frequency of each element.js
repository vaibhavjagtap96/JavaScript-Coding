let arr = [1, 2, 2, 3, 3, 3];

let count = {};

for (let i = 0; i < arr.length; i++) {
  let value = arr[i];

  if (count[value]) {
    count[value] = count[value] + 1;
  } else {
    count[value] = 1;
  }
}

console.log(count);
