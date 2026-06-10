function FindMaxWord(text) {
    let maxW = "";
    const arr = text.split(" ");
    
    for (i of arr) {
        maxW = (i.length > maxW.length) ? i : maxW;
    };
    return maxW;
};

let text = "Salom limon Abubakir olcha uyqu FullStack";
console.log("the longest word in the text:", FindMaxWord(text));