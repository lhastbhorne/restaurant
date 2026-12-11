export const loadContactPage = function () {
  const content = document.querySelector("#content");
  const section = document.createElement("section");
  section.classList.add("contact-section");

  const h1 = document.createElement("h1");
  h1.classList.add("contact-title");
  h1.textContent = `Get In Touch`;

  const contactDescription = document.createElement("p");
  contactDescription.classList.add("contact-description");
  contactDescription.textContent = `Contact Details`;

  const contactDetails = document.createElement("div");
  contactDetails.classList.add("contact-details");

  const contactInfo = [
    { title: "Address", detail: "Lagos, Nigeria" },
    { title: "Phone", detail: "+234 800 000 0000" },
    { title: "Email", detail: "hello@savourhouse.com" },
  ];

  contactInfo.forEach((info) => {
    const contactItem = document.createElement("div");
    contactItem.classList.add("contact-item");

    const h2 = document.createElement("h2");
    h2.textContent = info.title;

    const p = document.createElement("p");
    p.textContent = info.detail;

    contactItem.append(h2, p);
    contactDetails.append(contactItem);
  });

  section.append(h1, contactDescription, contactDetails);

  content.append(section);
};
