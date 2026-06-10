function CheckThePassword (password) {
    let length = false;
    let letter = false;
    let digit = false;
    
    length = (password.length >= 8) ? true : false;
    
    for (i of password) {
        if ('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.includes(i)) {
            letter = true;
        };
        if ("0123456789".includes(i)) {
            digit = true;
        };
    };
    
    if (length) {
        if (letter) {
            if (digit) {
                return "strong password!";
            } else {
            return "there must be one digit at least!";
            };
        } else {
            return "there must be one capitalized letter at least;";
        };
    } else {
        return "there must be 8 symbols at least!";
    };
};

let password = "Abubakir2010";
console.log(CheckThePassword(password));