// switch(2){
//     case 1:
//         console.log('Hello 1');
//         break;
//     case 2:
//         console.log('Hello 2');
//         break;
//     case 3:
//         console.log('Hello 3');
//         break;
//     default:
// }
// function getPercentage(val) {
//     if(val < 33) return "F";
//     else if(val < 50) return "E";
//     else if(val < 60) return "D";
//     else if(val < 70) return "C";
//     else if(val < 80) return "B";
//     else if(val < 90) return "A";
//     else return "A+";

// }
// console.log(getPercentage());

// function Grade(score) {
//     if(score >=90 && score <=100){
//         return "A";
//     }
//     else if(score >=80 && score <=90){
//         return "B";
//     }
//     else if(score >=70 && score <=80){
//         return "C";
//     }
//     else if(score >=60 && score <=70){
//         return "D";
//     }
//     else if(score >=50 && score <=60){
//         return "E";
//     }
//     else if(score >=40 && score <=50){
//         return "F";
//     }
//     else if(score >=30 && score <=40){
//         return "G";
//     }
//     else if(score >=20 && score <=30){
//         return "H";
//     }
//     else{
//         return "Invalid Marks X"
//     }
// }
// console.log(Grade(55));

//Early Return Pattern
function Grade(score) {
    if(score >=90 && score <=100) return "A";
    if (score >=80 && score <=90) return "B";
    if (score >=70 && score <=80) return "C";
    if (score >=60 && score <=70) return "D";
    if (score >=50 && score <=60) return "E";
    if (score >=40 && score <=50) return "F";
    if (score >=30 && score <=40) return "G";
    if (score >=20 && score <=30) return "H";
    return "Invalid Marks X"
}
console.log(Grade(55));


