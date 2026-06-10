const triangle = (n) => {
    for(let i = 1; i <= n; i++) {
        for(let x = 1; x <= i; x++){
            console.log(x);
        };
    };
};


let n = 5 //+prompt("enter the number: ");
triangle(n)