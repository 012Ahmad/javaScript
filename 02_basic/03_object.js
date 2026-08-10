// singleton
//object.create

// object literals
const mySym = Symbol("key1")
const JsUser ={
    name:" Sarfraz",
    "full name": "Sarfraz Ahamd",
      [mySym]: "mykey1",
    age:15,
    location:"Ghazipur",
    email:"sarfraz.com",
    isLog:false,
    lastLog:["Monday","Saturday"]


}
//console.log(JsUser.email)
 //console.log(JsUser["email"])
// console.log(JsUser["full name"])
 //console.log(JsUser[mySym])

 JsUser.email = "banti.com"
 //Object.freeze(JsUser)
 JsUser.email = "Sarfraz@microsoft.com"
// console.log(JsUser);

JsUser.greeting= function(){
    console.log("Hello JS")
}

JsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());