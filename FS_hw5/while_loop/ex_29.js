let n = 20;
let num = 4;

while (num <= n) {
    let i = 2;
    let isComp = false;

    while (i * i <= num) {
        if (num % i === 0) {
            isComp = true;
            break;
        }
        i++;
    }

    if (isComp) {
        console.log(num);
    }

    num++;
}