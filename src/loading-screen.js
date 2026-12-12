import { default as createDOM } from "./createDOM.js";

const body = document.querySelector("body");
const text = createDOM("p", {}, "Loading...");
const dialog = createDOM("dialog", {}, text);
body.appendChild(dialog);

function showLoadingScreen() {
  dialog.show();
}

function quitLoadingScreen() {
  dialog.close();
}

export { showLoadingScreen, quitLoadingScreen };
