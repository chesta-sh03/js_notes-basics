
// console.log('jai baba ki');

// getter -> access properties
// setter ->change or update properties

// let person ={
//     fName :'jai',
//     lName :'mahavir'
// };
// console.log(person);

// function fullName(){
//     return`${person.fName}  ${person.lName}`;
// };
// // Read Only Function
// console.log(fullName());

// GET
// let person1 ={
//     fName :'jai',
//     lName :'mahavir',
//     get  fullName(){
//         return`${person.fName}  ${person.lName}`;
//     }
// };

// BOTH GET AND SET
let person ={
    fName :'jai',
    lName :'mahavir',
    get  fullName(){
        return`${person.fName} ${person.lName}`;
    },
    set fullName(value){
        let parts = value.split(' ');
        this.fName = parts[0];
        this.lName = parts[1];
    }
};

person.fullName = 'veer jain';
console.log(person.fullName);