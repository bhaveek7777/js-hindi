//const tinderuser= new Object()
//above is singleton object

const tinderuser={}  // this is non singleton object

//console.log(tinderuser);

tinderuser.id="123abc"
tinderuser.name="saumay"
tinderuser.isLoggedIn=false

// console.log(tinderuser);

const regulatuser={
    email:"h@gmail",
    fullname:{
        userfullname:{
            firstname:"hitesh",
            lastname:"choudhary"
        }
    }
}
//console.log(regulatuser.fullname.userfullname.firstname);


const obj1 = {1:"a",2:"b"}
const obj2 = {3:"a",4: "b"}

const obj3 = {...obj1,...obj2}
// console.log(obj3);

//if the data come from database

const  users =[
    {
        id:1,
        email:"h@gmail"
    },
     {
        id:1,
        email:"h@gmail"
    },
     {
        id:1,
        email:"h@gmail"
    } ,
]

//console.log(users[1].email);


console.log(tinderuser);

console.log(Object.keys(tinderuser));
console.log(Object.values(tinderuser));
console.log(Object.entries(tinderuser));

console.log(tinderuser.hasOwnProperty('isLoggedIn'));


const course = {
    coursename:"js is hindi",
    price:"999",
    courseInstructor:"hitesh"
}

//course.courseInstructor


// below thsi is destructing the object

const {courseInstructor: instructor} = course

//console.log(instructor);

//this is destructing the object

//json api

//{
// "name":"hitesh",
// "coursename":"js in hindi",
//"price":"free"
//}


[
    {},
    {},
    {}
]


