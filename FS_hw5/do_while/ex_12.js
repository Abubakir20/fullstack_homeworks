let n = 12345;
let count = 0;

do {
    count++;
    n = Math.floor(n / 10);
} while (n);

console.log(count);