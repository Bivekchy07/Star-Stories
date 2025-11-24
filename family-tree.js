const toggleButtons = document.querySelectorAll(".toggle-btn");
const views = document.querySelectorAll(".family-view");

toggleButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const targetView = btn.dataset.view; // "tree" or "list"

    // Update buttons
    toggleButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    // Update views
    views.forEach(v => v.classList.remove("active"));
    document.querySelector(
      targetView === "tree" ? ".tree-view" : ".list-view"
    ).classList.add("active");
  });
});

// Default view
document.querySelector(".tree-view").classList.add("active");