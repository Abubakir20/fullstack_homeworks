let arr = [10, 20, 30, 50, 40];
let max = 50;

let i = 0;

while (i < arr.length) {
    if (arr[i] === max) {
        break;
    }

    console.log(arr[i]);
    i++;
}