import "./style.css";
import { loadHomePage } from "./pages/home.js";
import { loadMenuPage } from "./pages/menu.js";
import { loadContactPage } from "./pages/contact.js";

const content = document.querySelector("#content");
const homeBtn = document.querySelector("#home");
const menuBtn = document.querySelector("#menu");
const contactBtn = document.querySelector("#contact");

function clearContent() {
  content.replaceChildren();
}

function switchPage(pageLoader) {
  clearContent();
  pageLoader();
}

homeBtn.addEventListener("click", () => switchPage(loadHomePage));
menuBtn.addEventListener("click", () => switchPage(loadMenuPage));
contactBtn.addEventListener("click", () => switchPage(loadContactPage));

loadHomePage();
