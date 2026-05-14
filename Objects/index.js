// // 1.  Key-value Structure
// let obj = {
//     id      :   101,
//     name    :   "Rahul",
//     city    :   "Mardan",
//     Job_Rol :   "Developer"
// }
 // // 2. Dot Vs Bracket Notation
 // // .obj se apko andar jane ki ijazat mil jayegi
// // obj.name obj.id obj.city obj.Job_Rol
// // obj.['Name'] or aik tareqa ye b hai



// 3. Nesting anad deep access

// const user = {
//     id: 101,
//     name: "rahul",
//     address: {
//         city: "Mardan",
//         pin: 23200,
//         location: {
//             lat: 23.2, 
//             lng: 72.2,
//         },
//     },

// };
// // obj creation ko nesting kehte hain or
// // user.address.location.lnga isko deep access kehte hain


// // .4 Object Destructuring

// let {lat, lng} = user.address.location;
// lat
// lng
// ab apko lambi line nai leni pare gi



// // 5. 


// let obj = {
//     id: 101,
//     name: "rahul",
//     city: "Mardan",
//     email: "Rahul@gmail.com"
// };
// for(let key in obj){
    
//     console.log(`${key} : ${obj[key]}`);
// }

// // aik way ye hai 
// let obj1 = Object.assign({age : 29}, obj); 

// // ye dosra way hai 
// let obj1 = {...obj};


// // Q1. Create an Object for Employee.

// let obj3 = {
//     id: 101,
//     name: "Rahul",
//     age: 29,
//     city: "Mardan",
//     present: true
// }

const user = {
    FirstName: "Rahul Pasho"
}
user["FirstName"];






