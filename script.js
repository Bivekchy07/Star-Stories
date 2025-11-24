// ========================
// STAR STORIES DATA
// ========================
const stories = [
  {
    title: "Grandmother's Star",
    text: "This star is dedicated to our grandmother, who always said, 'Treat everyone equally.' Her stories will live here forever, linked to this star in our family sky.",
    isPrivate: true,           // 🔒 private
    family: "PIRES-FAMILY"
  },
  {
    title: "Father's Guiding Star",
    text: "This star honours our father, who worked silently but always supported the whole family. His strength and sacrifices shine here as a light for future generations.",
    isPrivate: true,           // 🔒 private
    family: "PIRES-FAMILY"
  },
  {
    title: "Best Friend's Star",
    text: "This star remembers a best friend who could always make us laugh, even on our hardest days. Their joy, kindness, and memories live on in this little point of light.",
    isPrivate: false,          // 🌍 public
    family: null
  }
];

// ========================
// STARFIELD GENERATION
// ========================
const starsContainer = document.querySelector(".stars");

// ⭐ Only generate starfield on pages that actually have .stars (home)
if (starsContainer) {
  for (let i = 0; i < 200; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    // Random position
    star.style.top = Math.random() * 100 + "vh";
    star.style.left = Math.random() * 100 + "vw";

    // Random size
    const size = Math.random() * 3 + 1;
    star.style.width = size + "px";
    star.style.height = size + "px";

    // Random twinkle speed
    star.style.animationDuration = Math.random() * 3 + 2 + "s";

    // 👉 Link first 3 stars to our 3 stories
    if (i < stories.length) {
      star.dataset.storyIndex = i; // 0, 1, 2
      star.classList.add("special-star");
    }

    starsContainer.appendChild(star);
  }

  console.log("Starfield loaded");
}

// ========================
// POPUP LOGIC (HOME ONLY)
// ========================
const popup = document.getElementById("storyPopup");
const closeBtn = document.getElementById("closePopup");
const storyTitleEl = document.getElementById("storyTitle");
const storyTextEl = document.getElementById("storyText");

// Run popup logic only if these elements exist (home page)
if (popup && closeBtn && storyTitleEl && storyTextEl) {
  // When any star is clicked
  document.querySelectorAll(".star").forEach((star) => {
    star.addEventListener("click", () => {
      const index = star.dataset.storyIndex;

      if (index !== undefined) {
        // ⭐ star has a special story
        const story = stories[index];
        storyTitleEl.textContent = story.title;
        storyTextEl.textContent = story.text;
      } else {
        // ⭐ default generic story
        storyTitleEl.textContent = "A Family Star";
        storyTextEl.textContent =
          "This star holds a story still to be told. One day, a family will link their memories here and keep them shining for generations.";
      }

      popup.style.display = "flex";
    });
  });

  // Close popup
  closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
  });

  // Close when clicking outside
  popup.addEventListener("click", (e) => {
    if (e.target === popup) {
      popup.style.display = "none";
    }
  });
}

// ========================
// LOGIN POPUP ON HOME
// ========================
const loginPopup = document.getElementById("loginPopup");
const openLoginBtn = document.getElementById("openLogin");
const closeLoginBtn = document.getElementById("closeLogin");

if (openLoginBtn && loginPopup && closeLoginBtn) {
  // Open login popup
  openLoginBtn.addEventListener("click", () => {
    loginPopup.style.display = "flex";
  });

  // Close with X button
  closeLoginBtn.addEventListener("click", () => {
    loginPopup.style.display = "none";
  });

  // Close when clicking outside form
  loginPopup.addEventListener("click", (e) => {
    if (e.target === loginPopup) {
      loginPopup.style.display = "none";
    }
  });
}

// ========================
// HIGHLIGHT ACTIVE NAV LINK
// ========================
document.addEventListener("DOMContentLoaded", () => {
  const pageId = document.body.id;

  const map = {
    "page-home": "index.html",
    "page-dashboard": "dashboard.html",
    "page-add-story": "add-story.html",
    "page-my-stories": "my-stories.html",
    "page-login": "login.html",
    "page-signup": "signup.html",
    "page-family-tree": "family-tree.html",
    "page-star-map": "star-map.html"
  };

  const current = map[pageId];
  if (current) {
    const activeLink = document.querySelector(`a[href="${current}"]`);
    if (activeLink) {
      activeLink.classList.add("active");
    }
  }
});
