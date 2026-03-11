// type coversion- bir turdagi malumotni boshqa turdagi malumotga ogirish

//1. strng to number
let str = '123'// string
console.log(str);
console.log(Number(str));
console.log(+str);
console.log(Number(hii));
//parsItnt va parseFolse
//parsItnt -butun sonlar uchun
console.log(parseInt('100px'));
//parseFolse-kasr sonlar uchun
console.log(parseFloat('12.345rem'));

// number to string
let num = 123 // number
console.log(String(num));
console.log(num.toString(2));
console.log(`${num}`);//template literals

// boolean
console.log(Boolean('string'));//true
console.log(Boolean(' '));//true
console.log(Boolean(''));//folse
console.log(Boolean(1));//true
console.log(Boolean(0));//folse
console.log(Boolean(-1));//true
console.log(Boolean(null));//folse
console.log(Boolean(undefined));//folse
console.log(Boolean(1n));//true
console.log(Boolean([]));//true
console.log(Boolean({}));//true
let id = Symbol('id')
console.log(Boolean(id));//true
console.log(!!num);//true

