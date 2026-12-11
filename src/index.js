import "./reset.css";
import "./styles.css";
import { checkIfMissing, validateForm } from "./validation-manager.js";
import { default as createDOM } from "./createDOM.js";

const DOMForm = document.querySelector("form");
const DOMLocationInput = DOMForm.querySelector("#location-input");
const locationValidationObject = {
  DOMInput: DOMLocationInput,
  errorMessage: "Enter a location!",
};

const DOMWeatherDetailsContainer = document.querySelector("#weather-details");
const DOMWeatherCondition = document.querySelector("#weather-condition");
const DOMAddress = document.querySelector("#address");
const DOMTempNum = document.querySelector("#temp-num");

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
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${formData.location}/2025-06-01?unitGroup=us&include=days&elements=datetime,temp,conditions,icon&iconSet=icons1`,
      )
        .then((response) => response.json())
        .catch(console.log)
        .then(displayData);
    })
    .catch(console.log);
});

function getFormData(form) {
  return Object.fromEntries(new FormData(form));
}

function getIcon(iconID) {
  const promise = import(`./weather-icons/${iconID}.svg`).then(
    (module) => module.default,
  );
  return promise;
}

function displayData(dataObj) {
  DOMWeatherCondition.textContent = dataObj.days[0].conditions;
  DOMAddress.textContent = dataObj.address;
  DOMTempNum.textContent = dataObj.days[0].temp;

  getIcon(dataObj.days[0].icon).then((SVGSource) => {
    // DOMWeatherDetailsContainer.firstChild.remove() to remove previous icon
    const DOMIcon = createDOM(SVGSource);
    DOMWeatherDetailsContainer.insertBefore(
      DOMIcon,
      DOMWeatherDetailsContainer.firstChild,
    );
  });
}
