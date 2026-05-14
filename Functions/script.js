// function Drink(){
//     console.log("Rahul Drinking A Pepsi");
// }
// Drink();

// function Drink(val){
//     console.log(`${val} Drinking A Pepsi`);
// }
// Drink("Rahul");
// Drink("Zahid");
// Drink("Yasir");
// Drink("Harsh");

// function sumi(val1, val2){
//     console.log(val1 + val2);
// }
// sumi(11, 22);
// sumi(111, 222);
// sumi(311, 322);
// sumi(511, 522);
// Default Parameters
// function add(val1 = 11, val2 = 24){
//     console.log(val1 + val2);
    
// }
// add(35, 15);


// jab arguments bohot sare hon to utne he parameters banane parenge
//us sy bachny k liye hum rest ka use karte hain. ... iko rest bolte hain. or isko spread b bolte hain
//agar ... funtion k paramete space ma lage to wo rest operater hai
//agar wo arrays and objects ma lage to wo spread operator hai...
// function abc(...val){
// console.log(val);

// }
// abc(1, 2, 3, 4, 5, 6, 7, 8, 9)


// isko first class funtions bolte hain
// function abc(val){
//     val();
// }
// abc(function(){
//     console.log('Hey');
    
// })