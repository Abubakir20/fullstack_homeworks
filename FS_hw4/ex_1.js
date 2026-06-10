function CorrectTheNumber(number) {
    console.log(number.slice(0, 4) + " (" + number.slice(4, 6) + ") " + number.slice(6, 9) + "-" + number.slice(9, 11) + "-" + number.slice(11));
};

let number = "+998901234567";
CorrectTheNumber(number);