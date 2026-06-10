let n = 723465;
let count = 0;

while (n > 0) {
    let digit = n % 10;

    if (digit % 2 === 0) {
        count++;
    }

    n = Math.floor(n / 10);
}

console.log(count);