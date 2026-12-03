'use strict';

const firstname = document.querySelector('input[name="firstname"]');
const lastname = document.querySelector('input[name="lastname"]');

const form = document.querySelector("#source");
const target = document.querySelector("#target");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    target.innerText = `Nimesi on ${firstname.value} ${lastname.value}`;
});