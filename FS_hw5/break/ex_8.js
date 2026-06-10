let arr = [14, 32, 50, 81, 9];

let i = 0;

while (i < arr.length) {
    if (arr[i] % 2) {
        console.log(arr[i]);
        break;
    }

    i++;
}