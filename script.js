//your JS code here. If required.

const form = document.querySelector("form");

const ageInput = document.getElementById("age");
const nameInput = document.getElementById("name");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const age = ageInput.value;
  const name = nameInput.value.trim();


  if (age === "" || name === "" || Number(age) <= 0) {
    alert("Please enter valid details.");
    return;
  }

  const checkAge = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Number(age) > 18) {
        resolve(name);
      } else {
        reject(name);
      }
    }, 4000);
  });


  checkAge
    .then((name) => {
      alert(`Welcome, ${name}. You can vote.`);
    })
    .catch((name) => {
      alert(`Oh sorry ${name}. You aren't old enough.`);
    });
});
