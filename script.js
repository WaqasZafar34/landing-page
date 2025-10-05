// Simple Read More button interaction
const buttons = document.querySelectorAll(".read-more");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("This would open the full blog post!");
  });
});
