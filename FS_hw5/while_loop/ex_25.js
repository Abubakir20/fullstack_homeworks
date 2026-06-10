let n = 234;
let product = 1;

while (n > 0) {
    total *= n % 10;
    n = Math.floor(n / 10);
}

console.log(total);