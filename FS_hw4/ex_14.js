function multDigits(number) {
    let product = 1;

    for (let i of String(number)) {
        product *= Number(i);
    }

    return product;
};

let number = 1234;
console.log(multDigits(number));