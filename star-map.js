const mapStories = JSON.parse(localStorage.getItem("starStories") || "[]");
console.log("Loaded stories for map:", mapStories);

// ============================
// DRAW STARS ON STAR MAP PAGE
// ============================
document.addEventListener("DOMContentLoaded", () => {
  const mapBox = document.querySelector(".map-placeholder");

  if (!mapBox) return;

  // For each stored story
  mapStories.forEach((story, index) => {
    // Skip if missing coords
    if (!story.starX || !story.starY) return;

    // Create a dot for the star
    const star = document.createElement("div");
    star.classList.add("map-star");

    // Position based on saved pixel coords
    star.style.left = `${story.starX}px`;
    star.style.top = `${story.starY}px`;

    // Store index for future things (popup later)
    star.dataset.index = index;

    mapBox.appendChild(star);
  });
});