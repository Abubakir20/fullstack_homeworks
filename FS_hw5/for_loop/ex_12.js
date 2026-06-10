const array = [10, -4, 8, -343, 12, 15, 0, -23, 36];

let max = array[0]

for (let i of array) {
    if (i > max) {
        max = i;
    }
}

console.log(max);