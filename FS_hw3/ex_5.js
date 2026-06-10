const GetMax = (obj) => {
    return Math.max(obj.a, obj.b, obj.c, obj.d, obj.e);
};

let obj = {
    a: 85,
    b: 73,
    c: 87,
    d: 34,
    e: 99
};

console.log( "The max:", GetMax(obj));