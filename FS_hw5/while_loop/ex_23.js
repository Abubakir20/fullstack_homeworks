let n = 28;
let i = 1;
let sum = 0;

while (i < n) {
    if (n % i === 0) {
        sum += i;
    }
    i++;
}

console.log(sum === n);