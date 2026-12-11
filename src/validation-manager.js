function checkIfMissing({ DOMInput, errorMessage }) {
  if (!DOMInput.value.length) {
    DOMInput.setCustomValidity(errorMessage);
    return true;
  }
  return false;
}
