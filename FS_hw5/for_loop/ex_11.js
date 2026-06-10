const array = [10, -4, 8, -343, 2, 5, 0, -23, 6];
let count = 0;

for (let i of array) {
    if (i > 0) {
        count += 1;
    }
}
console.log(count)