let n =  15//+prompt("enter the number: ");
let count = 0;

for (let i = 1; i <= n; i++) {
    if (n % i == 0) {
        count += 1;
    }
}

console.log(n, "ni", count, "ta bo'luvchisi bor!")