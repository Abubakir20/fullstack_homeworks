let arr = [12, 25, 40, 100, 15];

let i = 0;

while (i < arr.length) {
    if (arr[i] === 100) {
        break;
    }

    console.log(arr[i]);
    i++;
}