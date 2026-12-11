function validateForm(input) {
  return new Promise((resolve, reject) => {
    const locationIsMissing = checkIfMissing(input);

    if (locationIsMissing) reject(new Error("Location is Missing"));

    resolve("Form Submitted");
  });
}

function checkIfMissing({ DOMInput, errorMessage }) {
  console.log(DOMInput.value.length);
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

export { checkIfMissing, validateForm };
