let box = document.getElementById("box");

// let arr = [10, 3, 20, 15, 9, 12]; // [10,20,15,12]

// let filteredArr = arr.filter((item, index) => {
//   return index % 2 === 0;
// });

// console.log(filteredArr);

let users = [
  {
    name: "Ali",
    age: 19,
    isStudent: true,
  },
  {
    name: "Vali",
    age: 10,
    isStudent: false,
  },
  {
    name: "Jaloliddin",
    age: 17,
    isStudent: true,
  },
  {
    name: "Jalol",
    age: 11,
    isStudent: false,
  },
  {
    name: "akmal",
    age: 12,
    isStudent: false,
  },
];

function renderData(users) {
  users.forEach((item, index) => {
    let div = document.createElement("div");

    div.innerHTML = `
            <h2>${index + 1}. ${item.name}</h2>
            <p>Yoshi: ${item.age}</p>
            <p>${item.isStudent === true ? "o'quvchi" : "o'quvchi emas"}</p>
        `;

    box.appendChild(div);
  });
}

renderData(users);

// let filteredusers = users.filter((item, index) => {
//   return item.isStudent === true;
// });

// console.log(filteredusers);

// let findedUser = users.find((item, index) => {
//   return item.name === "Jalol" && item.age === 10;
// });

// console.log(findedUser);

// let sortedUsers = users.sort((a, b) => {
//   return a.age - b.age;
// });

// console.log(sortedUsers);

// let sortedUsers = users.sort((a, b) => {
//   return a.name.localeCompare(b.name);
// });

// console.log(sortedUsers);

// 1. Render users

// 2. search user
