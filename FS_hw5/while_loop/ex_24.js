let n = 10;

let a = 0;
let b = 1;
let count = 0;

while (count < n) {
    console.log(a);

    let c = a + b;
    a = b;
    b = c;

    count++;
}