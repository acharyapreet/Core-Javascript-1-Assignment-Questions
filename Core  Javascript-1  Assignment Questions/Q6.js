const paymentMethod = "paypal";

switch (paymentMethod){
    case "credit":
        console.log("processing fee is 2%");
        break;
    case "debit":
        console.log("processing fee is 1.5%");
        break;
    case "paypal":
        console.log("processing fee is 3%");
        break;
    default:
        console.log("invalid payment method");
}