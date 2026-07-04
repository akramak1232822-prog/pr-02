const countEl = document.getElementById("count");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");
const increaseBtn = document.getElementById("increase");

let count = 0;

function updatedisplay() {
  countEl.textContent = count;
}

increaseBtn.addEventListener("click", () => {
  count++;
  updatedisplay();
  increaseBtn.innerText = "Add";
});

decreaseBtn.addEventListener("click", () => {
  count--;
  updatedisplay();
  decreaseBtn.innerText = "minus";
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updatedisplay();
  resetBtn.innerText = "zero";
});
