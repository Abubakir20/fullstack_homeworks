const CountW = (text) => {
    
    let w = "aouieAOUIE"
    let count = 0;
    
    for (let i of text) {
        if (w.includes(i)) {
            count += 1;
        }
    }
    return count;
};


let text = prompt("enter the text: ");
console.log("Matnda", CountW(text), "ta unli harf bor!");