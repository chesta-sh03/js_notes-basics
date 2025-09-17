
// console.log('jai baba ki');

// FUNCTION DECLARATION
// function run (){
//     console.log("hoisting is the process of moving function declaration to top of file");
// }

// run();

//NAMED function assignment

//  let stand = function walk(){
//     console.log('named function assignment');
// }

// ANONYMOUS function Assignment
// let stand2 = function (){
//     console.log('anonymous function assignment');
// }
// stand();

// let jump = stand;
// jump();

// stand2();

// function sum(a,b){
//     return a+b;
// }
// console.log(sum(1,6));
// console.log(sum(1));
// console.log(sum());
// console.log(sum(1,5,9,4,3));

// ARGUMENTS
// function sum(a,b){
//     console.log(arguments);
//     return a+b;
// }
// let ans = sum(1,5,9,4,3);

// function sum(){
//     let total = 0;
//     for(let value of arguments)
//         total = total + value;
//     return total;
// }
// // let ans = sum(1,5,4,3);
// // let ans = sum(1,5,9);
// // let ans = sum(1,5,9,4,3);
// // let ans = sum(1);
// let ans = sum();
// console.log(ans);

// REST OPERATOR/rest parameters
// function sum(...args){
//     console.log(args);
// }
// sum(1,2,3,4,5,6);

// function sum(num,...args){
//     console.log(args);
// }
// sum(1,2,3,4,5,6);

// function sum(num,value,...args){
//     console.log(args);
// }
// sum(1,2,3,4,5,6);

// DEFAULT PARAMETERS
function interest(p,r=6,y=10){
    return p*r*y/100;
}
// console.log(interest(1000,10,5));
// console.log(interest(1000,undefined,5));
