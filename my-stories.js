// Load stories from localStorage
const dynamicContainer = document.getElementById("dynamicStories");
const stored = JSON.parse(localStorage.getItem("starStories") || "[]");

if (stored.length === 0) {
  dynamicContainer.innerHTML = "<p>No stories added yet in this browser.</p>";
} else {
  stored.forEach(story => {
    const card = document.createElement("article");
    card.classList.add("story-card");

    card.innerHTML = `
      <h3>${story.storyTitle}</h3>
      <p class="story-tag">
        ${story.visibility === "family" ? "Private • " + story.familyGroup : "Public story"}
      </p>
      <p><strong>Name:</strong> ${story.personName} (${story.relationship})</p>
      <p><strong>Story:</strong> ${story.storyText}</p>
      <p><strong>Star coordinates:</strong> ${story.starX}, ${story.starY}</p>
      ${
        story.tribute
          ? `<p><strong>Tribute:</strong> ${story.tribute}</p>`
          : ""
      }
    `;

    dynamicContainer.appendChild(card);
  });
}
