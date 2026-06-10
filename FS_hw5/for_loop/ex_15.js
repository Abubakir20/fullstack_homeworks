const array = [10, -4, 8, -343, 2, 5, 0, -23, 6];
let count = 0;

for (let i in array) {
    if (i % 2) {
        console.log(array[i]);
    }
}