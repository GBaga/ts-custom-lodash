import { createAutoComplete } from "./index";

const languages = [
  "ActionScript",
  "Bash",
  "C",
  "C++",
  "C#",
  "Clojure",
  "COBOL",
  "CSS",
  "Dart",
  "Elixir",
  "Erlang",
  "Fortran",
  "Go",
  "Groovy",
  "Haskell",
  "HTML",
  "Java",
  "JavaScript",
  "Kotlin",
  "Lisp",
  "Lua",
  "MATLAB",
  "Objective-C",
  "OCaml",
  "Pascal",
  "Perl",
  "PHP",
  "Prolog",
  "Python",
  "R",
  "Ruby",
  "Rust",
  "Scala",
  "Scheme",
  "SQL",
  "Swift",
  "TypeScript",
  "Vim Script",
  "Zig",
];

const autocomplete = createAutoComplete(languages);
const inputElement = document.getElementById("autocomplete-input") as HTMLInputElement | null;
const suggestionsElement = document.getElementById("suggestions") as HTMLUListElement | null;

if (inputElement !== null && suggestionsElement !== null) {
  inputElement.addEventListener("input", (e: Event): void => {
    const target = e.target as HTMLInputElement;
    const value = target.value;
    if (value.length === 0) {
      suggestionsElement.innerHTML = "";
      suggestionsElement.classList.remove("active");
      return;
    }
    const matches = autocomplete(value);
    suggestionsElement.innerHTML = "";
    if (matches.length > 0) {
      for (let i = 0; i < matches.length; i += 1) {
        const item = matches[i];
        if (item !== undefined) {
          const li = document.createElement("li");
          if (item.toLowerCase().startsWith(value.toLowerCase())) {
            const matchPart = item.substring(0, value.length);
            const restPart = item.substring(value.length);
            li.innerHTML = `<span class="highlight">${matchPart}</span>${restPart}`;
          } else {
            li.textContent = item;
          }
          li.addEventListener("click", (): void => {
            inputElement.value = item;
            suggestionsElement.innerHTML = "";
            suggestionsElement.classList.remove("active");
          });
          suggestionsElement.appendChild(li);
        }
      }
      suggestionsElement.classList.add("active");
    } else {
      suggestionsElement.classList.remove("active");
    }
  });
}
