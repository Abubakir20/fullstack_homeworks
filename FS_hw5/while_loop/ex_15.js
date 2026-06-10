let n = 582910;
let min = 9;

while (n > 0) {
    let digit = n % 10;

    min = (min > digit) ? digit : min;

    n = Math.floor(n / 10);
}

console.log(min);