// Select all tutorial elements on the page
const tutorials = document.querySelectorAll(".tutorial");

// Select the search input element
const searchInput = document.getElementById("search");

// Select the element that will display the count of visible tutorials
const countDisplay = document.getElementById("tutorialCount");


// -------------------------
// Function: updateCount
// Updates the tutorial count display based on currently visible tutorials
// -------------------------
function updateCount() {

  // If there is no countDisplay element, do nothing
  if (!countDisplay) return;

  // Convert NodeList to array and filter tutorials that are not hidden
  const visible = [...tutorials].filter(t => !t.classList.contains("hidden"));

  // Update the countDisplay element with the number of visible tutorials
  countDisplay.textContent = visible.length + " tutorials found";

}


// -------------------------
// Function: showAll
// Shows all tutorials and updates the count
// -------------------------
function showAll() {

  // Remove the "hidden" class from all tutorials to make them visible
  tutorials.forEach(t => t.classList.remove("hidden"));

  // Update the visible tutorial count
  updateCount();

}


// -------------------------
// Function: filterCategory
// Hides tutorials that don't match the selected category
// -------------------------
function filterCategory(category) {

  tutorials.forEach(t => {

    // Check the tutorial's data-category attribute
    if (t.dataset.category === category) {
      // If it matches, show it
      t.classList.remove("hidden");
    } else {
      // Otherwise, hide it
      t.classList.add("hidden");
    }

  });

  // Update the visible tutorial count
  updateCount();

}


// -------------------------
// Navbar button click handling
// -------------------------
document.querySelectorAll(".navBtn").forEach(btn => {

  btn.addEventListener("click", e => {

    e.preventDefault(); // Prevent default link behavior

    // Remove the "active" class from all nav buttons
    document.querySelectorAll(".navBtn")
      .forEach(b => b.classList.remove("active"));

    // Add the "active" class to the clicked button
    btn.classList.add("active");

    // Filter tutorials based on the clicked button's category
    filterCategory(btn.dataset.filter);

  });

});


// -------------------------
// Search functionality
// -------------------------
searchInput?.addEventListener("keyup", () => {

  // Get the current search value, converted to lowercase
  const filter = searchInput.value.toLowerCase();

  tutorials.forEach(t => {

    // Get all text inside the tutorial and convert to lowercase
    const text = t.innerText.toLowerCase();

    // Show tutorial if it includes the search text, otherwise hide it
    if (text.includes(filter)) {
      t.classList.remove("hidden");
    } else {
      t.classList.add("hidden");
    }

  });

  // Update the visible tutorial count
  updateCount();

});


// -------------------------
// Clear search button
// -------------------------
document.getElementById("clearSearch")?.addEventListener("click", () => {

  // Clear the search input
  searchInput.value = "";

  // Show all tutorials after clearing search
  showAll();

});


// -------------------------
// Collapsible tutorials
// Makes tutorial content expand/collapse when clicking the title
// -------------------------
tutorials.forEach(t => {

  const title = t.querySelector("h3"); // Select the tutorial title

  title.addEventListener("click", () => {

    // Toggle the "open" class to show/hide steps and ingredients
    t.classList.toggle("open");

  });

});


// -------------------------
// Hide empty ingredients sections for food tutorials
// -------------------------
tutorials.forEach(t => {

  // Only apply to tutorials categorized as "food"
  if (t.dataset.category === "food") {

    const ingredients = t.querySelector(".ingredients");

    // If the ingredients element exists but has no children, hide it
    if (ingredients && ingredients.children.length === 0) {
      ingredients.style.display = "none";
    }

  }

});


// Update count on page load
updateCount();
