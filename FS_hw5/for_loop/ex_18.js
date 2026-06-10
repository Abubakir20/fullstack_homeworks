let n = +prompt("enter the number: ");
let factorial = 1;

for (let i = 2; i <= n; i++) {
    factorial *= i;
}

console.log(factorial);