const IsPerfect = (n) => {
    let sum = 0;

    for (let i = 1; i < n; i++) {
        if (n % i === 0) {
            sum += i;
        }
    }

    if (sum === n) {
        console.log("Ha"); 
    }
    else {
        console.log("Yoq")
    }
};

IsPerfect(6);