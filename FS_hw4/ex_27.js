const phone = {
    batareya: 5,
    NeedsCharging() {
        return this.battery < 20;
    }
};

console.log(phone.NeedsCharging());