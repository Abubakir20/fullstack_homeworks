let n = 12;
let i = 1;
let count = 0;

do {
    if (n % i === 0) {
        count++;
    }
    i++;
} while (i <= n);

console.log(count);