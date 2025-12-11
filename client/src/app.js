console.log("Hello spell maker!");

//TODO: collect form data
const spellForm = document.getElementById("spell-form");
console.log(spellForm);

function handleSpellSubmit(event) {
  event.preventDefault();
  const formDataTemp = new FormData(spellForm);
  const formValues = Object.fromEntries(formDataTemp);
  console.log(formValues);
  //TODO: send data in a request to server
  //url: http://localhost:8080/new-spell
  fetch("http://localhost:8080/new-spell", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ formValues }),
  });
}
spellForm.addEventListener("submit", handleSpellSubmit);
