const array = [10, -4, 8, -33, 12, 15, 0, -23, 36];

let max = array[0];
let min = array[0];

for (let i of array) {
    if (max < i) {
        max = i;
    } else if (min > i) {
        min = i;
    }
}

console.log("Max:", max, '\n', "Min:", min);