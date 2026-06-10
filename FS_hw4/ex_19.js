function SumOfDigits(number) {
    let total = 0;

    for (let i of String(number)) {
        i = Number(i);

        if (i % 2 === 0) {
            total += i;
        }
    }

    return total;
};

let num = +prompt("enter the number: ");

console.log(SumOfDigits(num))