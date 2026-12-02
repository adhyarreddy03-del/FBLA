// GotToGoTo Raleigh - Simple & Friendly JavaScript
// Designed to be easy for a 7th grader to read, understand, and explain

document.addEventListener('DOMContentLoaded', () => {
  const data = window.RALEIGH_DATA;
  if (!data) {
    console.error("Raleigh data was not found.");
    return;
  }

  // Current page state
  let currentAboutTab = 'oaks';
  let currentAttractionCategory = 'all';
  let currentHotelCategory = 'all';
  let currentSeasonKey = 'spring';
  let raleighMap = null;
  let mapMarkers = [];

  // ==========================================
  // 1. MOBILE MENU TOGGLE
  // ==========================================
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      mobileNav.classList.toggle('hidden');
    });
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileNav.classList.add('hidden'));
    });
  }

  // ==========================================
  // 1B. ABOUT RALEIGH TABS (CITY OF OAKS & MORE)
  // ==========================================
  const aboutButtons = document.querySelectorAll('.about-tab-btn');
  const aboutContentBox = document.getElementById('aboutTabContent');

  function renderAboutTab(tabKey) {
    currentAboutTab = tabKey;
    if (!aboutContentBox || !data.about || !data.about[tabKey]) return;

    const info = data.about[tabKey];
    aboutContentBox.innerHTML = `
      <div class="bg-[#FAF8F5] rounded-xl border border-stone-200 p-6 sm:p-8">
        <div class="max-w-3xl">
          <span class="text-[11px] font-bold uppercase tracking-wider text-[#B96D24]">
            ${info.badge}
          </span>
          <h3 class="heading-font text-2xl sm:text-3xl font-bold text-[#132A3E] mt-1">
            ${info.title}
          </h3>
          <p class="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
            ${info.summary}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          ${info.cards.map(card => `
            <div class="bg-white p-5 rounded-lg border border-stone-200">
              <div class="text-xs font-bold text-[#234E3C] mb-2">
                ${card.icon}
              </div>
              <h4 class="heading-font font-bold text-base text-stone-900">${card.heading}</h4>
              <p class="text-xs text-stone-600 mt-1.5 leading-relaxed">${card.text}</p>
            </div>
          `).join('')}
        </div>

        <div class="mt-6 p-4 bg-white border-l-4 border-[#B96D24] border border-stone-200 rounded-r-lg text-xs text-stone-700">
          <strong class="text-[#132A3E]">Did You Know?</strong> ${info.funFact}
        </div>
      </div>
    `;
  }

  aboutButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      aboutButtons.forEach(b => {
        b.classList.remove('bg-[#132A3E]', 'text-white');
        b.classList.add('bg-stone-100', 'text-stone-700');
      });
      btn.classList.remove('bg-stone-100', 'text-stone-700');
      btn.classList.add('bg-[#132A3E]', 'text-white');

      renderAboutTab(btn.dataset.about);
    });
  });

  renderAboutTab('oaks');

  // ==========================================
  // 2. ATTRACTIONS & THINGS TO DO
  // ==========================================
  const attractionsGrid = document.getElementById('attractionsGrid');
  const attractionSearch = document.getElementById('attractionSearch');
  const attractionButtons = document.querySelectorAll('.attraction-filter-btn');

  function renderAttractions() {
    if (!attractionsGrid) return;
    const query = (attractionSearch ? attractionSearch.value : '').toLowerCase().trim();

    const filtered = data.attractions.filter(item => {
      const matchCat = currentAttractionCategory === 'all' || item.category === currentAttractionCategory;
      const matchText = !query || item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query) || item.location.toLowerCase().includes(query);
      return matchCat && matchText;
    });

    if (filtered.length === 0) {
      attractionsGrid.innerHTML = `
        <div class="col-span-full text-center py-12 bg-white rounded-xl border border-stone-200">
          <h4 class="heading-font font-bold text-stone-800 text-base">No attractions found</h4>
          <p class="text-xs text-stone-500 mt-1">Try another search term or select "All Sights".</p>
        </div>
      `;
      return;
    }

    attractionsGrid.innerHTML = filtered.map(item => `
      <div class="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm card-hover-effect flex flex-col">
        <div class="relative h-44 overflow-hidden bg-stone-100">
          <img src="${item.image}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover"/>
          <span class="absolute top-3 left-3 px-2.5 py-0.5 text-[11px] font-semibold rounded bg-[#132A3E]/90 text-white">
            ${item.categoryLabel}
          </span>
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 text-[11px] text-stone-500 mb-1">
              <span>${item.location}</span>
              <span class="font-semibold text-[#234E3C] shrink-0">${item.admission}</span>
            </div>
            <h3 class="heading-font font-bold text-lg text-stone-900 leading-snug">
              ${item.name}
            </h3>
            <p class="text-xs text-stone-600 mt-2 leading-relaxed">
              ${item.desc}
            </p>
          </div>
          <div class="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
            <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-[#132A3E] hover:underline">
              Official Website &rarr;
            </a>
            ${item.coords ? `
              <button onclick="window.zoomToMapSpot(${item.coords[0]}, ${item.coords[1]})" class="px-2.5 py-1 text-[11px] font-semibold bg-stone-100 hover:bg-stone-200 text-stone-700 rounded border border-stone-200 transition">
                Show on Map
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `).join('');
  }

  if (attractionSearch) {
    attractionSearch.addEventListener('input', renderAttractions);
  }

  attractionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      attractionButtons.forEach(b => {
        b.classList.remove('bg-[#132A3E]', 'text-white');
        b.classList.add('bg-stone-100', 'text-stone-700', 'border', 'border-stone-200');
      });
      btn.classList.remove('bg-stone-100', 'text-stone-700', 'border', 'border-stone-200');
      btn.classList.add('bg-[#132A3E]', 'text-white');

      currentAttractionCategory = btn.dataset.category || 'all';
      renderAttractions();
    });
  });

  renderAttractions();

  // ==========================================
  // 3. WHERE TO STAY (HOTELS & NEIGHBORHOODS)
  // ==========================================
  const hotelsGrid = document.getElementById('hotelsGrid');
  const hotelButtons = document.querySelectorAll('.hotel-filter-btn');

  function renderHotels() {
    if (!hotelsGrid) return;

    if (currentHotelCategory === 'neighborhoods') {
      hotelsGrid.innerHTML = data.neighborhoods.map(n => `
        <div class="bg-[#FAF8F5] rounded-xl border border-stone-200 p-6 card-hover-effect">
          <div class="text-[11px] font-bold uppercase tracking-wider text-[#B96D24] mb-1">
            ${n.vibe}
          </div>
          <h4 class="heading-font font-bold text-lg text-stone-900">${n.name}</h4>
          <p class="text-xs text-stone-600 mt-2 leading-relaxed">${n.desc}</p>
          <div class="mt-3 pt-3 border-t border-stone-200 text-xs">
            <strong class="text-stone-800">Best For:</strong> <span class="text-stone-600">${n.bestFor}</span>
          </div>
          <a href="${n.url}" target="_blank" rel="noopener noreferrer" class="mt-4 inline-block text-xs font-bold text-[#132A3E] hover:underline">
            Explore Neighborhood Guide &rarr;
          </a>
        </div>
      `).join('');
      return;
    }

    const filteredHotels = data.hotels.filter(h => {
      return currentHotelCategory === 'all' || h.category === currentHotelCategory;
    });

    hotelsGrid.innerHTML = filteredHotels.map(h => `
      <div class="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm card-hover-effect flex flex-col">
        <div class="relative h-44 overflow-hidden bg-stone-100">
          <img src="${h.image}" alt="${h.name}" loading="lazy" class="w-full h-full object-cover"/>
          <span class="absolute top-3 left-3 px-2.5 py-0.5 text-[11px] font-semibold rounded bg-[#132A3E]/90 text-white">
            ${h.categoryLabel}
          </span>
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 text-[11px] text-stone-500 mb-1">
              <span>${h.address}</span>
            </div>
            <h4 class="heading-font font-bold text-base text-stone-900 leading-snug">
              ${h.name}
            </h4>
            <span class="inline-block text-[11px] font-semibold text-[#234E3C] mt-1">${h.badge}</span>
            <p class="text-xs text-stone-600 mt-2 leading-relaxed">
              ${h.description}
            </p>
          </div>
          <div class="mt-4 pt-3 border-t border-stone-100">
            <a href="${h.url}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-[#132A3E] hover:underline">
              View Hotel Website &rarr;
            </a>
          </div>
        </div>
      </div>
    `).join('');
  }

  hotelButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      hotelButtons.forEach(b => {
        b.classList.remove('bg-[#132A3E]', 'text-white');
        b.classList.add('bg-stone-100', 'text-stone-700', 'border', 'border-stone-200');
      });
      btn.classList.remove('bg-stone-100', 'text-stone-700', 'border', 'border-stone-200');
      btn.classList.add('bg-[#132A3E]', 'text-white');

      currentHotelCategory = btn.dataset.category || 'all';
      renderHotels();
    });
  });

  renderHotels();

  // ==========================================
  // 4. SEASONAL EVENTS CALENDAR (52 WEEKS)
  // ==========================================
  const seasonButtons = document.querySelectorAll('.season-tab-btn');
  const seasonDisplay = document.getElementById('seasonWeeksDisplay');
  const seasonHeader = document.getElementById('seasonHeaderTitle');
  const seasonTagline = document.getElementById('seasonTaglineText');

  function renderSeason(seasonKey) {
    currentSeasonKey = seasonKey;
    const seasonData = data.seasons[seasonKey];
    if (!seasonData || !seasonDisplay) return;

    if (seasonHeader) seasonHeader.textContent = `${seasonData.name} in Raleigh (${seasonData.months})`;
    if (seasonTagline) seasonTagline.textContent = seasonData.tagline;

    seasonDisplay.innerHTML = seasonData.weeks.map(w => `
      <div class="p-3.5 bg-[#FAF8F5] rounded-lg border border-stone-200 flex items-start gap-3">
        <span class="px-2 py-1 rounded bg-white text-[#132A3E] font-bold text-[11px] whitespace-nowrap border border-stone-200">
          ${w.week}
        </span>
        <p class="text-xs text-stone-700 leading-relaxed mt-0.5">
          ${w.event}
        </p>
      </div>
    `).join('');
  }

  seasonButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      seasonButtons.forEach(b => {
        b.classList.remove('bg-[#132A3E]', 'text-white');
        b.classList.add('bg-stone-100', 'text-stone-700', 'border', 'border-stone-200');
      });
      btn.classList.remove('bg-stone-100', 'text-stone-700', 'border', 'border-stone-200');
      btn.classList.add('bg-[#132A3E]', 'text-white');

      renderSeason(btn.dataset.season);
    });
  });

  renderSeason('spring');

  // ==========================================
  // 5. 1-DAY TRIP PLANNER (WITH ACCESSIBILITY CRITERIA)
  // ==========================================
  const planBtn = document.getElementById('generateItineraryBtn');
  const itineraryBox = document.getElementById('itineraryResult');

  if (planBtn && itineraryBox) {
    planBtn.addEventListener('click', () => {
      const traveler = document.getElementById('tripTravelerSelect').value;
      const duration = document.getElementById('tripDurationSelect').value;
      const accessibilityEl = document.getElementById('tripAccessibilitySelect');
      const accessibility = accessibilityEl ? accessibilityEl.value : 'standard';

      const accessibilityLabels = {
        standard: "Standard Access",
        mobility: "Wheelchair & Mobility Accessible",
        sensory: "Sensory-Friendly Pacing",
        vision_hearing: "Vision & Hearing Support"
      };

      let morning, lunch, afternoon, evening;

      if (accessibility === 'mobility') {
        if (traveler === 'arts') {
          morning = {
            time: "9:30 AM",
            title: "North Carolina Museum of Art (NCMA) — Accessible Galleries & Paved Trails",
            desc: "Flat, step-free museum entrances, spacious elevators, complimentary wheelchairs at the welcome desk, and smooth paved paths in the outdoor Museum Park.",
            accessNote: "Step-free entry, paved loops, ADA drop-off at main plaza, and accessible restrooms."
          };
          lunch = {
            time: "12:30 PM",
            title: "Transfer Co. Food Hall (Ground-Level Courtyard)",
            desc: "Single-level historic warehouse floor with wide aisles between food stalls, barrier-free patio seating, and nearby accessible street parking.",
            accessNote: "Zero-step entry and wide seating pathways throughout main hall."
          };
          afternoon = {
            time: "2:30 PM",
            title: "Artspace & CAM Raleigh (Warehouse District)",
            desc: "Street-level studio access and elevator-equipped galleries showcasing contemporary art and local working artists.",
            accessNote: "ADA ramp entrance and accessible restrooms on site."
          };
          evening = {
            time: "7:00 PM",
            title: "Martin Marietta Center for the Performing Arts",
            desc: "Enjoy Carolina Ballet or NC Symphony with dedicated companion and wheelchair seating, valet drop-off, and elevator access to all tiers.",
            accessNote: "Full ADA seating, elevators, and accessible drop-off zone on Fayetteville St."
          };
        } else if (traveler === 'sports') {
          morning = {
            time: "9:00 AM",
            title: "Lake Johnson Paved Greenway Loop & Waterfront Deck",
            desc: "Enjoy Lake Johnson's wide, smooth, paved greenway path and accessible wooden overlook pier right on the water.",
            accessNote: "Accessible parking near Waterfront Center, paved path, and ADA restrooms."
          };
          lunch = {
            time: "12:00 PM",
            title: "Morgan Street Food Hall",
            desc: "Wide indoor walkways, ground-floor table seating, and plenty of choices from tacos to burgers and rolled ice cream.",
            accessNote: "Ground-floor entrance with automatic doors and flat concrete floor."
          };
          afternoon = {
            time: "2:00 PM",
            title: "Pullen Park (Accessible Carousel & Miniature Train)",
            desc: "Paved lakeside walkways, shaded picnic shelters, and an accessible chariot/platform on the historic 1911 carousel and C.P. Huntington train.",
            accessNote: "ADA-accessible boat dock, carousel ramp, and flat paved park loops."
          };
          evening = {
            time: "6:30 PM",
            title: "Lenovo Center — Carolina Hurricanes NHL Game",
            desc: "Cheer on the Hurricanes with designated accessible parking near the gates, elevator concourses, and wheelchair-friendly sightline seating.",
            accessNote: "ADA concourse elevators, accessible seating sections, and family restrooms."
          };
        } else if (traveler === 'food') {
          morning = {
            time: "9:30 AM",
            title: "Black & White Coffee Roasters & Videri Chocolate",
            desc: "Start with single-origin coffee and a flat, ground-floor self-guided tour of the Videri Chocolate Factory in the Warehouse District.",
            accessNote: "Step-free ground-level entry and spacious aisles."
          };
          lunch = {
            time: "12:00 PM",
            title: "The Pit Authentic Barbecue",
            desc: "Savor authentic NC pit-cooked barbecue and hushpuppies in a spacious, street-level dining room with elevator access to private rooms.",
            accessNote: "Step-free main dining entrance and ADA restrooms."
          };
          afternoon = {
            time: "2:00 PM",
            title: "NC Museum of History / Capitol Grounds Paved Walk",
            desc: "Roll smoothly along the paved walkways of historic Capitol Square surrounded by century-old oak trees and monuments.",
            accessNote: "Smooth paved sidewalks, curb cuts at every corner, and accessible museum elevators."
          };
          evening = {
            time: "5:30 PM",
            title: "Two Roosters Ice Cream (Person Street)",
            desc: "Enjoy locally churned ice cream with easy sidewalk-level patio seating in a welcoming neighborhood setting.",
            accessNote: "Level sidewalk entrance and accessible outdoor seating."
          };
        } else {
          morning = {
            time: "9:00 AM",
            title: "NC Museum of Natural Sciences (Full Elevator & Ramp Access)",
            desc: "Explore towering dinosaur fossils, the living conservatory, and interactive science labs across 4 floors connected by spacious elevators.",
            accessNote: "Free wheelchair loans, flat galleries, and accessible family restrooms on every floor."
          };
          lunch = {
            time: "12:00 PM",
            title: "Morgan Street Food Hall",
            desc: "Easy street-level entry with wide pathways and diverse kid-friendly stalls under one roof.",
            accessNote: "Step-free access and wide dining aisles."
          };
          afternoon = {
            time: "2:00 PM",
            title: "Marbles Kids Museum & Pullen Park Paved Loop",
            desc: "Every play exhibit at Marbles features wide turnarounds and elevators, followed by a gentle paved stroll at Pullen Park.",
            accessNote: "Stroller & wheelchair friendly throughout, plus accessible carousel boarding."
          };
          evening = {
            time: "5:30 PM",
            title: "Transfer Co. Courtyard Dinner & Treats",
            desc: "Relax on the flat outdoor courtyard for bagels, empanadas, and locally crafted sodas.",
            accessNote: "Zero-step indoor/outdoor seating and ADA restrooms."
          };
        }
      } else if (accessibility === 'sensory') {
        morning = {
          time: "9:00 AM",
          title: traveler === 'arts' ? "NCMA Morning Quiet Hours & Open Meadow Trails" : "NC Museum of Natural Sciences (Early Calm Morning Visit)",
          desc: "Arrive right at opening when foot traffic is lowest. Wide, uncrowded galleries and peaceful sunlit spaces make exploring comfortable and relaxed.",
          accessNote: "Sensory-friendly tip: Quiet corner benches available on every floor; bring noise-reducing headphones if desired."
        };
        lunch = {
          time: "11:45 AM",
          title: "Early Lunch at Transfer Co. Outdoor Courtyard (Pre-Rush)",
          desc: "Dine just before the noon lunch crowd in the open-air courtyard, avoiding loud indoor echoes while enjoying local food options.",
          accessNote: "Sensory-friendly tip: Outdoor shaded tables offer fresh air and lower noise levels."
        };
        afternoon = {
          time: "2:00 PM",
          title: traveler === 'sports' ? "William B. Umstead State Park Quiet Forest Trail" : "JC Raulston Arboretum or Historic Oakwood Quiet Stroll",
          desc: "Enjoy calm, nature-filled walking paths beneath tall oak trees away from city sirens and busy traffic.",
          accessNote: "Sensory-friendly tip: Peaceful outdoor scenery with shaded benches for breaks anytime."
        };
        evening = {
          time: "5:00 PM",
          title: "Two Roosters Ice Cream Patio",
          desc: "End the day with handcrafted NC ice cream at a calm outdoor neighborhood bench.",
          accessNote: "Sensory-friendly tip: Order ahead or choose outdoor seating for a relaxed pace."
        };
      } else if (accessibility === 'vision_hearing') {
        morning = {
          time: "9:30 AM",
          title: "NC Museum of Natural Sciences (Tactile Exhibits & Visual Guides)",
          desc: "Features touchable fossil models, high-contrast exhibit signage, captioned theater shows, and rich audio descriptions.",
          accessNote: "Access support: Tactile specimens, descriptive audio guides, and captioned Daily Planet presentations."
        };
        lunch = {
          time: "12:15 PM",
          title: "The Pit Authentic Barbecue (Well-Lit Table Seating)",
          desc: "Seated table service with printed menus and attentive staff rather than crowded ordering counters.",
          accessNote: "Access support: Seated service makes ordering easy and comfortable."
        };
        afternoon = {
          time: "2:30 PM",
          title: "North Carolina Museum of Art (NCMA Audio & Touch Tours)",
          desc: "Listen to guided audio commentary through the NCMA mobile guide or explore large-scale outdoor sculptures up close.",
          accessNote: "Access support: Audio description tours and large-print gallery maps available at the desk."
        };
        evening = {
          time: "7:00 PM",
          title: "Martin Marietta Center (Assisted Listening & Captioned Shows)",
          desc: "Experience live performances with free assistive listening devices, ASL-interpreted dates, and open-captioned performances.",
          accessNote: "Access support: Assistive listening receivers and high-contrast aisle lighting."
        };
      } else {
        if (traveler === 'family') {
          morning = {
            time: "9:00 AM",
            title: "NC Museum of Natural Sciences & Marbles",
            desc: "Explore genuine dinosaur skeletons, the living butterfly conservatory, and interactive kid exhibits in Downtown Raleigh (Free Admission)."
          };
          lunch = {
            time: "12:00 PM",
            title: "Morgan Street Food Hall",
            desc: "Head over to the Warehouse District where everyone can pick their favorite: wood-fired pizza, artisan burgers, tacos, or rolled ice cream."
          };
          afternoon = {
            time: "2:00 PM",
            title: "Pullen Park & Carousel",
            desc: "Ride the historic 1911 carousel, take a ride on the miniature C.P. Huntington train, and rent pedal boats on Lake Howell."
          };
          evening = {
            time: "5:30 PM",
            title: "Two Roosters Ice Cream & Family Walk",
            desc: "Enjoy fresh handcrafted ice cream in house-made waffle cones while strolling through the historic Five Points neighborhood."
          };
        } else if (traveler === 'arts') {
          morning = {
            time: "9:30 AM",
            title: "North Carolina Museum of Art (NCMA) & Art Park",
            desc: "Tour classical European and modern art galleries, then stroll through the 164-acre outdoor sculpture park along paved greenway trails."
          };
          lunch = {
            time: "12:30 PM",
            title: "Transfer Co. Food Hall",
            desc: "Enjoy fresh coastal empanadas, gourmet bagels, and artisan sodas in a beautifully restored historic brick garage."
          };
          afternoon = {
            time: "2:30 PM",
            title: "Artspace & CAM Raleigh",
            desc: "Explore contemporary galleries and watch local painters, sculptors, and printmakers work in open studios in the Warehouse District."
          };
          evening = {
            time: "7:00 PM",
            title: "Live Symphony or Ballet at Martin Marietta Center",
            desc: "Take in an evening performance by the Carolina Ballet or the North Carolina Symphony in downtown Raleigh."
          };
        } else if (traveler === 'food') {
          morning = {
            time: "9:00 AM",
            title: "Black & White Coffee Roasters & Videri Chocolate",
            desc: "Begin your morning with world-class specialty coffee and take a free self-guided tour of the artisan chocolate factory."
          };
          lunch = {
            time: "12:00 PM",
            title: "The Pit Authentic Barbecue",
            desc: "Feast on whole-hog pit-cooked pulled pork, crispy hushpuppies, Brunswick stew, and authentic vinegar BBQ sauces."
          };
          afternoon = {
            time: "2:30 PM",
            title: "Historic Oakwood Victorian Walking Tour",
            desc: "Stroll beneath towering oaks and view grand 19th-century Victorian homes, cottages, and neighborhood gardens."
          };
          evening = {
            time: "6:00 PM",
            title: "Beasley’s Chicken + Honey",
            desc: "Savor crispy southern fried chicken with raw honey drizzle, scratch-made buttermilk biscuits, and creamy mac and cheese."
          };
        } else {
          morning = {
            time: "8:30 AM",
            title: "William B. Umstead State Park Hike",
            desc: "Hike through tranquil oak-hickory forests and cross stone bridges on the scenic Sal's Branch Trail."
          };
          lunch = {
            time: "12:00 PM",
            title: "The Roast Grill Hot Weiners",
            desc: "Enjoy classic char-grilled hot dogs with homemade Greek chili at Raleigh's famous 1940s vintage diner."
          };
          afternoon = {
            time: "2:30 PM",
            title: "Lake Johnson Kayak & Boardwalk Walk",
            desc: "Rent a kayak or stroll the scenic wooden bridge spanning across beautiful Lake Johnson."
          };
          evening = {
            time: "6:30 PM",
            title: "Carolina Hurricanes NHL Game at Lenovo Center",
            desc: "Join 19,000 cheering fans for high-speed pro hockey and experience the post-game celebration."
          };
        }
      }

      let stops = [
        morning,
        { ...lunch, title: `Lunch: ${lunch.title}` },
        afternoon,
        { ...evening, title: `Evening: ${evening.title}` }
      ];

      if (duration.includes("Quick")) {
        stops = stops.slice(0, 2);
      } else if (duration.includes("Half")) {
        stops = stops.slice(0, 3);
      }

      itineraryBox.classList.remove('hidden');
      itineraryBox.innerHTML = `
        <div id="printableItinerary" class="bg-white rounded-xl border border-stone-300 p-6 sm:p-8 shadow-sm mt-6">
          <div class="flex flex-wrap items-center justify-between pb-4 border-b border-stone-200 gap-3">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-[#234E3C]">
                Custom Raleigh Itinerary
              </span>
              <h4 class="heading-font text-xl sm:text-2xl font-bold text-[#132A3E] mt-0.5">
                Your Custom Raleigh Day Trip
              </h4>
              <p class="text-xs text-stone-500 mt-0.5">
                Style: <strong>${traveler.toUpperCase()}</strong> &bull; Duration: <strong>${duration}</strong> &bull; Access: <strong>${accessibilityLabels[accessibility]}</strong>
              </p>
            </div>
            <button onclick="window.print()" class="px-4 py-2 bg-[#132A3E] text-white font-semibold text-xs rounded-lg hover:bg-[#1E3F5C] transition">
              Print / Save PDF
            </button>
          </div>

          <div class="space-y-3 my-6">
            ${stops.map(stop => `
              <div class="p-4 bg-[#FAF8F5] rounded-lg border border-stone-200 flex items-start gap-3 text-xs">
                <span class="font-bold text-[#132A3E] bg-white px-2.5 py-1 rounded border border-stone-300 whitespace-nowrap">${stop.time}</span>
                <div>
                  <h5 class="font-bold text-stone-900 text-sm">${stop.title}</h5>
                  <p class="text-stone-600 mt-1 leading-relaxed">${stop.desc}</p>
                  ${stop.accessNote ? `
                    <p class="text-[11px] font-semibold text-[#234E3C] bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded mt-2 inline-block">
                      Accessibility: ${stop.accessNote}
                    </p>
                  ` : ''}
                </div>
              </div>
            `).join('')}
          </div>

          <div class="p-3 bg-stone-50 rounded-lg text-center text-xs text-stone-600 border border-stone-200">
            ${accessibility !== 'standard'
              ? 'Accessibility Note: GoRaleigh city buses are 100% wheelchair-accessible and free to ride across Raleigh.'
              : 'Transit Tip: Most downtown attractions are within a 10-minute walk or a quick ride on free GoRaleigh transit loops.'}
          </div>
        </div>
      `;

      itineraryBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  // ==========================================
  // 6. INTERACTIVE RALEIGH MAP (ESRI STREET MAP + FALLBACK)
  // ==========================================
  initRaleighMap();

  function initRaleighMap() {
    const mapContainer = document.getElementById('raleighMap');
    if (!mapContainer) return;

    if (typeof L === 'undefined') {
      showMapFallback(mapContainer);
      return;
    }

    try {
      const downtownRaleigh = [35.7796, -78.6382];

      raleighMap = L.map('raleighMap', {
        center: downtownRaleigh,
        zoom: 12,
        scrollWheelZoom: false
      });

      const esriStreetLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, HERE, Garmin, OpenStreetMap contributors',
        maxZoom: 19
      });

      const esriTopoLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 19
      });

      let switchedToBackup = false;
      let tileErrorCount = 0;

      esriStreetLayer.on('tileerror', () => {
        tileErrorCount += 1;
        if (!switchedToBackup && tileErrorCount >= 4) {
          switchedToBackup = true;
          raleighMap.removeLayer(esriStreetLayer);
          esriTopoLayer.addTo(raleighMap);
        }
      });

      esriTopoLayer.on('tileerror', () => {
        if (switchedToBackup) {
          tileErrorCount += 1;
          if (tileErrorCount >= 10) {
            showMapFallback(mapContainer);
          }
        }
      });

      esriStreetLayer.addTo(raleighMap);

      const categoryPinStyle = {
        museums:  { code: 'M', bg: '#132A3E' },
        arts:     { code: 'A', bg: '#234E3C' },
        concerts: { code: 'C', bg: '#7C2D12' },
        sports:   { code: 'S', bg: '#991B1B' },
        events:   { code: 'E', bg: '#B96D24' }
      };

      data.attractions.forEach(item => {
        if (!item.coords) return;

        const style = categoryPinStyle[item.category] || { code: 'R', bg: '#132A3E' };
        const pinHtml = `<div class="custom-map-marker" style="background-color: ${style.bg};" title="${item.name}">${style.code}</div>`;
        const pinIcon = L.divIcon({
          html: pinHtml,
          className: 'custom-pin',
          iconSize: [34, 34],
          iconAnchor: [17, 17],
          popupAnchor: [0, -18]
        });

        const marker = L.marker(item.coords, { icon: pinIcon }).addTo(raleighMap);

        const popupHtml = `
          <div style="padding: 4px; min-width: 200px; max-width: 240px; font-family: 'DM Sans', sans-serif;">
            <span style="font-size: 10px; font-weight: 700; text-transform: uppercase; color: #234E3C;">
              ${item.categoryLabel}
            </span>
            <h4 style="font-size: 13px; font-weight: 700; margin: 4px 0 2px; color: #132A3E;">${item.name}</h4>
            <p style="font-size: 11px; color: #57606A; margin: 2px 0;">${item.location}</p>
            <div style="font-size: 11px; font-weight: 600; color: #234E3C; margin-bottom: 8px;">${item.admission}</div>
            <a href="${item.url}" target="_blank" rel="noopener noreferrer" style="display: block; font-size: 11px; font-weight: 600; background: #132A3E; color: white; padding: 6px; text-align: center; border-radius: 6px; text-decoration: none;">
              Official Website &rarr;
            </a>
          </div>
        `;

        marker.bindPopup(popupHtml);
        mapMarkers.push(marker);
      });

      setTimeout(() => {
        if (raleighMap) {
          raleighMap.invalidateSize();
          if (mapMarkers.length > 0) {
            const group = new L.featureGroup(mapMarkers);
            raleighMap.fitBounds(group.getBounds().pad(0.18), { maxZoom: 13 });
          }
        }
      }, 300);

      const resetBtn = document.getElementById('resetMapBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          raleighMap.setView(downtownRaleigh, 13);
        });
      }

    } catch (e) {
      console.warn("Leaflet map initialization encountered an issue, showing district fallback.", e);
      showMapFallback(mapContainer);
    }
  }

  function showMapFallback(container) {
    container.innerHTML = `
      <div class="w-full h-full p-8 bg-stone-100 flex flex-col justify-center items-center text-center rounded-xl">
        <h4 class="heading-font font-bold text-stone-900 text-lg">Raleigh Districts Overview</h4>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-lg mt-4 text-xs">
          <div class="p-3 bg-white rounded-lg border border-stone-200">
            <strong>Downtown Core</strong>
            <p class="text-stone-500 text-[11px] mt-0.5">Museums, Capitol, City Plaza</p>
          </div>
          <div class="p-3 bg-white rounded-lg border border-stone-200">
            <strong>Warehouse District</strong>
            <p class="text-stone-500 text-[11px] mt-0.5">Food Halls, Artspace, Pit BBQ</p>
          </div>
          <div class="p-3 bg-white rounded-lg border border-stone-200">
            <strong>West Raleigh</strong>
            <p class="text-stone-500 text-[11px] mt-0.5">NCMA, Lenovo Center, State Fair</p>
          </div>
          <div class="p-3 bg-white rounded-lg border border-stone-200">
            <strong>Glenwood South</strong>
            <p class="text-stone-500 text-[11px] mt-0.5">Hotels, Dining, Nightlife</p>
          </div>
          <div class="p-3 bg-white rounded-lg border border-stone-200">
            <strong>Historic Oakwood</strong>
            <p class="text-stone-500 text-[11px] mt-0.5">Victorian Homes, Tree Canopy</p>
          </div>
          <div class="p-3 bg-white rounded-lg border border-stone-200">
            <strong>Midtown / North Hills</strong>
            <p class="text-stone-500 text-[11px] mt-0.5">Open-Air Shopping &amp; Dining</p>
          </div>
        </div>
      </div>
    `;
  }

  window.zoomToMapSpot = (lat, lng) => {
    if (!raleighMap) return;
    raleighMap.setView([lat, lng], 16);
    const mapSection = document.getElementById('mapSection');
    if (mapSection) {
      mapSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
});
