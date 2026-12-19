// Primitive datatypes

// 7 categories: String,Number,Boolean,null,undefined,Symbol ,BigInt

const score = 100
const scorevalue = 100.3
let userEmail;

const id= Symbol('123')
const anotherid=Symbol('123')

console.log(id === anotherid);

const bignumber = 2562873785353n


// Reference (Non Primitive)

// Array,Objects,Functions

const heroes = ["shakitiman","naagraj","doga"];

let myobj=
{
    name:"hitesh",
    age: 22,

}

const myfunction=function(){

    console.log("hello world");
    
}

console.log(typeof myfunction);


//+++++++++++++++++++++++++++++++++++++++++++++++++++

// Stack(primitive) , Heap(non-primitive)

let myyoutubename="hiteshchoudhary"

let anothername=myyoutubename
anothername="chaiaurcode"

console.log(myyoutubename);
console.log(anothername);

let userone ={
    email:"user@hj",
    upi:"user@ybl"
}

let usertwo =userone
usertwo.email="hitesh@google"

console.log(userone.email);
console.log(usertwo.email); 


