
//var c =300
let a=300
if(true){

    let a=10
    const b=20
    console.log("inner",a);
    
}
// if ke ander jo hai woh hai block scope aur bahar jo likh rhe hai woh hai global scope

console.log(a);
// console.log(b);
// console.log(c); 


//nested scopes

function one(){
    const username="hitesh"

    function two(){
        const web="youtube"
        console.log(username);
        
    }
   // console.log(web);
    
    two()
}
//one()

if(true){
    const username="hitesh"

    if(username === "hitesh"){
        const web="youtube"
        console.log(username+web);
        
    }
    //console.log(web);
    
}
//console.log(username);



//++++++++++++++++++interesting++++++++++++++++++
addone(5)
function addone(num){
    return num+1
}



const addtwo = function(num){
    return num+2
}

addtwo(5)
//addone hum upar likh sakte hai function ke but addtwo ko nhi likh sakte


