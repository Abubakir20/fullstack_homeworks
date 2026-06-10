function Login(email) {
    return email.split("@")[0];
}
;
email = prompt("ener the email")
console.log(Login(email))