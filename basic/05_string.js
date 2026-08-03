const name ="Sarfraz";
const reopCount =50;

// console.log(name + reopCount  + "value")

console.log(`hello my name is ${name}  and my repo count is ${reopCount}`);

const gameName = new String('sarfraz')
console.log(gameName[0]);
console.log(gameName.__proto__);

console.log(gameName.length);
console.log(gameName.toUpperCase);

console.log(gameName.charAt(2));
 console.log(gameName.indexOf('f'));


 const newStering = gameName.substring(0,4);

 console.log(newStering);

 const anotherString = gameName.slice(-8, 4);


 const newStringOne = "  ahmad  ";

 console.log(newStringOne);

 console.log(newStringOne.trim());

 const url = "https://sarfraz.com/sarfraz%25ahmad";

  console.log(url.replace('%25', "-"));

  console.log(url.includes('banti'));

  console.log(gameName.split('-'))