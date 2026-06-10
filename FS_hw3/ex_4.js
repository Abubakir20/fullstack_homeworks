const GetTotal = (num) => {
    let num1 = 0;
    while (num) {
        let last_d = num % 10;
        num1 = (num1 * 10) + last_d;
        num = Math.floor(num / 10);
    };
    return num1
};


let num = +prompt("enter the number: "); 

console.log( "Natija:", GetTotal(num));