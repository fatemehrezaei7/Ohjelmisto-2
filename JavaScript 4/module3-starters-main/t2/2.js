const target = document.querySelector("#target");

const li = document.createElement("li");
li.innerText = "First item";
target.appendChild(li);

const li2 = document.createElement("li");
li2.innerText = "Second item";
target.appendChild(li2);

const li3 = document.createElement("li");
li3.innerText = "Third item"
target.appendChild(li3);

li2.classList.add("my-item");