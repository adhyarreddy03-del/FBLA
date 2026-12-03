// ==========================================================
// SIMPLE JAVASCRIPT FOR EXPLORE RALEIGH
// Only 3 short functions that are easy to read and explain!
// ==========================================================

// 1. FILTER PLACES BY CATEGORY
// Runs when the user clicks "All Places", "Museums", "Parks & Art", or "Sports & Fun"
function filterPlaces(category, clickedButton) {
  // Highlight the button that was clicked
  let buttons = document.querySelectorAll(".filter-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  clickedButton.classList.add("active");

  // Show or hide each place card based on its data-category attribute
  let cards = document.querySelectorAll(".place-card");
  for (let i = 0; i < cards.length; i++) {
    let cardCategory = cards[i].dataset.category;

    if (category === "all" || cardCategory === category) {
      cards[i].classList.remove("hidden");
    } else {
      cards[i].classList.add("hidden");
    }
  }
}

// 2. SWITCH SEASONAL EVENTS
// Runs when the user clicks "Spring", "Summer", "Fall", or "Winter"
function showSeason(season, clickedButton) {
  // Update active button style
  let buttons = document.querySelectorAll(".season-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  clickedButton.classList.add("active");

  // Find the box where we display the events
  let box = document.getElementById("season-box");

  if (season === "spring") {
    box.innerHTML =
      "<h3>Spring in Raleigh</h3>" +
      "<p><strong>Art in Bloom:</strong> Floral designers display flower art next to paintings at NCMA.</p>" +
      "<p><strong>NC 'Cuegrass Festival:</strong> Live bluegrass music and local barbecue downtown.</p>";
  } else if (season === "summer") {
    box.innerHTML =
      "<h3>Summer in Raleigh</h3>" +
      "<p><strong>Outdoor Movies at NCMA:</strong> Watch family movies under the stars in the art park.</p>" +
      "<p><strong>Sunflower Walks at Dix Park:</strong> Walk through bright yellow sunflower fields in July.</p>";
  } else if (season === "fall") {
    box.innerHTML =
      "<h3>Fall in Raleigh</h3>" +
      "<p><strong>North Carolina State Fair:</strong> 11 days of rides, farm exhibits, and fair food every October.</p>" +
      "<p><strong>International Bluegrass Festival:</strong> Free street concerts all across Downtown Raleigh.</p>";
  } else {
    box.innerHTML =
      "<h3>Winter &amp; Holidays in Raleigh</h3>" +
      "<p><strong>NC Chinese Lantern Festival:</strong> Thousands of glowing handmade lanterns near Raleigh.</p>" +
      "<p><strong>First Night Giant Acorn Drop:</strong> Celebrate New Year's Eve with music and a giant copper acorn.</p>";
  }
}

// 3. BUILD A 1-DAY TRIP PLAN
// Runs when the user clicks "Show My Plan"
function makeTripPlan() {
  let choice = document.getElementById("trip-type").value;
  let resultBox = document.getElementById("trip-result");

  if (choice === "family") {
    resultBox.innerHTML =
      "<h3>Family 1-Day Raleigh Plan</h3>" +
      "<p><strong>Morning:</strong> See dinosaur skeletons at the free NC Museum of Natural Sciences.</p>" +
      "<p><strong>Lunch:</strong> Pick everyone's favorite meal at Morgan Street Food Hall.</p>" +
      "<p><strong>Afternoon:</strong> Ride the carousel and train at Pullen Park, then grab Two Roosters ice cream!</p>";
  } else if (choice === "arts") {
    resultBox.innerHTML =
      "<h3>Art &amp; Park Lover 1-Day Plan</h3>" +
      "<p><strong>Morning:</strong> Walk the 164-acre trails and outdoor sculptures at NC Museum of Art.</p>" +
      "<p><strong>Lunch:</strong> Enjoy local southern food in Downtown Raleigh.</p>" +
      "<p><strong>Afternoon:</strong> Visit downtown art galleries or stay for the First Friday Art Walk!</p>";
  } else {
    resultBox.innerHTML =
      "<h3>Food &amp; Downtown Explorer Plan</h3>" +
      "<p><strong>Morning:</strong> Stroll historic oak-lined streets in Historic Oakwood.</p>" +
      "<p><strong>Lunch:</strong> Try authentic NC pit-cooked barbecue at The Pit.</p>" +
      "<p><strong>Evening:</strong> Explore Fayetteville Street and cheer on a Hurricanes game or concert!</p>";
  }
}
