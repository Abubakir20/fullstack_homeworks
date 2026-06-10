const obj = {
    a: 5,
    b: 7,
    c: 5,
    d: 9,
    e: 5
};

let a = {};
let max= 0;
let res;

for (let key in obj) {
    let val = obj[key];
    a[val] = (a[val] || 0) + 1;

    if (a[val] > max) {
        max = a[val];
        res = val;
    }
}

console.log(res);