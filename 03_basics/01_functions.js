function saymyname(){
console.log("h");
console.log("i");
console.log("t");
console.log("e");
console.log("s");
console.log("h");

}

//saymyname()

//add two numbers

function addtwonumber(number1,number2){
    console.log(number1+number2);
    
}

addtwonumber(3,4)


function loginuusermessage(username){

    return `${username}just logged in`
}
console.log(loginuusermessage("hitesh"));


//cart

function calculatecartprice(val1,val2,...num1){
    return num1
}
// console.log(calculatecartprice(200,400,500,20000));


const user ={
    username:"hitesh",
    price:199
}

function handleObject(anyobject){
    console.log(`username is ${anyobject.username}and price is ${anyobject.price}`);
    

}
handleObject(user)


//for array

const mynewarray=[200,300,400,100]

function returnsecondvalue(getarray){
    return getarray[1]
}
console.log(returnsecondvalue(mynewarray));

