// let refElem=document.getElementById("container");


let data = [
  {
    id: 1,
    paragraph: "Java is a powerful, object-oriented programming language widely used for building enterprise-level applications, Android apps, and large systems. It follows the principle of 'write once, run anywhere' using the Java Virtual Machine (JVM)."
  },
  {
    id: 2,
    paragraph: "Python is a high-level, easy-to-learn programming language known for its simple syntax and readability. It is widely used in web development, data science, artificial intelligence, automation, and scripting."
  },
  {
    id: 3,
    paragraph: "JavaScript is a versatile programming language mainly used for web development. It allows developers to create interactive and dynamic web pages, and it runs directly in the browser as well as on servers using Node.js."
  }
];


const container = document.getElementById("container");

data.forEach(item => {
  let card = document.createElement("div");

  card.innerHTML = `
    <h3 class="id">${item.id}</h3>
    <p class="para">${item.paragraph}</p>
    <button class="btn">Read More</button>

  `;

  card.style.border = "1px solid black";
  card.style.margin = "10px";
  card.style.padding = "10px";
  card.style.cursor = "pointer";
  card.style.width = "250px";
  card.style.height = "350px";
  card.style.background = "white";
  card.style.borderRadius="30px";
  card.style.boxShadow = "2px 2px 2px gray";


  card.addEventListener("click", () => {
    window.location.href = `details.html?id=${item.id}`;
  });

  container.appendChild(card);
});

  container.style.display = "flex";
  container.style.justifyContent = "center";
  container.style.alignItems = "center";
  container.style.height = "100%";
  container.style.marginTop = "13%";


   container.style.position="relative";
//    container.style.background="blue";

  container.style.flexWrap="wrap";


  

