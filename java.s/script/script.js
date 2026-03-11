// HTTP request - foydalanuvchidan ma'lumot olish

// 1. GET - ma'lumot olish
// 2. POST - ma'lumot yaratish
// 3. DELETE - ma'lumotni ochisirish
// 4. PUT - ma'lumotni toliq ozgartirish
// 5. PATCH - ma'lumotni qisman ozgartirish

// GET
async function getData() {
    await fetch('https://jsonplaceholder.typicode.com/todos/1')
        .then((response) => response.json())
        .then((json) => console.log(json));
}

getData();

// POST
async function createNewResource() {
    await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify({
            title: 'foo',
            body: 'bar',
            userId: 1
        }),
        headers: {
            "Content-type": "application/json; charset=UTF-8",
        },
    })
        .then((response) => response.json())
        .then((json) => console.log(json));
}

createNewResource();

// DELETE
async function deleteResource() {
    await fetch('https://jsonplaceholder.typicode.com/posts/1', {
        method: 'DELETE',
    });
}

deleteResource();


// Dynamic type - JS, Pyyhon, Ruby
let num = 10 // number
let text = "string" // string

// Static Type
// let num2 = 10;

function sayhello(userName) {
    return `Hello ${userName}`;
}

sayhello("John");


setTimeout(() => {
    console.log("Set timeout message");
}, 3000)


let num = 10;

while (num > 0) {
    console.log(num);
    num = num - 1;
}

do {
    console.log(num);
    num -= 1;
} while (num > 0);

let arr = [1, 2, 3, 4, 5];

for (let i = 0; i < arr.length; i++) {
    // indexlar muhim bolmagan holatarda
    if (key % 2 === 0) {
        console.log(key, "toq son");
    } else {
        console.log(key, "juft son");
        
    }
}