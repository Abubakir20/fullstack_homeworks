const a = { x: 1, y: 2 };
const b = { a: 1 };

console.log(Object.keys(a).length > Object.keys(b).length ? 'a' : 'b');