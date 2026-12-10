// Credits to https://stackoverflow.com/a/3104237
// a function turning HTML elements, represented as strings, into a proper DOM element.
export default function turnToDOM(string) {
  return new DOMParser().parseFromString(string, "text/xml").firstChild;
}
