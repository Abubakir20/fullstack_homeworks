let arr = [5, 2, 8, 1, 3, 4, 12];

for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] > arr[j]) {
            let c = arr[i];
            arr[i] = arr[j];
            arr[j] = c;
        }
    }
}

console.log(arr);