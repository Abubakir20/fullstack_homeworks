const GetFib = (num) => {
    
    let a = 0, b = 1;
    
    for (let i = 0; i < num; i++) {
        
        console.log(a)
        
        let c = a + b;
        a = b;
        b = c;
    };
};

let num = +prompt("enter the number: ");

GetFib(num);