import { default as turnToDOM } from "./turnToDOM.js";

// Credits to https://kyleshevlin.com/how-to-write-your-own-javascript-dom-element-factory/

/*
a function for easily creating DOM elements where its parameters are..
- type: a string for defining the HTML element.
- attributes: an object, represented as {attribute: value}.
- children: any node (either a text node or another DOM element).
*/
export default function createDOM(type, attributes, ...children) {
  let element;
  // if the type is already represented as an HTML element but is a string, it will be converted into a proper DOM element.
  if (type[0] === "<" && type.lastIndexOf(">")) {
    element = turnToDOM(type);
  } else {
    element = document.createElement(type);
  }

  for (const key in attributes) {
    element.setAttribute(key, attributes[key]);
  }

  children.forEach((child) => {
    if (typeof child === "string") {
      element.appendChild(document.createTextNode(child));
    } else {
      element.appendChild(child);
    }
  });

  return element;
}
