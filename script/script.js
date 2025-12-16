const burgerName = "Бургер мрії";

const burgerImgSrc = "./image/burger.png";

const content = document.querySelector(".content");

content.innerHTML = `
  <div class="text-center">
    <h2>${burgerName}</h2>
    <img src="${burgerImgSrc}" alt="${burgerName}" class="img-fluid">
  </div>
`;
