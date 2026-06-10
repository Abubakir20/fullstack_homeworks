let arr = [8, 10, 12, 13, 20];

let i = 0;

while (i < arr.length) {
    let num = arr[i];
    let prime = true;

    if (num < 2) {
        prime = false;
    } else {
        let j = 2;

        while (j * j <= num) {
            if (num % j === 0) {
                prime = false;
                break;
            }
            j++;
        }
    }

    if (prime) {
        console.log(num);
        break;
    }

    i++;
}