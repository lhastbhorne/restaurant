import jollof from "../images/jollof.webp";
import grilled from "../images/grilled.webp";
import fried from "../images/fried.webp";
import pounded from "../images/pounded.webp";
import pepper from "../images/pepper.webp";
export const loadMenuPage = function () {
  const meals = [
    {
      name: "Jollof Rice",
      price: 4500,
      image: jollof,
      alt: "Jollof Rice Image",
    },
    {
      name: "Grilled Chicken",
      price: 6000,
      image: grilled,
      alt: "Grilled Chicken Image",
    },
    {
      name: "Fried Rice",
      price: 5000,
      image: fried,
      alt: "Fried Rice Image",
    },
    {
      name: "Pounded Yam",
      price: 6000,
      image: pounded,
      alt: "Pounded Yam Image",
    },
    {
      name: "Pepper Soup",
      price: 3000,
      image: pepper,
      alt: "Pepper Soup Image",
    },
  ];

  const content = document.querySelector("#content");
  const section = document.createElement("section");
  const h1 = document.createElement("h1");
  const p = document.createElement("p");

  section.classList.add("menu-section");

  h1.classList.add("menu-title");
  h1.textContent = `Our Menu`;

  p.classList.add("menu-description");
  p.textContent = `Discover our carefully prepared selection of delicious meals.`;

  section.append(h1, p);
  content.append(section);

  meals.forEach((meal) => {
    const card = document.createElement("div");
    card.classList.add("menu-card");

    const h2 = document.createElement("h2");
    h2.textContent = meal.name;

    const price = document.createElement("p");
    price.textContent = `₦${meal.price.toLocaleString("en-NG")}`;
    price.classList.add("menu-price");

    const foodImg = document.createElement("img");
    foodImg.src = meal.image;
    foodImg.alt = meal.alt;
    foodImg.classList.add("menu-image");

    card.append(foodImg, h2, price);
    section.append(card);
  });
};
