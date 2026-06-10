const Even = (n) => {
    while (n) {
        let d = n % 10;
        if (d % 2 !== 0){
          console.log("Hamasi juft emas");
          return;
        } 
        n = Math.floor(n / 10);
    }
    console.log("Hammasi juft");
};

Even(2444);