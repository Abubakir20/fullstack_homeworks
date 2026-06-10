const array = [10, null, 3, null, 25, 80, -4, null, -25, 21];

for (i of array) {
    if (i == null) {
        continue;
    } else {
        console.log(i);
    }
}