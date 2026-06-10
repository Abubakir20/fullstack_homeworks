const user = { 
    eshmat: 78,
    toshmat: 95,
    teshavoy: 88 
};

let max = "";
let score = 0;

for (let key in user) {
    if (user[key] > score) {
        score = user[key];
        max = key;
    };
};

console.log(max);