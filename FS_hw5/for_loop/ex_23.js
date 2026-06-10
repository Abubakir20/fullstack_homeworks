let n = +prompt("enter the number: ");
let result = 1;

while (n) {
    result *= n % 10;
    n = Math.floor(n / 10);
}

console.log(result);