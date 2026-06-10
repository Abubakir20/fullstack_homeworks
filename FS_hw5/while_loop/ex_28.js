let n = 752348;
let min = 9;

while (n > 0) {
    let digit = n % 10;

    if (
        (digit === 2 ||
         digit === 3 ||
         digit === 5 ||
         digit === 7) &&
         min > digit
    ) {
        min = digit;
    }

    n = Math.floor(n / 10);
}

console.log(min);