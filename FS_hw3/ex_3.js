const GetTotal = (obj) => {
    let total = 0;
    total += obj.math;
    total += obj.english;
    total += obj.physics;
    return total;
};

let obj = {
    math: 85,
    english: 73,
    physics: 87
};

console.log( "Natija:", GetTotal(obj));