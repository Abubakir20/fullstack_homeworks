let n = 824561;
let max = -1;

while (n > 0) {
    let digit = n % 10;

    if (digit % 2 === 0 && digit > max) {
        max = digit;
    }

    n = Math.floor(n / 10);
}

console.log(max);