let n = 12;
let i = 1;
let count = 0;

while (i <= n) {
    if (n % i === 0) {
        count++;
    }
    i++;
}

console.log(count);