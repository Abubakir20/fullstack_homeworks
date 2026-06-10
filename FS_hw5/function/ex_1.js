function plus (a) {
    return function result (b) {
        return a + b;
    }
}

let a = 12, b = 7;
console.log(plus(a)(b));