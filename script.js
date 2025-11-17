let body = document.querySelector("body");

body.addEventListener("mouseover", function () {
  let div = document.createElement("div");

  div.style.height = "300px";
  div.style.width = "300px";

  let x = Math.floor(Math.random() * 100); 
  let y = Math.floor(Math.random() * 100);
  let r = Math.floor(Math.random() * 360);
  let s = Math.floor(Math.random() * 3) + 1; 

  let c1 = Math.floor(Math.random() * 255);
  let c2 = Math.floor(Math.random() * 255);
  let c3 = Math.floor(Math.random() * 255);

  div.style.position = "absolute";
  div.style.top = `${y}vh`;
  div.style.left = `${x}vw`;
  div.style.rotate = `${r}deg`;
  div.style.scale = s;

  div.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`;

  body.appendChild(div);
});
