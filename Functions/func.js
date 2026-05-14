// This is higer Order Funtions abc is HOF

// function abc(val) {
    
// }
// abc(function () {
    
// })

// function abcd() {
//     return(function(){
//         console.log("Hey");
        
//     })
// }
// abcd()();

// Pure impure function
// aisa jo bahar ki value ko na badle wo hai pure function
// is func se bahar ki koi value nai badal rahi
    // let a = 12;
    // function abc() {
    //     console.log('hey');
        
    // }


//aisa funtion jo bahar ki value ko badle wo hai impure function 
// is func ma bahar ki value badal rahi hai.
// let b = 12;
// function ab() {
//     b++;
// }


// closures and lexical scoping 
// ek func jo return kare ek aur func or return hone wala func hamesha use kare parant func ki koi value.

//     function abb() {
//         let a = 12;
//         return(function(){
//             console.log(a);
            
//         })
//     }
// // abb()();
// lexical scoping
// function k andar function, or us function k bhi andar funtion, isko lexical scoping bolte hain
// function abc() {
//     let a = 12;
//     function cde() {
//         let b = 13;
//         function fgh() {
//             let c = 14;
//         }
//     }
// }

//IIFE (immnediately Invoke Funtions Expression)
// isko naam mat do or akhir ma 2 brackets se cover do isko
// (function(){

// })();

//Hoisting differences between declaration and expression
// hoisting basically banne se pehle use karne wale funtions ko bolte ye baqi languages ma allow nai sirf js ma use kar sakte hain ap
//lekin agar apne variable k andar function ko liye to phir start ma run nai hoga bad ma run karna parega. 
// variable ma function ko rakne ko function expression bolte hain.

// Example 
// abcd();
// function abcd() {
//     console.log('hey');\    
// }

// // is tarha ap nai kar sakte
// funtion expresion ma ap hoiting nai kar pate ho
// abcdf();
// let abcdf= function(){
//     console.log('hey 1');
    
// }

// function sayHi(name = "Guest") {
//     console.log("Hi ", name);
    
// }
// sayHi("Rahul");

// function getScore(...scr) {
//     let total = 0;
//     scr.forEach(function (val) {
//         total = total + val;
//     })
//     return total;
// }
// console.log( getScore(10, 12, 13, 14));
// function chkage(age) {
//     if(age < 18){
//         console.log('Not Alowed');
//     }
//     else{
//         console.log("Allowed")
//     }
// }
// chkage(16)
function checkage(age) {
    if (age < 18) return "To Young";
    return "Allowed"
}
console.log(checkage(3));
 