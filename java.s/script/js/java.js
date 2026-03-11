//HTTP requests
//Web-Frontend
//1.Ma'lumotlarni UI ga o'girish
//2.Foydalanuvchiddan ma'lumot olish

// API - Application Programming Interface

// 1.GET - ma'lumot olish
// 2.POST -ma'lumot yaratish
// 3.DELETE -ma'lumotni o'chirish 
// 4.PUT -ma'lumotni to'liq o'zgartirish
// 5.PATCH - ma'lumotni qisman o'zgartirish


//  async function getData() {
//    await fetch('https://jsonplaceholder.typicode.com/todos/1')
//     .then(response => console.log(response))
//     .then(json => console.log(json))
    
// }

// getData();

//function sayHello() {
  //  console.log("Hi");
//}


//sinxrom-kutib turish +
//{JSON} Placeholder


// function createNewResource(){
//     await fetch('https://jsonplaceholder.typicode.com/posts', {
//         method: 'POST',
//         body: JSON.stringify({
//             userId: 1,
//             body:"Lorem text",
//             title:"Post title",
//         }),
//         headers:{
//             "Content-type": "application/json; charset=UTF-8",
//     }
//     then((response)=> response.json())
//     .then((json)=>console.log(json)
//     )
// }
// createNewResource(); 


// async function createNewResource() {
//     const response = await fetch('https://jsonplaceholder.typicode.com/posts',{
//         method: 'POST',
//         body: JSON.stringify({
//             userId: 1,
//             body: "Lorem text",
//             title: "Post title",
//         }), 
//         headers: {
//             "Content-type": "application/json; charset=UTF-8",
//         }
//     });

//     const json = await response.json();
//     console.log(json);
// }

// createNewResource();




// 9.02.2026y

//Dynamic type - JS, Python, Ruby
// let num = 10 // Number, Int
// let text = `string`
//Static type
//let num2 = 10;

//function sayHello(userName) {
// return `Hello, ${userName}`
// }

//sayHello(10)

//Async - sinxrom emas, kutib turish
//Synxron-sinxrom, kutib tuish

// let num = 10; //9,8,7,6,5,4,3,2,1,0

// while(num >= 0) {
//     console.log(num);

    
// }

function myFn(a, b) {
    return a * b;
}

console.log(myFn(2, 4));
console.log(myFn(4, 5));
console.log(myFn(5, 6));

//funktion expression   funksiya o‘zgaruvchiga saqlanadi.
const newFn = function(a, b) {
    return a + b;
}

console.log(newFn(10, 20));


//3. Arrow function
const arrowFn = (a, b) => a - b;

console.log(arrowFn(10, 5));

//4.HOF - Higher Order Function - parametr sifatida boshqa bir funksiyadan qaytgan qiymatni oladi 

function getRandomNumber(num) {
    return Math.round(Math.random() * num);
}
 const firstRandomNumber = getRandomNumber(100);
 const secondRandomNumber = getRandomNumber(1000);

 function addTwoNums(a, b) {
    console.log(a, b);
    return a + b;
 }
    console.log(addTwoNums(firstRandomNumber, secondRandomNumber));


    //IIFE - Immediately Invoked Function Expression - 
    (function(str) {
        console.log(str);
    })("IIFE");

// getElementByTagName 
let texts = document.getElementsByTagName('p')
console.log(texts);

//getElementById-getElementById orqali biz HTML elementni id orqali tanlab olamiz va unga o'zgartirish kiritishimiz mumkin. getElementById faqat bitta elementni qaytaradi, chunki id noyob bo'lishi kerak.
let textByID = document.getElementById('myID')
console.log(textByID);

//getElementByClassName
let textByClassName= document.getElementsByClassName('text')
console.log(textByClassName);

let body = document.querySelector("body")

//createElement


let title = document.createElement('h1');
title.innerText = "this my live";
body.append(title);

const imgUrl ='https://c8.alamy.com/comp/2AMA8JX/streaming-waterfall-with-many-plants-in-a-jungle-scenery-beautiful-nature-background-2AMA8JX.jpg'

let myImg = document.createElement("img");
myImg.setAttribute("src", imgUrl);
myImg.setAttribute("alt", "nature img")
myImg.setAttribute("width", "100");




//HTML elementlarni JavaScript orqali boshqarish tizimi.   DOM - Document Object Model
//DOM orqali biz HTML elementlarni yaratish, o'chirish, o'zgartirish va boshqarishimiz mumkin.
// html bu sikletdur css uning tanasi 


// container elon qilish va stil berish

//const body= document.querySelector("body");
container = document.createElement("div");
// container ga stil berish
container.style.width = "200px";
container.style.height = "200px";
container.style.backgroundColor = "red";
container.style.margin = "20px auto";
// container ni body ga qo'shish
body.append(container);
// container ni o'chirish
container.remove();
// container ni o'zgartirish
container.style.backgroundColor = "blue";
// container ni o'zgartirish
container.style.width = "300px";
container.style.height = "300px";
// Box larni yaratish
for(let i = 0; i < 5; i++) {
    const box = document.createElement("div");
    box.style.width = "50px";
    box.style.height = "50px";
    box.style.backgroundColor = "green";
    box.style.margin = "10px";
    container.append(box);
}
// Box larni o'zgartirish
const boxes = container.children;
for(let i = 0; i < boxes.length; i++) {
    boxes[i].style.backgroundColor = "yellow";
    boxes[i].style.width = "100px";
    boxes[i].style.height = "100px";
}







