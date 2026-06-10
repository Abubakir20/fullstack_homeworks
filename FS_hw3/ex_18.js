for (let i = 1; i <= 100; i++) {
    let n = i, sum = 0;

    while (n) {
        sum += n % 10;
        n = Math.floor(n / 10);
    };

    if (sum === 10) console.log(i);
};