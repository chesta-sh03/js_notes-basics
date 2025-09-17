console.log('Hii Everyone');

//  create var using "let"

let a = 5;
console.log(a);

let b="s";
console.log(b);

let c=true;
console.log(c);

// var

// const
const number=19;

let lastName = 'jai';
console.log(lastName);

lastName=false;
console.log(lastName);

let age=17;
let status = (age >= 18)? 'Yes Vote':'No Vote';

console.log(status);

// object
let person={
    firstName :'baba',age:8000000};

    person.age;

    person['firstName'];

    // else if

let marks = 89;
if(marks >=90){
    console.log("A Grade");
}
else if( marks >=80){
    console.log("B Grade");
}
else if(marks >=70){
    console.log('C Grade');
}
else if (marks>=60){
    console.log('D Grade');
}
else{
    console.log("Fail");
}

// switch case

let num=2;

switch(num){
    case 1: console.log('A');
    break;
    case 2: console.log('B');
    break;
    case 3: console.log('C');
    break;
    default: console.log('D');
}

// loops

// for loop
for(let i=0; i<=5; i=i+1){
    console.log(i);
    console.log('jai baba ki');
    console.log("shiv" + i);
}

// while loop
let x=0;
while(x<10)
{
    console.log(x);
    x++;
}

//  do-while loop
// execute atleast once

let y=0;
do{
    console.log(y);
    y++;
}while(y<=50);

// for-in loop

let rectangle = {
    length:2,
    breadth:6
};

for(let key in rectangle){
    // keys are reflected through key variable
    // values are reflected through rectangle[key]
    console.log(key,rectangle[key]);
}

// for-of loop
// applies on iterable
for(let key of Object.entries(rectangle)){
    console.log(key);
}

if('color' in rectangle){
    console.log('Present ');
}
else{
    console.log('Absent');
}