//7.02.2026yil

//HTTP requests
//Web-Frontend
//1.Ma'lumotlarni UI ga o'girish
//2.Foydalanuvchiddan ma'lumot olish

// API - Application Programming Interface

// 1.GET - ma'lumot olish
// 2.POST -ma'lumot yaratish
// 3.DELETE -ma'lumotni o'chirish 
// 4.PUT -ma'lumotni to'liq o'zgartirish
// 5.PATCH - ma'lumotni qisman o'zgartirish


//  async function getData() {
//    await fetch('https://jsonplaceholder.typicode.com/todos/1')
//     .then(response => console.log(response))
//     .then(json => console.log(json))

// }

// getData();

// function sayHello() {
//    console.log("Hi");
// }


// sinxrom-kutib turish +
// {JSON} Placeholder


// function createNewResource(){
//     await fetch('https://jsonplaceholder.typicode.com/posts', {
//         method: 'POST',
//         body: JSON.stringify({
//             userId: 1,
//             body:"Lorem text",
//             title:"Post title",
//         }),
//         headers:{
//             "Content-type": "application/json; charset=UTF-8",
//     }
//     then((response)=> response.json())
//     .then((json)=>console.log(json)
//     )
// }
// createNewResource(); 


// async function createNewResource() {
//     const response = await fetch('https://jsonplaceholder.typicode.com/posts',{
//         method: 'POST',
//         body: JSON.stringify({
//             userId: 1,
//             body: "Lorem text",
//             title: "Post title",
//         }), 
//         headers: {
//             "Content-type": "application/json; charset=UTF-8",
//         }
//     });

//     const json = await response.json();
//     console.log(json);
// }

// createNewResource();




// 9.02.2026y



//Dynamic type - JS, Python, Ruby
// let num = 10 // Number, Int
// let text = `string`
//Static type
//let num2 = 10;

//function sayHello(userName) {
// return `Hello, ${userName}`
// }

//sayHello(10)

//Async - sinxrom emas, kutib turish
//Synxron-sinxrom, kutib tuish

// let num = 10; //9,8,7,6,5,4,3,2,1,0

// while(num >= 0) {
//     console.log(num);


// }

//11.02.2026y



//1. Function declaraton

//parametr-funksiyaga kiruvchi ma'lumot
//kodni takrorlamaslik
// function myFn(a,b) {
//     return a * b;
// }

// console.log(myFn(2,4));
// console.log(myFn(4,5));
// console.log(myFn(5,6));

// //2.Function expression
// const newFn = function(a,b) {
//     return a + b;
// }

// console.log(newFn(10,20));



// //3.Arrow funtion

// //const myFn2 = (a,b) => {
//     // return a - b;
//     //}

//     const arrFn = a => a * 2;

//     //4.HOF -(Higher Order Funtion) -paramert sifatida boshqa bir function qaytgan qiymatni oladi.        

//     function getRandomNumeber(num){
//         return Math.round(Math.random () * num);
//     }
//     const firstRandomNumber = (Math.ramdom() * 100)
//     const secondRandomNumber = (Math.random() * 100)
//     console.log(firstRandomNumber);

//     function addTwoNums(a,b) {
//         console.log(a,b);

//         return a+b;
//     }    

// console.log(addTwoNums(firstRandomNumber, secondRandomNumber));

// //5. IIFE - Immediately Invoked Function Expression 
// (function(str){
//     console.log(str);
// }) ("IIFE");





// DOM-document object model-html elementlarini js orqali boshqarish imkonini beradi.


// getElementByTagName-elementlarni teg nomi orqali olish
//  let texts = document.getElementsByTagName(`p`);
// / console.log(texts);

//  getElementById
//  let textByID = document.getElementById(`myID`);
//  console.log(textByID);

// getElementByClassName
//  let textByClass = document.getElementsByClassName(`text`);
//  console.log(textByClass);
// // querySelector-elementlarni css selector orqali olish

//  console.log(newText);
//  let myText = document.querySelectorAll(`.text`)


//  let body = document.querySelector(`body`);/CreatElement

//  title.innerText = `hello world title`;
//  body.append(title);
//  let myImg = document.createElement(`img`);
//   myImg.src =


//BOM - Browser Object Model - brauzerning o'zini boshqarish imkonini beradi.Javascriptda window obyekti orqali brauzerning o'zini boshqarish mumkin.  


//Screen - brauzer oynasining o'lchamlari va xususiyatlari haqida ma'lumot beradi.
 console.log(window.screen.width,"ekranning uzunligi");
 console.log(window.screen.height,"ekranning balandligi");
 console.log(window.screen.availHeight);
 console.log(window.screen.availWidth);
 console.log(window.screen.colorDepth);

 // Location - brauzerning joriy manzili haqida ma'lumot beradi va uni boshqarish imkonini beradi.
 //window.Laocation orqali biz joriy manzilni olishimiz va uni ozgartirishimiz mumkin.......\
 //window lacation orqali 
 console.log(window.location.href);
 console.log(window.location.protocol);
 console.log(window.location.host);
console.log(window.navigator.userAgent);
console.log(window.host);
console.log(window.navigator.language);
console.log(window);




//for loop- array elementlarini takrorlash
// //sort- tartiblash

//Navigator - brauzer haqida ma'lumot beradi.