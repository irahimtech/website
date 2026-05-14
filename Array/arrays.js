// let arr = [21, 22, 38, 4, 5]
// arr.push(6)
// console.log(arr);
// let newarr = arr.slice(0, 4)
// arr.reverse(); 
// let sr = arr.sort(function (a, b) {
//     return a - b;
// });

// agar a - b likha assending order hoga
// or agar b - a likha to desanding order hoga


//for each har aik k liye new function ko chalata hai.
// jitni values hogi utni bar function chale ga

// arr.forEach(function (val) {
//     console.log(val);
    
// })

//ab misal k tor per subko relief dana hai to sabko 5 numbers exrta dedo.

// arr.forEach(function (val) {
//     console.log(val + 5);
    
// })
// let newarr = arr.map(function (val) {
//     return 12;
// })
// console.log(newarr);

// let newarr = arr.map(function (val) {
//     if(val > 10) return val;
    
// })
// console.log(newarr);



// ab filter ki kahani shori hoti hai yaha se.

// let arr1 = [1, 2, 3, 4, 5, 6, 7, 8]
// let newarr1 = arr1.filter(function (val) {
//     if(val > 4) return true;
    
// })

// ab chalte hain reduce ki taraf...
// let arr = [1, 2, 3, 4, 5, 6]
// let ans = arr.reduce(function (acum, val) {
//     return acum + val;
// },0);

// // yea tha .fine() method
// let arr2 = [
//     {id: 1, key: 1},
//     {id: 2, key: 2},
//     {id: 3, key: 1},
//     {id: 4, key: 4}
// ];
// let va = arr2.find(function (val) {
//     return val.key === 1;
// })



// // ab some ki taraf bharte hain

// let arr = [35, 39, 45, 75, 85, 92, 98]
// let any = arr.some(function (val) {
//     return val > 85;
// })

// ab every ki taraf bharte hain
// yea sare bando ko pass kareaga otherwise error aye ga.

// let arr = [35, 39, 45, 75, 85, 92, 98]
// let eve = arr.every(function (val) {
//     return val > 33;
// })



// destructuring
// let arr = [1, 2, 3, 4, 5, 6]
// let [a, b, , d] = arr;


// ... arrays ma isy spread operator kehte hain.
// ... functions ma isko rest operator kehte hain.

// let arr = [1, 2, 3, 4, 5, 6]
// let arr2 = [...arr];

// copy karne ka ye tareeqa bhi hai but ye copy nai howa 
// let arr1 = arr;

// lets print the second fruit
// let friuts = ["apple", "banana", "Mango"];
// friuts[1]
// console.log(friuts[1]);

// ad mango at the end of this array and pinapple of the begining of this array.
// let  frt = ["Apple", "Banana", "Cherry"];
// // frt.unshift("Pineapple");
// // frt.push("Mango");
// // frt.pop();
// // frt.push("Kiwi");


// let colors = ["Red", "Yellow"]
// colors.splice(1, 0, "Green", "Blue")






