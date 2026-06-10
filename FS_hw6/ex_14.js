const array = [13, 26, 94, 63, 75];

console.log(array.some(item => {
    if(item < 2) return false;
    
    for (let i = 2; i <= Math.sqrt(item); i++) {
        if (item % i === 0 ){
            return false;
        }
    }
    return true;
}));