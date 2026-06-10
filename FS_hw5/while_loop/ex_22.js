let n = 153;
let original = n;
let sum = 0;

while (n > 0) {
    let digit = n % 10;
    sum += digit ** 3;
    n = Math.floor(n / 10);
}

console.log(sum === original);