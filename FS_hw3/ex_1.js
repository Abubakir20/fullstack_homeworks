function findingDivisors(num){
    for (i = 1; i <= num; i++ ) {
        if (num % i == 0) {
            console.log(i);
        };
    };
}


let num = +prompt("enter the number: ");
findingDivisors(num)