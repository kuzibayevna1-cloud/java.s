//array methods 2 
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

//find method - shartga mos keladigan birinchi elementni qaytaradi
console.log(arr.find(el =>el > 5));

//findlast method - shartga mos keladigan oxirgi elementni qaytaradi
console.log(arr.find.last(el =>el > 5));

//findIndex method - shartga mos keladigan birinchi elementning indexini qaytaradi
console.log(arr.findIndex(el =>el > 5));

//findlastIndex method - shartga mos keladigan oxirgi elementning indexini qaytaradi
console.log(arr.findLastIndex(el =>el > 5));

//indexOf method - elementning indexini qaytaradi, agar element topilmasa -1 qaytaradi
console.log(arr.indexOf(12));

//lastIndexOf method - elementning oxirgi indexini qaytaradi, agar element topilmasa -1 qaytaradi
console.log(arr.lastIndexOf(1));

//isArray method - berilgan qiymat array ekanligini tekshiradi
let myvar = {} // string
let num = 2 // number
console.log(Array.isArray(arr));

//filter method - shartga mos keladigan elementlardan yangi array yaratadi
console.log(arr.filter(el => el > 5));

//map method - har bir elementga shartni qo'llab, yangi array yaratadi
const newArr = arr.map(el => el * 2);
console.log(newArr);

//every method - har bir element shartga mos keladimi tekshiradi, agar hammasi mos kelsa true, aks holda false qaytaradi
console.log(arr.every(el => el > 0));
    
//some method - har bir element shartga mos keladimi tekshiradi, agar kamida bitta element mos kelsa true, aks holda false qaytaradi
console.log(arr.some(el => el > 5));

//foreach method - har bir elementga shartni qo'llab, hech qanday qiymat qaytarmaydi

let even =[]
let odd = []

arr.forEach((el, index) => {
    if (el % 2 === 0) {
        even.push(el)
    }else{
        odd.push(el)
    }
}); 

console.log(odd);
console.log(even);

// arr.forEach((el, index) => {
//     console.log(ell*2);
// });

//for method - har bir elementga shartni qo'llab, hech qanday qiymat qaytarmaydi


//for of method - har bir elementga shartni qo'llab, hech qanday qiymat qaytarmaydi


const myArr = Array.from({length:10000});
const body = document.querySelector('body');

myArr.forEach(el => {
const title = document.createElement('h1');
title.textContent = `${index+1}) Hello world`;
body.appendChild(title);
});