// console.log("let's begin");

//  creating object

// const rectangle = {
//     // properties
//     length:1,
//     breadth:2,

//     draw: function(){
//         console.log("let's draw");
//     }
// }

// FACTORY FUNCTION-> camelCase

// function createRectangle(len,brea){
//     let rectangle = {
//     length: len,
//     breadth: brea,

//     draw: function(){
//         console.log('draw');
//     }
// };
// return rectangle;
// }


// let rectangleObj = createRectangle(5,4);
// let rectangle2 = createRectangle(55,14);
// let rectangle3 = createRectangle(45,4);

//CONSTRUCTOR FUNCTION-> PascalNotation

// function Rectangle(len,brd){
//     this.length =len;
//     this.breadth = brd;
//     this.draw = function(){
//         console.log('drawing');
//     }
// }

// obj creation using constructor function
// let rectangleObject = new Rectangle(5,6);

// // adding new value
// rectangleObject.color = 'blue';
// console.log(rectangleObject);

// // deleting the value
// delete rectangleObject.color;
// console.log(rectangleObject);

// let Rectangle1 = new Function('length','breadth',
//     `this.length =length;
//     this.breadth = breadth;
//     this.draw = function(){
//         console.log('drawing');
//     }`);

//     // object creation using Rectangle1
//     let rect = new Rectangle1(2,85);

//     rect.length;
//     console.log(rect);

// PRIMITIVE
    // datatypes in js
    // let a=10;
    // let b=a;
    // a++;
    // console.log(a);
    // console.log(b);
    // o/p 11
    // 10

// primitives are copied by their values
// references are copied by their address/refrence

// REFERENCE 
    // let a = {value:10};
    // let b = a;

    // a.value++;

    // console.log(a.value);
    // console.log(b.value);

    // let a = 10;
    // function inc(a){
    //     a++;
    // }
    // inc( a);
    // console.log(a);

    // let a = {value:10};
    // function inc(a){
    //     a.value++;
    // };
    // inc(a);
    // console.log(a);