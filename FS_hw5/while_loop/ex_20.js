let n = +prompt("enter the number: ");
let result = 1;

while (n > 1) {
    result *= n;
    n--;
}

console.log(result);