// let login = true;
// let token = false;
// let access = login && token ? "Aloow" : "Deny"
// console.log(access);

// function checkAccess() {
//     // Confirm method user se true (OK) ya false (Cancel) leta hai
//     let login = confirm("Kya aap logged in hain? (OK = True, Cancel = False)");
//     let token = confirm("Kya aapke paas token hai? (OK = True, Cancel = False)");
    
//     // Logical check
//     let access = (login && token) ? "Allow" : "Deny";
    
//     // HTML element ko update karna
//     document.getElementById("status").innerHTML = access;
// }
function checkAccess() {
    let Login = confirm("Are you sure You Want to login?")
    let Token = confirm("Are you Have a Token for Login?")
    let access = (login && Token) ? "Allow" : "Deny";
    document.getElementById("status").innerHTML = access;
}

// let login = prompt(Symbol)