const array = [10, -4, 8, -343, 2, 5, 0, -23, 6];
let total = 0;

for (let i of array) {
    if (i > 0) {
        total += i;
    }
}
console.log(total)