const array = [undefined, null, 3, null, 25, 80, -4, undefined, -25, 21];

for (i of array) {
    if (i == undefined) {
        continue;
    } else {
        console.log(i);
    }
}