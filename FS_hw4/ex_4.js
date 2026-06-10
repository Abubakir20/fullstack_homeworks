let number = "9234";
let arr = number.split("");

let isSorted = true;

for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) {
        isSorted = false;
        break;
    }
}

console.log(isSorted ? "True!" : "False!");