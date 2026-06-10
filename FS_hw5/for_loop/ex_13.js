const array = [10, -4, 8, -343, 12, 15, 0, -23, 36];

let min = array[0]

for (let i of array) {
    if (min > i) {
        min = i;
    }
}

console.log(min);