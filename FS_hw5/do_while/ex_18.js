let n = 123456;
let count = 0;

do {
    let digit = n % 10;

    if (digit % 2 === 0) {
        count++;
    }

    n = Math.floor(n / 10);
} while (n > 0);

console.log(count);