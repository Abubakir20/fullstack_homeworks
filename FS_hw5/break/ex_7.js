let arr = [1, 3, 5, 8, 9];

let i = 0;

while (i < arr.length) {
    if (arr[i] % 2 === 0) {
        console.log(arr[i]);
        break;
    }

    i++;
}