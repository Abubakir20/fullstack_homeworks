function IsPalindrom(text) {
    return text === text.split("").reverse().join("");
};

let text = "salom molas";
console.log(IsPalindrom(text))