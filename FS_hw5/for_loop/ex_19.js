let n = +prompt("enter the number");

for (let num = 2; num <= n; num++) {
    let Prime = true;

    for (let i = 2; i * i <= num; i++) {
        if (num % i === 0) {
            Prime = false;
            break;
        }
    }
    if (Prime) {
        console.log(num);
    }
}