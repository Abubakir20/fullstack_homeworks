let n = +prompt("enter the number: ");
const array = [4, -3, 6, "salom", 4, 19, 4, 12, 78, -23];

for (i of array) {
    if (i == n){
        continue;
    } else {
        console.log(i);
    }
}