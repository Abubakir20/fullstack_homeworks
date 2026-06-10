function ToTen(number) {
    return Math.round(number / 10) * 10;
};

let num = +prompt("enter the number: ")
console.log(ToTen(num));