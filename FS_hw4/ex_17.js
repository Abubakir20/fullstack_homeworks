function MOSTrepetead(text) {
    let obj = {};

    for (let i of text) {
        obj[i] = (obj[i] || 0) + 1;
    }

    let maxchar = "";
    let maxcount = 0

    for (let key in obj) {
        if (obj[key] > maxcount) {
            maxcount = obj[key];
            maxchar = key;
        };
    }
    return maxchar;
};

let text = "salom mening ismim Abubakir";
console.log("the most repeated letter:", MOSTrepetead(text))