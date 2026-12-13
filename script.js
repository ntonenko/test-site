const themeBtn = document.getElementById("theme-toggle");
const clickBtn = document.getElementById("click-counter");
const statusText = document.getElementById("status-text");

let clicks = 0;

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    themeBtn.textContent = isDark ? "Світла тема" : "Темна тема";
  });
}

if (clickBtn && statusText) {
  clickBtn.addEventListener("click", () => {
    clicks += 1;
    statusText.textContent = `Кількість натискань на кнопку: ${clicks}`;
  });
}
