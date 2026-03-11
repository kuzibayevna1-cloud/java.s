// //nonprimitiv- Object ; function ; Array
// const students = ["sherzod , alisher ,ro'zmat"]
// //index bilan ishlash
// console.log(students[2]);//index orqali ulanish
// students[0] = 'jamshid'//index orqali qiymat o'zgartirish
// console.log(students[0]);

// //length- uzunligi
// console.log(students.length);// uzunligini chiqarish

//  //arrayni oxirigi elementiga ulanish
// console.log(students[students.length - 1]);//dynamic - oxirgi elementga ulanish


// console.log(students.sort());//alfavit bo'yicha tartiblash


const numbers = [1, 2, 3, 4, 5];

//for of
for (key of numbers) {
//shart operatorlari
    if (key % 2 === 1) {
        console.log(key + " toq son");
    } else {
        console.log(key + " juft son");
    }
}