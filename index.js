// let box = document.getElementById("box");
// let box2 = document.getElementsByClassName("box");
// let div = document.getElementsByTagName("div");
// let name = document.getElementsByName("submit");

// console.log(name);
// console.log(box);
// console.log(box2[2]);
// //id class

// console.log("tag", tag);
//BASHA MAVZU

// let childern1 = document.querySelector("children1");
// let parent = document.querySelector(".parent");

// console.log(childern1.children);
// Array.from(parent.children).forEach(
//     (value, idx) => (value.texContent = `bolalar ${idx + 1}`)
// );

// let paragraph = document.querySelector(".oaragraph")

// console.log(paragraph.prev);

// console.log(paragraph.previousElementSibling.previousElementSibling);
// console.log(paragraph.previousSibling);
// console.log(parent.nextElementSibling);
// console.log(parent.nextSibling);

// console.log(parent.classList);

// parent.classList.add("yana_classs");
/////////////////////////////////////////////
// const btn = document.querySelector("button");

// const forEvent = () => {
//     console.log("button bulsin");
// };

// const container = document.querySelector(".container");
// const btn2 = document.getElementById("btn");

// btn2.addEventListener('click', () => {
//     let div = document.createElement("div");
//     div.classList.add("list");
//     div.textContent = "bugun dam olish kuni";
//    container.append(div);

// });
///////////////////////////////formlar

// let = form = document.getElementById("form");
// let text = document.getElementById("text");
// let text2 = document.getElementById("text2");
// let text3 = document.getElementById("text3");

// localStorage.setItem("name", "Olim");
// localStorage.setItem("age", 12);

// console.log(localStorage.getItem("name"));
// localStorage.removeItem("age");
// localStorage.clear();

// sessionStorage.setItem("user", "qanaqadir user");
// console.log(sessionStorage.getItem("user"));
// console.log(sessionStorage.length);
// sessionStorage.removeItem("user");
// sessionStorage.clear();
/////////////////////////////////////////////////////////

let user = document.querySelector(".users");

// Navbarni yuqoriga qo'yamiz
let nav = document.createElement("nav");
nav.innerHTML = `
  <h1>UzumMarket</h1>
  <div class="nav">
    <p>Hafta sotuvlari</p>
    <p>Ona va Bolalar uchun</p>
    <p>Yangi kolleksiya</p>
    <p>Hobbi va ijod</p>
    <p>Smartfonlar</p>
    <p>Elektronika</p>
  </div>
`;
user.append(nav);

let cardContainer = document.createElement("div");
cardContainer.classList.add("card-container");
user.append(cardContainer);

// API so‘rov
const request = new XMLHttpRequest();
request.addEventListener("readystatechange", () => {
  if (request.readyState === 4) {
    if (request.status === 200) {
      const data = JSON.parse(request.response);
      uiData(data);
    } else {
      console.log("Xatolik ketdi: " + request.status);
    }
  }
});

request.open("GET", "https://api.escuelajs.co/api/v1/products");
request.send();

function uiData(data) {
  data.slice(0, 10).forEach((element) => {
    let card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <h3>${element.title}</h3>
      <img src="https://picsum.photos/200/200?random=${element.id}" alt="${element.title}" width="200" height="200">
    `;
    cardContainer.append(card); 
  });
}
