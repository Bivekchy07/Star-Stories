// ================================
// MULTI-STEP FORM LOGIC
// ================================
const steps = document.querySelectorAll(".form-step");
const stepIndicators = document.querySelectorAll(".step");

let currentStep = 1;

function showStep(step) {
  steps.forEach(s => s.classList.remove("active"));
  document.querySelector(`.form-step[data-step="${step}"]`).classList.add("active");

  // Update stepper UI
  stepIndicators.forEach(i => {
    i.classList.remove("active");
    i.classList.remove("completed");

    const num = Number(i.dataset.step);

    if (num === step) {
      i.classList.add("active");
    } else if (num < step) {
      i.classList.add("completed");
    }
  });

  currentStep = step;
}

// Next buttons
document.querySelectorAll(".next-step").forEach(btn => {
  btn.addEventListener("click", () => {
    if (currentStep < 5) {
      showStep(currentStep + 1);
    }
  });
});

// Previous buttons
document.querySelectorAll(".prev-step").forEach(btn => {
  btn.addEventListener("click", () => {
    if (currentStep > 1) {
      showStep(currentStep - 1);
    }
  });
});

// ================================
// REVIEW STEP (STEP 5)
// ================================
const form = document.getElementById("addStoryForm");

form.addEventListener("click", () => {
  if (currentStep === 5) {
    document.getElementById("reviewName").textContent =
      form.personName.value;

    document.getElementById("reviewRelationship").textContent =
      form.relationship.value;

    document.getElementById("reviewTitle").textContent =
      form.storyTitle.value;

    document.getElementById("reviewText").textContent =
      form.storyText.value;

    document.getElementById("reviewCoords").textContent =
      `${form.starX.value}, ${form.starY.value}`;

    document.getElementById("reviewFamily").textContent =
      form.familyGroup.value;

    document.getElementById("reviewVisibility").textContent =
      form.visibility.value;

    document.getElementById("reviewTribute").textContent =
      form.tribute.value || "(None)";
  }
});

// ================================
// SUBMIT STORY (PROTOTYPE)
// ================================
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Build a story object from the form fields
  const newStory = {
    personName: form.personName.value,
    relationship: form.relationship.value,
    storyTitle: form.storyTitle.value,
    storyText: form.storyText.value,
    starX: form.starX.value,
    starY: form.starY.value,
    familyGroup: form.familyGroup.value,
    visibility: form.visibility.value,
    tribute: form.tribute.value
  };

  // Load existing stories from localStorage
  const existing = JSON.parse(localStorage.getItem("starStories") || "[]");

  // Add the new one
  existing.push(newStory);

  // Save back to localStorage
  localStorage.setItem("starStories", JSON.stringify(existing));

  alert("Star Map can now show the star).");

  // Go to My Family Stories page
  window.location.href = "my-stories.html";
});

// ============================
// MAP PICKER LOGIC (Step 3)
// ============================
document.addEventListener("DOMContentLoaded", () => {
  const mapPicker = document.getElementById("mapPicker");
  const mapPickerStar = document.getElementById("mapPickerStar");
  const starXInput = document.getElementById("starX");
  const starYInput = document.getElementById("starY");

  // Only run on the Add Story page
  if (mapPicker && mapPickerStar && starXInput && starYInput) {
    mapPicker.addEventListener("click", (e) => {
      const rect = mapPicker.getBoundingClientRect();

      // Get X/Y inside the box in pixels
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Move the visible star dot
      mapPickerStar.style.left = `${x}px`;
      mapPickerStar.style.top = `${y}px`;
      mapPickerStar.style.display = "block";

      // Save coordinates into the inputs (so they go into localStorage later)
      starXInput.value = Math.round(x);
      starYInput.value = Math.round(y);

      console.log("Star position picked:", x, y);
    });
  }
});

