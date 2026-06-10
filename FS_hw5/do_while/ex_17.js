let n = 58291;
let min = 9;

do {
    let digit = n % 10;

    if (digit < min) {
        min = digit;
    }

    n = Math.floor(n / 10);
} while (n > 0);

console.log(min);