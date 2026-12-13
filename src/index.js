import "./reset.css";
import "./styles.css";
import {
  checkIfMissing,
  // validateForm,
  isFormValid,
  setLocationInputInvalid,
  setLocationInputValid,
} from "./validation-manager.js";
import * as weather from "./weather-classes.js";
import { showLoadingScreen, quitLoadingScreen } from "./loading-screen.js";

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
const DOMTempUnit = document.querySelector("#temp-unit");

// Checks if missing for every new input
DOMLocationInput.addEventListener("input", () =>
  checkIfMissing(locationValidationObject),
);

/* PROMISE VERSION
DOMForm.addEventListener("submit", (e) => {
  e.preventDefault();
  showLoadingScreen();
  setLocationInputValid(locationValidationObject.DOMInput); // to refresh validity so that the previous validation doesn't affect this current process of validation. This doesn't affect validateForm(), because it will manually check the location input if it satisfies the condition for validity.
  validateForm(locationValidationObject)
    .then(() => {
      const formData = getFormData(DOMForm);
      setUnitCode(formData);

      fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${formData.location}/2025-06-01?unitGroup=${formData.unitGroup}&include=days&elements=datetime,temp,conditions,icon&iconSet=icons1`,
      )
        .then((response) => {
          if (!response.ok) throw new Error(response);
          return response.json();
        })
        .then((dataObj) => {
          dataObj.days[0].unit = formData.unit; // Sets unit to celsius or fahrenheit
          displayData(dataObj);
        })
        .catch(() =>
          setLocationInputInvalid({
            DOMInput: locationValidationObject.DOMInput,
            errorMessage: "Enter a valid location!",
          }),
        );
    })
    .catch(console.log)
    .finally(() => {
      // Refreshes inputs
      if (DOMLocationInput.classList.contains("initial")) {
        DOMLocationInput.value = "";
        DOMLocationInput.classList.remove("initial");
      }
      setTimeout(quitLoadingScreen, 0); // set a time out so that the loading screen is visible.
    });
});
*/

DOMForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  showLoadingScreen();
  setLocationInputValid(locationValidationObject.DOMInput); // to refresh validity so that the previous validation doesn't affect this current process of validation. This doesn't affect validateForm(), because it will manually check the location input if it satisfies the condition for validity.

  const formIsValid = isFormValid(locationValidationObject);

  if (formIsValid) {
    const formData = getFormData(DOMForm);
    setUnitCode(formData);

    try {
      const response = await fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${formData.location}/2025-06-01?unitGroup=${formData.unitGroup}&include=days&elements=datetime,temp,conditions,icon&iconSet=icons1`,
      );
      if (!response.ok) throw new Error(response);
      const dataObj = await response.json();
      dataObj.days[0].unit = formData.unit; // Sets unit to celsius or fahrenheit
      displayData(dataObj);
    } catch {
      setLocationInputInvalid({
        DOMInput: locationValidationObject.DOMInput,
        errorMessage: "Enter a valid location!",
      });
    }
  }

  if (DOMLocationInput.classList.contains("initial")) {
    DOMLocationInput.value = "";
    DOMLocationInput.classList.remove("initial");
  }
  setTimeout(quitLoadingScreen, 0); // set a time out so that the loading screen is visible.
});

(function initializePageLoad() {
  DOMLocationInput.value = "Manila";
  DOMLocationInput.classList.add("initial");

  const submitEvent = new Event("submit");
  DOMForm.dispatchEvent(submitEvent);
})();

function getFormData(form) {
  return Object.fromEntries(new FormData(form));
}

function getWeather(fetchedIconID) {
  switch (fetchedIconID) {
    case "clear-day":
      return new weather.ClearDay();
    case "clear-night":
      return new weather.ClearNight();
    case "cloudy":
      return new weather.Cloudy();
    case "fog":
      return new weather.Fog();
    case "partly-cloudy-day":
      return new weather.PartlyCloudyDay();
    case "partly-cloudy-night":
      return new weather.PartlyCloudyNight();
    case "rain":
      return new weather.Rain();
    case "snow":
      return new weather.Snow();
    case "wind":
      return new weather.Wind();
  }
}

function setUnitCode(dataObj) {
  switch (dataObj.unit) {
    case "fahrenheit":
      dataObj.unit = "F";
      dataObj.unitGroup = "us";
      break;
    case "celsius":
      dataObj.unit = "C";
      dataObj.unitGroup = "metric";
      break;
  }
}

function changeBackground(weatherBackgroundColor) {
  document.querySelector("body").style.background =
    `linear-gradient(${weatherBackgroundColor[0]}, ${weatherBackgroundColor[1]})`;
}

async function displayData(dataObj) {
  DOMWeatherCondition.textContent = dataObj.days[0].conditions;
  DOMAddress.textContent = dataObj.resolvedAddress;
  DOMTempNum.textContent = dataObj.days[0].temp;
  DOMTempUnit.lastChild.textContent = dataObj.days[0].unit;
  // removes SVG so that it can be replaced with a new one.
  const svg = DOMWeatherDetailsContainer.querySelector("svg");
  if (svg) svg.remove();
  const weather = getWeather(dataObj.days[0].icon);

  /* PROMISE VERSION
  weather.iconDOM.then((element) => {
    DOMWeatherDetailsContainer.insertBefore(
      element,
      DOMWeatherDetailsContainer.firstChild,
    );
    changeBackground(weather.gradientBackgroundColor);
  });
  */

  const iconDOM = await weather.iconDOM;
  DOMWeatherDetailsContainer.insertBefore(
    iconDOM,
    DOMWeatherDetailsContainer.firstChild,
  );
  changeBackground(weather.gradientBackgroundColor);
}
