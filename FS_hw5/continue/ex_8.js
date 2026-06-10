const array = [34, -3, 6, "salom", 45, 19, 4, 12, 78, -23];

for (i of array) {
    if (i >= 20){
        continue;
    } else {
        console.log(i);
    }
}