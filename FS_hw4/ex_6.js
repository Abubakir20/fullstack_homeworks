let num = 12345
let arr = String(num).split("");
let c = arr[arr.length - 1]

arr[arr.length - 1] = arr[0];
arr[0] = c;

console.log(arr.join(""))