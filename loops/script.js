
// for (let i = 1; i < 101; i++) {
//     console.log("Hello Rahul", i);   
// }


// let i = 1;
// while (i < 101) {
//     console.log("hello GulGulo", i);
//     i++;    
// }



// let i = 12;
// do {console.log(i);
//     i++
// } while (i < 2);

// for (let i = 1; i < 101; i++) {
//     console.log(i);

//     if(i===21){
//         break;
//     }

// }

// for (let i = 0; i < 100; i++) {
//     if(i === 32){
//         continue;
//     }
//     console.log(i);


// }
// for (let i = 0; i < 11; i++) {
// console.log(i);

// }


// ye nai chala maine apni taraf se likha hai
// for (let i = 10; i >= 1; i--) {

//     console.log(i);

// }


// let i = 10;
// while (i >= 1) {
//     console.log(i);
//     i--
// }

// for (let i = 1; i < 20; i++) {
//     if(i%2 === 0){
//         console.log(i);   
//     }  
// }

// for(let i = 1; i < 21; i++){
//     if(i%2 === 0){
//         console.log(i);
        
//     }
// }
// for(let i = 1; i <= 100; i++){
//     if(i % 2 === 0){
//         console.log(i);
        
//     }
// }
// let i = 1
// while (i < 20) {
//     if(i % 2 === 1){
//         console.log(i);
        
//     }
//     i++
// }

// for(let i = 1; i <= 10; i++){
//     console.log("5 x ", i , " = " , 5*i );
    
// }
// for(let i = 1; i <= 10; i++){
//     // console.log("5 x ", i , " = " , 5*i );
//     console.log(`5 x ${i} = ${5*i}`);
    
// }






// for(let i = 1; i <= 10; i++){
    //     console.log(`9 x ${i} = ${9*i}`);
    
    // }

    // for(let i =1; i <= 10; i++){
    //     console.log(`5 x ${i} = ${5 * i}`);
        
    // }


// for(let i = 1; i <=30; i++){
//     if(i % 3 === 0)
//     {
//         console.log("odd number is ", i);
        
//     }
// }

// for(let i = 1; i <= 50; i++){
//     if(i % 2 === 0){
//         console.log('Even Number is: ', i);
        
//     }
// }

// let val = prompt("Enter The Number For Checking Even Or Odd");
// for(let i = 1; i <= val; i++){
//     if(i % 2 === 0){
//         console.log(`Your Number ${i} is even`);
//     }
//     else{
//         console.log(`Your Number ${i} is odd`);
        
//     }
// }


// let val = prompt("Enter The Number For Checking The Even & Odd");
// for(let i = 1; i <= val; i++){
//     if(i % 2 === 0){
//         console.log(`the Even Number is : ${i}`);
//     }
//     else{
//         console.log(`The Odd Number is ${i}`);
        
//     }
// }

// for(let i = 1; i <= 50; i++){
//     if(i % 3 === 0 && i % 5 === 0){
//         console.log(i);
        
//     }
// }

// for (let i = 1; i < 101; i++){
//     console.log(i);
//     if (i % 7 === 0){
//         break;
//     }

// }


// for(let i = 1; i <= 24; i++){
//     if(i % 3 === 0) continue;
//     console.log(i);
    
// }
let count = 0;
for(let i = 1; i <= 100; i++){
    if(i % 2 === 1){
        count ++;
        console.log(i);
    }
    if(count === 15) break;
}