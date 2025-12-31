const colorPicker = document.getElementById("colorPicker");
const resetBtn = document.getElementById("resetBtn");
const root = document.documentElement;

// Change theme color
colorPicker.addEventListener("input", (e) => {
  root.style.setProperty('--primary-color', e.target.value);
});

// Reset theme
resetBtn.addEventListener("click", () => {
  root.style.setProperty('--primary-color', '#0a6d6d');
});
