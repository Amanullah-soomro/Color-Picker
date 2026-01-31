const colorPicker = document.getElementById("colorPicker");
const colorCode = document.getElementById("colorCode");
const copyBtn = document.getElementById("copyBtn");

colorPicker.addEventListener("input", () => {
  const color = colorPicker.value;
  colorCode.textContent = color;
  document.body.style.background = color;
});

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(colorCode.textContent);
  alert("Color code copied!");
});
