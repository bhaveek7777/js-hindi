const name ="bhaveek"
const repocount =50

//console.log(name + repocount+"value");

console.log(`Hello my name is ${name} and mY repo count is ${repocount}`);


const gamename = new String('hitesh-hc')

// string is object yaha pe 

console.log(gamename[0]);
console.log(gamename.__proto__);




// console.log(gamename.length);
// console.log(gamename.toUpperCase());
console.log(gamename.charAt(2));
console.log(gamename.indexOf('t'));

const newstring = gamename.substring(0,4)
console.log(newstring);

const anothersting = gamename.slice(-8,4)
console.log(anothersting);


const newstring1 = "   hitesh   "
console.log(newstring1);
console.log(newstring1.trim());


const url = "https://hitesh.com/hitesh%20choudhary"
console.log(url.replace('%20','-'))

console.log(url.includes('sundar'));

console.log(gamename.split('-'));




