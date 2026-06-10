const checkNum = (num) => {
    let kaskad = num
    let count = 0;
    
    while (kaskad) {
        let last_d = kaskad % 10;
        count += last_d ** 3;
        kaskad = Math.floor(kaskad / 10);
    };
    if (num == count) {
        console.log("Armstrong son!");
    } else {
        console.log("Armstrong son emas!");
    };
};



let num = +prompt("enter the number: ");

checkNum(num);