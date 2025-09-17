
// iteration

let src={
    a:10,
    b:20,
    c:30
};

let dest ={}
for(let key in src){
    dest[key] = src[key];
}
console.log(dest);

src.a++;
console.log(dest);

// assign
let src2={
    a:10,
    b:20,
    c:30
};

let src3 ={value:25};
let dest2 = Object.assign({},src3,src2);
console.log(dest2);
src2.a++;
console.log(dest2);

// spread

let src4 ={
    a:10,
    b:20,
    c:30
};

let dest3 = {...src};

console.log(dest3);
src.a++;
console.log(dest3);