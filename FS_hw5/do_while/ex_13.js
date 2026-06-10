
let n = 7284;
let reverse = 0;

do {
    reverse = reverse * 10 + (n % 10);
    n = Math.floor(n / 10);
} while (n > 0);

console.log(reverse);