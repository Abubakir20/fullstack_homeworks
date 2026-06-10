let n = +prompt("enter the number: ");
let i = 2;
let prime = true;

while (i * i <= n) {
    if (n % i === 0) {
        prime = false;
        break;
    }
    i++;
}

console.log(prime);