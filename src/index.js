import "./reset.css";
import "./styles.css";
import { checkIfMissing } from "./validation-manager.js";

const DOMForm = document.querySelector("form");
const DOMLocationInput = DOMForm.querySelector("#location-input");

// Checks if missing for every new input
DOMLocationInput.addEventListener("input", () =>
  checkIfMissing({
    DOMInput: DOMLocationInput,
    errorMessage: "Enter a location!",
  }),
);
