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
  validateForm(locationValidationObject)
    .then(() => {
      const formData = getFormData(DOMForm);
      fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${formData.location}/2025-06-01?unitGroup=metric&include=days&elements=datetime,temp,conditions,icon&iconSet=icons1`,
      )
        .then((response) => response.json())
        .catch(console.log)
        .then(console.log);
    })
    .catch(console.log);
});

function getFormData(form) {
  return Object.fromEntries(new FormData(form));
}
