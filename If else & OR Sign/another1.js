// function checkLogin(email, phoneNumber) {
//     if (email || phoneNumber) {
//         return "Login Successful";
//     } else {
//         return "Please provide info";
//     }
// }
// let userEmail = prompt("Enter Your Email");
// let userPhone = prompt("Enter Your Phone");

// let message = checkLogin(userEmail, userPhone);

// document.getElementById("status").innerText = message;

function checkLogin(email, phone) {
    if(email || phone){
        return "Login Successful";
    }
    else{
        return "Plaese Provide Details";
    }
}
let userEmail = prompt("Enter Your Email");
let userPhone = prompt("Enter Your Phone");
let message = checkLogin(userEmail, userPhone);
document.getElementById("status").innerText = message;