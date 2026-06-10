const array = [10, -4, 8, -343, 2, 5, 0, -23, 26];
let count = 0;

for (let i in array) {
    if (i % 2 == 0) {
        console.log(array[i]);
    }
}