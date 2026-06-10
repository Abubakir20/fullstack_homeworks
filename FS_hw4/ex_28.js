const user = {
    password: "12345678",

    isStrongPassword() {
        return (this.password.length >= 8) ? "strong!" : "not strong!";
    }
};

console.log(user.isStrongPassword());