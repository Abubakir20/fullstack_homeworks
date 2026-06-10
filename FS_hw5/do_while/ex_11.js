let n = 1234;
let sum = 0;

do {
    sum += n % 10;
    n = Math.floor(n / 10);
} while (n);

console.log(sum);