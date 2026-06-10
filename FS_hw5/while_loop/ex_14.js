let n = 58291;
let max = 0;

while (n > 0) {
    let digit = n % 10;

    max = (digit > max) ? digit : max;

    n = Math.floor(n / 10);
}

console.log(max);