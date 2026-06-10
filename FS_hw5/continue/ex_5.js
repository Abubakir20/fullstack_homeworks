const array = [10, 2, 3, -12, 25, 80, -4, -2, -25, 21];

for (i of array) {
    if (i % 5 == 0) {
        continue;
    } else {
        console.log(i);
    }
}