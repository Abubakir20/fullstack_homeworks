function TheStrongPassword() {
    let ch =
    "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*";

    let password = "";

    for (let i = 0; i < 12; i++) {
        password += ch[Math.floor(Math.random() * ch.length)];
    }
    return password;
};

console.log(TheStrongPassword())