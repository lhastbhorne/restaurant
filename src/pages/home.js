import foodImage from "../images/food.webp";
import { loadMenuPage } from "./menu.js";

export const loadHomePage = function () {
  const content = document.querySelector("#content");

  // Main hero section
  const hero = document.createElement("section");
  hero.classList.add("hero");

  // Text container
  const textContainer = document.createElement("div");
  textContainer.classList.add("hero-text");

  const subtitle = document.createElement("p");
  subtitle.classList.add("hero-subtitle");
  subtitle.textContent = "WELCOME TO SAVOUR HOUSE";

  const h1 = document.createElement("h1");
  h1.classList.add("hero-title");
  h1.textContent = "Good Food. Good Mood.";

  const description = document.createElement("p");
  description.classList.add("hero-description");
  description.textContent =
    "Experience delicious meals, fresh ingredients and unforgettable moments. Your table is waiting.";

  const btn = document.createElement("button");
  btn.classList.add("hero-button");
  btn.textContent = "Explore Our Menu";
  btn.addEventListener('click', ()=>{
    content.replaceChildren()
    loadMenuPage()
  })

  // Food image
  const image = document.createElement("img");
  image.classList.add("hero-image");
  image.src = foodImage;
  image.alt = "Delicious freshly prepared restaurant meal";

  // Add text elements to their container
  textContainer.append(subtitle, h1, description, btn);

  // Add everything to the hero section
  hero.append(textContainer, image);

  // Add hero section to the page
  content.appendChild(hero);
};
