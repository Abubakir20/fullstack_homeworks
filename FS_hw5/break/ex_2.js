let arr = [4, 7, 2, -3, 8, 9];
let i = 0;

while (i < arr.length) {
    if (arr[i] < 0) {
        break;
    }

    console.log(arr[i]);
    i++;
}