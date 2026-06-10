const array = [10, -4, 8, -3, 12, 15, 0, -23, 36];

let avg = 0

for (let i of array) {
    avg += i;
};

avg = (avg / array.length).toFixed(2);

console.log(avg);