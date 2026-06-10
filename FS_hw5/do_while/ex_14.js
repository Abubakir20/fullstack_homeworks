let n = +prompt("enter the number: ");
let i = 2;
let prime = true;

if (n < 2) {
    prime = false;
} else {
    do {
        if (n % i === 0) {
            prime = false;
            break;
        }
        i++;
    } while (i * i <= n);
}

console.log(prime);