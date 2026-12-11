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

export { checkIfMissing };
