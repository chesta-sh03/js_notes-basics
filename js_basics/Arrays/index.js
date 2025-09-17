// let numbers = [1,3,4,29]; 

// console.log(numbers);

// INSERTION
// end
// numbers.push(9);
// console.log(numbers);

// beginning
// numbers.unshift(10);
// console.log(numbers);

// middle
// numbers.splice(3,0,'a','b','c');
// console.log(numbers);

// SEARCHING
// console.log(numbers);

// console.log(numbers.indexOf(4));

// // we want to check if a number exist in an array
// if(numbers.indexOf(10) != -1)
//     console.log("present");

// console.log(numbers.includes(5));

// console.log(numbers.indexOf(1,2));
// let courses = [
//     {no:1,naam:'rama'},
//     {no:2, naam:'ranjan'}
// ];

// console.log(courses);

// console.log(courses.indexOf({no:1, naam:'rama'}));

// TO FIND a Course with naam RAMA

//CALLBACK FUNCTION
// let course = courses.find(function(course){
//     return course.naam === 'rama';
// })

// console.log(course);

// CALLBACK FUNCTION USING ARROW FUNCTION
// let course = courses.find(course => 
//     course.naam === 'ranjan');

// console.log(course);

// REMOVING ELEMENT
// let numbers = [1,2,3,4,5,6,7];

// numbers.pop();
// numbers.shift();
// numbers.splice(2,1);
// console.log(numbers);

// EMPTYING ARRAY
// let numbers = [1,2,3,4,5];
// let numbers2 = numbers;

// numbers = [];
// numbers.length = 0;
// numbers.splice(0,numbers.length);

// console.log(numbers);
// console.log(numbers2);

// COMBINING AND SLICING ARRAY

// let first = [1,2,3];
// let second = [4,5,6];

// let combined = first.concat(second);
// console.log(combined);
// let sliced = combined.slice(2,3);

// let marks = [10,20,30,40,50,60,70,80];
// let sliced = marks.slice();
// // let sliced = marks.slice(2);
// // let sliced = marks.slice(2,6);
// console.log(sliced);

// SPREAD OPERATOR
// let first = [1,2,3];
// let second = [4,5,6];
// // let combined = [...first, ...second];
// let combined = [...first,'a',false, ...second,'b'];
// console.log(combined);

// // CREATING COPY
// let another = [...combined];
// console.log(another);

// ITERATING AN ARRAY
// let arr = [10,20,30,40,50];

// for (let value of arr){
//     console.log(value);
// }

// arr.forEach(number => console.log(number));

// JOINING ARRAYS
// let numbers =[10,20,30,40,50];
// const joined = numbers.join(',');
// console.log(joined);

// let message = 'This is my first message';
// let parts = message.split(' ');
// console.log(parts);

// const joined = parts.join('_');
// console.log(joined);

// SORTING ARRAYS
// let numbers=[40,30,10,60,23];
// numbers.sort();
// numbers.reverse();
// console.log(numbers);

// FILTERING ARRAYS
// let numbers = [ 1,2,-1,-4];

// let filtered = numbers.filter(function(value){
//     return value >= 0
// });
// console.log(filtered);

// MAPPING ARRAYS
// let numbers = [ 7,8,9,10];

// let items = numbers.map(function(value){
//     return 'student_no' + value;
// })
// console.log(items);

// MAPPING WITH OBJECTS
// let numbers =[1,2,-6,-9];
// let filtered = numbers.filter(value => value >= 0);
// let items = filtered.map(num => {value:num});
// console.log(items);

// REDUCING AN ARRAY
let arr = [1,2,3,4];
// let total = 0;

// for(let value of arr)
//     total = total + value;
//     console.log(total);

// USING REDUCING METHOD
    let totalSum = arr.reduce((accumulator,currentValue) => accumulator + currentValue, 0);
    console.log("PRINTING TOTAL SUM");
    console.log(totalSum);
