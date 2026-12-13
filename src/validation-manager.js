/* PROMISE VERSION
function validateForm(input) {
  return new Promise((resolve, reject) => {
    const locationIsValid = !checkIfMissing(input);

    if (locationIsValid) resolve("Form is valid");

    reject(new Error("Form is not valid"));
  });
}
*/

function isFormValid(input) {
  const locationIsValid = !checkIfMissing(input);

  if (locationIsValid) return true;

  return false;
}

function checkIfMissing({ DOMInput, errorMessage }) {
  if (!DOMInput.value.length) {
    DOMInput.setCustomValidity(errorMessage);
    DOMInput.reportValidity();
    DOMInput.classList.add("invalid");
    return true;
  }
  DOMInput.setCustomValidity("");
  DOMInput.classList.remove("invalid");
  return false;
}

// The reason for these two functions is so that the validation for a matched address/location is handled.
function setLocationInputInvalid({ DOMInput, errorMessage }) {
  DOMInput.setCustomValidity(errorMessage);
  DOMInput.reportValidity();
  DOMInput.classList.add("invalid");
}

function setLocationInputValid(DOMInput) {
  DOMInput.setCustomValidity("");
  DOMInput.classList.remove("invalid");
}

export {
  checkIfMissing,
  // validateForm,
  isFormValid,
  setLocationInputInvalid,
  setLocationInputValid,
};
