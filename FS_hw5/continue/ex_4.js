const array = [0, 2, 3, -12, 0, 89, -4, -2, 0, 21];

for (i of array) {
    if (i < 0) {
        continue;
    } else {
        console.log(i);
    }
}
