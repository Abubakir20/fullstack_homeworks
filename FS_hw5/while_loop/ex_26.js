let n = 30;
let num = 2;

while (num <= n) {
    let i = 2;
    let isPrime = true;

    while (i * i <= num) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
        i++;
    }

    if (isPrime) {
        console.log(num);
    }

    num++;
}