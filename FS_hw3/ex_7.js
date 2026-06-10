function countP(n) {
    let count = 0;

    for (let i = 2; i <= n; i++) {
        let isP = true;

        for (let j = 2; j <= Math.sqrt(i); j++) {
            if (i % j === 0) {
                isP = false;
                break;
            }
        }

        if (isP) {
            count++;
        }
    };
    
    return count;
};

let num = +prompt("enter the number: ")

console.log(countP(num));