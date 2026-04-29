//STRINGS METHODS

//To uppercase
let username = "noorfatima"
console.log(username.toUpperCase());

//To lowercase
let cname = "PAKISTAN"
console.log(cname.toLowerCase())

//Trim(remove extra spaces from start and end of a string)
let frname = "    banana    ";
console.log(frname.trim());

//Slice(extracts part of a string using index positions)
let text = "Javascript"
console.log(text.slice(0,4))
console.log(text.slice(0,-2))

//Substring(extracts part of a string like slice but does not accept negative indexes)
let text1 = "Javascript"
console.log(text1.substring(0,4))
console.log(text1.substring(4,10))

//Replace(replaces the part of a string with another value)
let text2 = "i like coffee"
console.log(text2.replace("coffee","tea"))

//Includes(checks if a string contains a specific word)
let text3 = "Helloworld"
console.log(text3.includes("Hello"))
console.log(text3.includes("noor"))

//Indexof(returns the position(index) of a word in a string)
let text4 = "happy me"
console.log(text4.indexOf("me"))

//Split(splits a string into an array)
let fruits = "apple,mango,banana"
let fruit = "apple"
console.log(fruits.split(","))
console.log(fruit.split(""))

//Concat(joins two or more strings together)
let first = "Hello"
let second = " Miss"
console.log(first.concat("",second))

let myname = "Noor"
let fname = " Arif"
console.log(myname.concat("" , fname))