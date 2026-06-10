let text = "limon olma olcha Karim ananas";
let count = 0;

for (i of text) {
    if (i == " ") {
        count += 1;
    }
}
console.log("matndagi bo'shliqlar soni:", count);