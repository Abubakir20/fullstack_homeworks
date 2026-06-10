let n = 58291;
let max = 0;

do {
    let digit = n % 10;

    if (digit > max) {
        max = digit;
    }

    n = Math.floor(n / 10);
} while (n > 0);

console.log(max);