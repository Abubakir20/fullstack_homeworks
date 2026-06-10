let i = 1; 
do {
    i += 1;
    if(i % 2) {
        continue;
    }
    console.log(i);
} while (i <= 20);