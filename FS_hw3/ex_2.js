const sumOFnum = (number) => {
    count = 0;
    while (number) {
        let last_d = number % 10;
        count += last_d;
        number = Math.floor(number / 10);
    };
    return count;
};

let num = +prompt("enter the number: ");
console.log("raqamlar yig'indisi:", sumOFnum(num));