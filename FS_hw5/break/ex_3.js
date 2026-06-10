let arr = [5, 8, 3, 0, 9, 1];
let i = 0;

while (i < arr.length) {
    if (arr[i] === 0) {
        break;
    }

    console.log(arr[i]);
    i++;
}