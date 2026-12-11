import "./reset.css";
import "./styles.css";
import { checkIfMissing, validateForm } from "./validation-manager.js";

const DOMForm = document.querySelector("form");
const DOMLocationInput = DOMForm.querySelector("#location-input");
const locationValidationObject = {
  DOMInput: DOMLocationInput,
  errorMessage: "Enter a location!",
};

// Checks if missing for every new input
DOMLocationInput.addEventListener("input", () =>
  checkIfMissing(locationValidationObject),
);

DOMForm.addEventListener("submit", (e) => {
  e.preventDefault();
  validateForm(locationValidationObject).then(console.log).catch(console.log);
});
