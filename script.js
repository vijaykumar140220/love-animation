const ui = document.getElementById("ui");
const totalItems = 100;
const messages = ["Vijay Kumar", "Snadhiys", "love you"];

for (let i = 1; i <= totalItems; i++) {
  const love = document.createElement("div");
  love.className = "love";
  love.style.setProperty("--i", i);

  love.innerHTML = `
    <div class="love_horizontal">
      <div class="love_vertical">
        <div class="love_word">${messages[(i - 1) % messages.length]}</div>
      </div>
    </div>
  `;

  ui.appendChild(love);
}
