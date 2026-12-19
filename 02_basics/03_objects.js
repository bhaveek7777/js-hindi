// singleton
//object.create

//object literals

//create symbol
const mysym=Symbol("key1")



//object create
const Jsuser ={
    name:"hitesh",
    "full_name":"hitesh choudhary",
    [mysym]:"mykey1",
    age: 18,
    location:"jaipur",
    email:"hitesh@gmail",
    isloggedin:false,
    lastlogindays:["monday","saturday"]
}

// console.log(Jsuser.email);
// console.log(Jsuser["email"])
// console.log(Jsuser["full_name"])
// console.log(Jsuser[mysym]);

Jsuser.email="hiteshbhaveek.com"

//Object.freeze(Jsuser)
//if we freeze the the changes after this is not replicated

Jsuser.email="haveek.com"
// console.log(Jsuser);



Jsuser.greeting=function(){
    console.log("hello js user");
    
}

Jsuser.greeting2=function(){
    console.log(`hello js user,${this.name}"`);
    
}

console.log(Jsuser.greeting());
console.log(Jsuser.greeting2());