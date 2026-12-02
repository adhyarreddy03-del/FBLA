// Explore Raleigh - Complete Community & Visitor Database
// City of Oaks: Attractions, Seasonal Events, Dining, Hotels & Neighborhoods

window.RALEIGH_DATA = {
  city: {
    name: "Raleigh",
    nickname: "City of Oaks",
    state: "North Carolina",
    tagline: "Your Guide to the City of Oaks",
    heroSubtitle: "Discover world-class free museums, legendary barbecue, scenic greenways, live music venues, and welcoming neighborhood stays.",
    quickStats: [
      { label: "Free State Museums", value: "3 Downtown" },
      { label: "Miles of Greenway Trails", value: "115+ Miles" },
      { label: "Acres at NCMA Art Park", value: "164 Acres" },
      { label: "Annual Festivals", value: "50+ Events" }
    ]
  },

  // 1. Where to Stay: Hotels & Neighborhoods
  hotels: [
    {
      id: "hotel-1",
      name: "The Longleaf Hotel",
      category: "boutique",
      categoryLabel: "Boutique / Downtown",
      description: "Retro mid-century modernized motor lodge right in Downtown Raleigh with a stylish lounge and patio.",
      address: "300 N Dawson St, Raleigh, NC 27603",
      url: "https://www.thelongleafhotel.com/",
      badge: "Boutique Gem",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hotel-2",
      name: "Raleigh Marriott City Center",
      category: "boutique",
      categoryLabel: "Downtown Central",
      description: "Full-service hotel located right next to the Raleigh Convention Center, Fayetteville Street, and performing arts venues.",
      address: "500 Fayetteville St, Raleigh, NC 27601",
      url: "https://www.marriott.com/en-us/hotels/rdumc-raleigh-marriott-city-center/overview/",
      badge: "Convention Center",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hotel-3",
      name: "AC Hotel Raleigh Downtown",
      category: "boutique",
      categoryLabel: "Glenwood South",
      description: "Sleek European-inspired hotel located in the lively Glenwood South district with the Level7 rooftop lounge.",
      address: "9 Glenwood Ave, Raleigh, NC 27603",
      url: "https://www.marriott.com/en-us/hotels/rduad-ac-hotel-raleigh-downtown/overview/",
      badge: "Rooftop Views",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hotel-4",
      name: "Hyatt House Raleigh Downtown / Seaboard Station",
      category: "boutique",
      categoryLabel: "Seaboard Station",
      description: "Spacious apartment-style suites with full kitchens, a rooftop bar, and easy walkability to downtown parks.",
      address: "10 N Peace St, Raleigh, NC 27604",
      url: "https://www.hyatt.com/hyatt-house/en-US/rduxd-hyatt-house-raleigh-downtown-seaboard-station",
      badge: "Suites & Kitchens",
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hotel-5",
      name: "Renaissance Raleigh North Hills Hotel",
      category: "boutique",
      categoryLabel: "Midtown",
      description: "Upscale luxury stay surrounded by open-air shopping, fine dining, and entertainment in Midtown North Hills.",
      address: "4100 Main at North Hills St, Raleigh, NC 27609",
      url: "https://www.marriott.com/en-us/hotels/rdurn-renaissance-raleigh-north-hills-hotel/overview/",
      badge: "Midtown Luxury",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hotel-6",
      name: "The StateView Hotel, Autograph Collection",
      category: "boutique",
      categoryLabel: "NC State Centennial",
      description: "Modern lakeside hotel set amidst scenic woodlands on NC State University's Centennial Campus.",
      address: "2451 Alumni Dr, Raleigh, NC 27606",
      url: "https://www.marriott.com/en-us/hotels/rduas-the-stateview-hotel-autograph-collection/overview/",
      badge: "Lakeside Campus",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hotel-7",
      name: "Hampton Inn & Suites Raleigh Midtown",
      category: "boutique",
      categoryLabel: "Midtown / Value",
      description: "Budget-friendly, highly rated stay with complimentary hot breakfast, indoor pool, and quick highway access.",
      address: "1221 Front St, Raleigh, NC 27609",
      url: "https://www.hilton.com/en/hotels/rdurdhx-hampton-suites-raleigh-midtown/",
      badge: "Free Breakfast",
      image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hotel-8",
      name: "Hotel Indigo Raleigh Downtown",
      category: "lgbtq",
      categoryLabel: "LGBTQ+ Friendly",
      description: "Boutique IHG hotel in downtown Raleigh known for welcoming hospitality, local artwork, and walkable access to nightlife.",
      address: "280 S Salisbury St, Raleigh, NC 27601",
      url: "https://www.ihg.com/hotelindigo/hotels/us/en/raleigh/rdusc/hoteldetail",
      badge: "Welcoming & Central",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hotel-9",
      name: "Sheraton Raleigh Hotel",
      category: "lgbtq",
      categoryLabel: "LGBTQ+ Friendly",
      description: "Central downtown hotel steps from Fayetteville Street dining, nightlife, and Martin Marietta Center.",
      address: "421 S Salisbury St, Raleigh, NC 27601",
      url: "https://www.marriott.com/en-us/hotels/rdusi-sheraton-raleigh-hotel/overview/",
      badge: "Downtown Heart",
      image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hotel-10",
      name: "Aloft Raleigh",
      category: "lgbtq",
      categoryLabel: "LGBTQ+ Friendly",
      description: "Vibrant, design-forward hotel located across from NC State University on historic Hillsborough Street with W XYZ bar.",
      address: "2100 Hillsborough St, Raleigh, NC 27607",
      url: "https://www.marriott.com/en-us/hotels/rdura-aloft-raleigh/overview/",
      badge: "Hillsborough St",
      image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hotel-11",
      name: "The Umstead Hotel and Spa",
      category: "pet",
      categoryLabel: "Pet-Friendly Luxury",
      description: "Forbes Five-Star luxury retreat near Umstead State Park with an outdoor dog playground, lakeside walking trails, and premier spa.",
      address: "100 Woodland Pond Dr, Cary, NC 27513",
      url: "https://www.theumstead.com/",
      badge: "Dog Playground",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hotel-12",
      name: "Aloft Raleigh-Durham Airport Brier Creek",
      category: "pet",
      categoryLabel: "Pet-Friendly Airport",
      description: "Welcomes four-legged friends with pet beds and treats, located next to Brier Creek Commons shopping and walking paths.",
      address: "10020 Sellona St, Raleigh, NC 27617",
      url: "https://www.marriott.com/en-us/hotels/rduaf-aloft-raleigh-durham-airport-brier-creek/overview/",
      badge: "Pets Welcome",
      image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hotel-13",
      name: "Home2 Suites by Hilton Raleigh State Arena",
      category: "pet",
      categoryLabel: "Pet-Friendly Suites",
      description: "Allows up to two pets (dogs or cats) with spacious suite layouts and in-suite kitchens near Lenovo Center arena.",
      address: "6825 Chapel Hill Rd, Raleigh, NC 27607",
      url: "https://www.hilton.com/en/hotels/rdursht-home2-suites-raleigh-west-lenovo-center/",
      badge: "2 Pets Allowed",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hotel-14",
      name: "La Quinta by Wyndham Raleigh Crabtree",
      category: "pet",
      categoryLabel: "Pet-Friendly Value",
      description: "Ground-floor pet-friendly rooms with easy grassy outdoor access near Crabtree Valley Mall.",
      address: "2211 Summit Park Dr, Raleigh, NC 27612",
      url: "https://www.wyndhamhotels.com/laquinta/raleigh-north-carolina/la-quinta-raleigh-crabtree",
      badge: "Easy Lawn Access",
      image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hotel-15",
      name: "Hyatt Place Raleigh-Durham Airport",
      category: "airport",
      categoryLabel: "Airport (Near RDU)",
      description: "Located just 1.6 miles from RDU Airport with free 24/7 airport shuttle and daily complimentary hot breakfast.",
      address: "2009 Hospitality Dr, Raleigh, NC 27617",
      url: "https://www.hyatt.com/hyatt-place/en-US/rduzr-hyatt-place-raleigh-durham-airport",
      badge: "Free Airport Shuttle",
      image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hotel-16",
      name: "Tru by Hilton Raleigh Durham Airport",
      category: "airport",
      categoryLabel: "Airport (Near RDU)",
      description: "Vibrant, modern budget-friendly hotel 1.6 miles from passenger terminals with games lounge and free airport shuttle.",
      address: "350 International Dr, Morrisville, NC 27560",
      url: "https://www.hilton.com/en/hotels/rduatru-tru-raleigh-durham-airport/",
      badge: "Budget Friendly",
      image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hotel-17",
      name: "The Westin Raleigh-Durham Airport",
      category: "airport",
      categoryLabel: "Airport (Near RDU)",
      description: "Convenient upscale stay right near RDU Airport with Heavenly Beds, rooftop pool, and fine dining.",
      address: "3920 Paramount Pkwy, Morrisville, NC 27560",
      url: "https://www.marriott.com/en-us/hotels/rduwr-the-westin-raleigh-durham-airport/overview/",
      badge: "Upscale Airport",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"
    }
  ],

  // Popular Neighborhoods for Airbnbs
  neighborhoods: [
    {
      name: "Historic Oakwood",
      vibe: "19th-Century Victorian Charm",
      desc: "Charming Victorian cottages, grand Queen Anne homes, and carriage houses along quiet, tree-lined streets within walking distance of downtown.",
      bestFor: "History lovers, cozy family stays, and scenic morning walks.",
      url: "https://www.historicoakwood.org/"
    },
    {
      name: "Warehouse District & Glenwood South",
      vibe: "Modern Urban Lofts & Nightlife",
      desc: "Converted industrial brick lofts and sleek modern condos right next to Morgan Street Food Hall, art galleries, and vibrant coffee spots.",
      bestFor: "Foodies, concert-goers, and travelers wanting complete walkability.",
      url: "https://www.visitraleigh.com/plan-a-trip/cities-and-towns/raleigh/downtown-raleigh/warehouse-district/"
    },
    {
      name: "Five Points & Hayes Barton",
      vibe: "Cozy Family Neighborhood",
      desc: "Historic craft bungalows, tree-shaded porches, corner bakeries, independent pharmacy soda fountains, and the historic Rialto Theatre.",
      bestFor: "Families, peaceful neighborhood vibes, and local dining.",
      url: "https://fivepointsneighborhood.org/"
    },
    {
      name: "Lake Johnson / West Raleigh",
      vibe: "Lakeside Nature & Greenways",
      desc: "Quiet lakeside cabins and wooded townhouses steps from Lake Johnson's boardwalk, boat rentals, and NC State University.",
      bestFor: "Outdoor enthusiasts, runners, kayakers, and nature lovers.",
      url: "https://raleighnc.gov/parks-and-recreation/places/lake-johnson-park"
    }
  ],

  // 2. Attractions & Things to Do
  attractions: [
    {
      id: "attr-sci",
      name: "North Carolina Museum of Natural Sciences",
      category: "museums",
      categoryLabel: "Free State Museum",
      desc: "The Southeast's largest natural science museum! Features genuine dinosaur skeletons, live animal habitats, a two-story butterfly room, and the giant Daily Planet globe theater.",
      location: "11 W Jones St, Downtown Raleigh",
      coords: [35.7822, -78.6393],
      admission: "Free General Admission",
      url: "https://www.naturalsciences.org/",
      image: "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "attr-ncma",
      name: "North Carolina Museum of Art (NCMA) & Art Park",
      category: "museums",
      categoryLabel: "Art & 164-Acre Park",
      desc: "World-class art collections inside two light-filled buildings, plus the nation's largest museum art park with 164 acres of walking trails, outdoor sculptures, and movie amphitheater.",
      location: "2110 Blue Ridge Rd, West Raleigh",
      coords: [35.8093, -78.7018],
      admission: "Free Museum & Park Access",
      url: "https://ncartmuseum.org/",
      image: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "attr-marbles",
      name: "Marbles Kids Museum & NC Museum of History",
      category: "museums",
      categoryLabel: "Kids & NC History",
      desc: "High-energy hands-on children's museum with interactive water exhibits, kid-sized city, and IMAX theater, located next to the NC Museum of History.",
      location: "201 E Hargett St, Downtown Raleigh",
      coords: [35.7788, -78.6366],
      admission: "Museum of History Free / Marbles $9",
      url: "https://marbleskidsmuseum.org/",
      image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "attr-first-friday",
      name: "First Friday Art Walk",
      category: "arts",
      categoryLabel: "Arts & Culture",
      desc: "Held the first Friday of every month downtown! Art galleries, studios, and creative spaces open late with free exhibitions, live music, and street performers.",
      location: "Downtown Raleigh Arts District",
      coords: [35.7790, -78.6420],
      admission: "Free Community Event",
      url: "https://downtownraleigh.org/first-friday-raleigh/events",
      image: "https://images.unsplash.com/photo-1460661419200-1868aeb56fe0?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "attr-ballet-symphony",
      name: "Carolina Ballet & NC Symphony",
      category: "arts",
      categoryLabel: "Performing Arts",
      desc: "World-class dance and orchestral performances held at the Martin Marietta Center for the Performing Arts.",
      location: "2 E South St, Downtown Raleigh",
      coords: [35.7735, -78.6385],
      admission: "Ticketed Performances",
      url: "https://www.martinmariettacenter.com/carolina-ballet",
      image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "attr-artspace",
      name: "Artspace & CAM Raleigh",
      category: "arts",
      categoryLabel: "Modern Art & Studios",
      desc: "Located in the historic Warehouse District. Visit working artists in open studios and tour bold contemporary art exhibits.",
      location: "201 E Davie St & 409 W Martin St",
      coords: [35.7765, -78.6435],
      admission: "Free / Donation",
      url: "https://artspacenc.org/",
      image: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "attr-lenovo",
      name: "Lenovo Center (PNC Arena)",
      category: "concerts",
      categoryLabel: "Arena Tours & NHL",
      desc: "Home of the NHL Carolina Hurricanes and NC State Wolfpack Men's Basketball, plus major world concert tours.",
      location: "1400 Edwards Mill Rd, Raleigh",
      coords: [35.8033, -78.7219],
      admission: "Event Tickets",
      url: "https://www.lenovocenter.com/",
      image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "attr-redhat",
      name: "Red Hat Amphitheater",
      category: "concerts",
      categoryLabel: "Downtown Outdoor Amphitheater",
      desc: "Outdoor concert amphitheater with the dramatic Raleigh skyline as its backdrop, hosting major touring bands all summer.",
      location: "500 S McDowell St, Downtown Raleigh",
      coords: [35.7745, -78.6425],
      admission: "Concert Tickets",
      url: "https://www.redhatamphitheater.com/",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "attr-ritz",
      name: "The Ritz & Lincoln Theatre",
      category: "concerts",
      categoryLabel: "Indie Venues",
      desc: "Beloved intimate concert spaces hosting indie bands, rock, hip-hop, and tribute tours with energetic crowds.",
      location: "2820 Industrial Dr & 126 E Cabarrus St",
      coords: [35.8170, -78.6250],
      admission: "Ticketed Shows",
      url: "https://lincolntheatre.com/",
      image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "attr-canes",
      name: "Carolina Hurricanes (NHL Hockey)",
      category: "sports",
      categoryLabel: "NHL Pro Sports",
      desc: "Catch fast-paced NHL pro hockey action and the famous 'Storm Surge' victory celebrations at the Lenovo Center.",
      location: "1400 Edwards Mill Rd",
      coords: [35.8033, -78.7219],
      admission: "Game Tickets (Oct - April)",
      url: "https://www.nhl.com/hurricanes/",
      image: "https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "attr-pack",
      name: "NC State Wolfpack Athletics",
      category: "sports",
      categoryLabel: "NCAA College Sports",
      desc: "ACC college football at Carter-Finley Stadium and electric basketball games at the Lenovo Center.",
      location: "Carter-Finley Stadium / Lenovo Center",
      coords: [35.8005, -78.7190],
      admission: "Game Tickets",
      url: "https://gopack.com/",
      image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "attr-courage",
      name: "North Carolina FC & NC Courage",
      category: "sports",
      categoryLabel: "Pro Soccer",
      desc: "Cheer on championship pro soccer under the evening sky at WakeMed Soccer Park.",
      location: "201 Soccer Park Dr, Cary, NC",
      coords: [35.7870, -78.7550],
      admission: "Match Tickets",
      url: "https://www.nccourage.com/schedule",
      image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "attr-fair",
      name: "North Carolina State Fair",
      category: "events",
      categoryLabel: "Massive October Tradition",
      desc: "North Carolina's largest annual event! 11 days of thrilling carnival rides, agricultural competitions, giant pumpkins, concerts, and fried fair treats.",
      location: "4285 Trinity Rd, Raleigh, NC 27607",
      coords: [35.7950, -78.7120],
      admission: "Admission + Ride Tickets",
      url: "https://www.ncagr.gov/divisions/ncstatefair",
      image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "attr-lantern",
      name: "NC Chinese Lantern Festival",
      category: "events",
      categoryLabel: "Holiday Lights Tradition",
      desc: "Thousands of handcrafted glowing silk lanterns illuminate Koka Booth Amphitheatre each winter, featuring a 200-foot floating dragon on Symphony Lake.",
      location: "8003 Regency Pkwy, Cary, NC",
      coords: [35.7410, -78.7790],
      admission: "Nightly Tickets (Nov - Jan)",
      url: "https://www.boothamphitheatre.com/nc-chinese-lantern-festival/",
      image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "attr-firstnight",
      name: "First Night Raleigh & The Giant Acorn Drop",
      category: "events",
      categoryLabel: "New Year's Eve Tradition",
      desc: "Downtown Raleigh's non-alcoholic New Year's celebration with live music, carnival rides, fireworks, and the ceremonial midnight drop of the giant copper acorn.",
      location: "Fayetteville Street & City Plaza",
      coords: [35.7760, -78.6390],
      admission: "All-Day Admission Button",
      url: "https://www.artsplosure.org/events",
      image: "https://images.unsplash.com/photo-1531058240690-006c446962d8?auto=format&fit=crop&w=800&q=80"
    }
  ],

  // 3. Places to Eat & Drink
  dining: [
    {
      name: "Morgan Street Food Hall",
      type: "Warehouse District Food Hall",
      desc: "Exciting 22,000 sq ft dining hall with local chef stalls serving wood-fired tacos, artisan burgers, authentic ramen, and rolled ice cream.",
      address: "493 W Morgan St, Raleigh, NC 27603",
      url: "https://morganfoodhall.com/",
      perk: "Dozens of choices for groups & families under one roof",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Transfer Co. Food Hall",
      type: "Restored Historic Food Hall",
      desc: "Beautifully restored historic transfer garage serving local empanadas, fresh coast seafood, craft bagels, and artisanal sodas with outdoor patio seating.",
      address: "500 E Davie St, Raleigh, NC 27601",
      url: "https://www.transfercofoodhall.com/",
      perk: "Spacious indoor & outdoor courtyard seating",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "The Pit Authentic Barbecue",
      type: "Classic NC Barbecue",
      desc: "Historic Warehouse District staple famous for North Carolina whole-hog pit-cooked pulled pork, smoked brisket, crispy hushpuppies, and collard greens.",
      address: "328 W Davie St, Raleigh, NC 27601",
      url: "https://www.thepit-raleigh.com/",
      perk: "Authentic eastern-style vinegar BBQ sauces",
      image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Beasley’s Chicken + Honey",
      type: "Southern Fried Chicken",
      desc: "Beloved downtown restaurant celebrated for crispy pressure-fried chicken drizzled with raw honey, fresh-baked biscuits, and rich macaroni and cheese.",
      address: "237 S Wilmington St, Raleigh, NC 27601",
      url: "https://www.cbs17.com/news/local-news/wake-county-news/beasleys-chicken-and-honey-to-close-after-14-years-in-downtown-raleigh/",
      perk: "Crispy fried chicken & scratch-made southern sides",
      image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Two Roosters Ice Cream",
      type: "Handcrafted Local Ice Cream",
      desc: "Founded by an NC State alumnus, serving creamy churned ice cream with rotating creative flavors using milk from local North Carolina dairies.",
      address: "Multiple locations: Person St / Lake Boone / Crabtree",
      url: "https://www.tworoosters.com/",
      perk: "Waffle cones rolled fresh daily in-house",
      image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Black & White Coffee Roasters",
      type: "World Barista Champion Coffee",
      desc: "Specialty coffee roasters tucked inside the Videri Chocolate Factory in the Warehouse District. Pair a single-origin cappuccino with artisan chocolate.",
      address: "327 W Davie St (Inside Videri Chocolate)",
      url: "https://www.blackwhiteroasters.com/",
      perk: "Free self-guided chocolate factory tour inside",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "The Roast Grill Hot Weiners",
      type: "Historic Family Diner (Since 1940)",
      desc: "Classic family-owned corner diner serving char-grilled hot dogs, homemade Greek chili, and glass-bottle sodas for over 80 years. Cash only!",
      address: "7 S West St, Raleigh, NC 27603",
      url: "https://www.yelp.com/biz/the-roast-grill-hot-weiners-raleigh",
      perk: "Authentic 1940s vintage diner atmosphere",
      image: "https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=800&q=80"
    }
  ],

  // 4. 52-Week Seasonal Events Calendar (Winter, Spring, Summer, Fall, Holiday)
  seasons: {
    winter: {
      name: "Winter",
      months: "January – February",
      tagline: "Museum festivals, restaurant week specials, and college basketball excitement.",
      weeks: [
        { week: "Week 1 (Jan 1–3)", event: "New Year's Day Greenway Walk & First Friday Gallery Walk downtown." },
        { week: "Week 2 (Jan 8–10)", event: "Final weekend of the NC Chinese Lantern Festival & Carolina Hurricanes home hockey." },
        { week: "Week 3 (Jan 15–17)", event: "MLK Jr. Day Celebration & March downtown plus free museum tours." },
        { week: "Week 4 (Jan 22–24)", event: "Astronomy Days at the NC Museum of Natural Sciences (rocket launches & space talks)." },
        { week: "Week 5 (Jan 29–31)", event: "Triangle Restaurant Week (special multi-course menus across Raleigh)." },
        { week: "Week 6 (Feb 5–7)", event: "Krispy Kreme Challenge (annual 5-mile charity run & doughnut challenge at NC State)." },
        { week: "Week 7 (Feb 12–14)", event: "Valentine’s Weekend at Heights House & NC Symphony pops concert." },
        { week: "Week 8 (Feb 19–21)", event: "African American Cultural Celebration at the NC Museum of History." },
        { week: "Week 9 (Feb 26–28)", event: "Carolina Ballet winter performance & Warehouse District coffee crawl." }
      ]
    },
    spring: {
      name: "Spring",
      months: "March – May",
      tagline: "Blooming museum gardens, outdoor barbecue, and vibrant street festivals.",
      weeks: [
        { week: "Week 10 (Mar 5–7)", event: "First Friday Art Crawl & Raleigh St. Patrick's Day Parade preview." },
        { week: "Week 11 (Mar 12–14)", event: "St. Patrick's Day Festival & Wearin' 'O the Green celebrations downtown." },
        { week: "Week 12 (Mar 19–21)", event: "Art in Bloom at the NC Museum of Art (floral sculptures paired with fine art)." },
        { week: "Week 13 (Mar 26–28)", event: "Spring Daze Arts & Crafts preview & cherry blossom walk at JC Raulston Arboretum." },
        { week: "Week 14 (Apr 2–4)", event: "Dreamville Festival weekend at Dorothea Dix Park." },
        { week: "Week 15 (Apr 9–11)", event: "NC 'Cuegrass Festival (eastern barbecue & live bluegrass on Fayetteville Street)." },
        { week: "Week 16 (Apr 16–18)", event: "Brewgaloo (North Carolina’s premier craft beverage and food truck festival)." },
        { week: "Week 17 (Apr 23–25)", event: "Earth Day Celebration at Dorothea Dix Park & Pullen Park carousel & train rides." },
        { week: "Week 18 (Apr 30–May 2)", event: "Spring Daze Arts & Crafts Festival at Bond Park." },
        { week: "Week 19 (May 7–9)", event: "Mother's Day Brunch Trail & Midtown Farmers Market opening at North Hills." },
        { week: "Week 20 (May 14–16)", event: "Artsplosure – The Raleigh Arts Festival across downtown plazas." },
        { week: "Week 21 (May 21–23)", event: "Got to Be NC Festival at the State Fairgrounds (carnival rides, tractors & local food)." },
        { week: "Week 22 (May 28–30)", event: "Memorial Day Weekend kayaking at Lake Johnson & outdoor amphitheater concerts." }
      ]
    },
    summer: {
      name: "Summer",
      months: "June – August",
      tagline: "Sunflower bloom walks, outdoor movies, international food trucks, and amphitheater concerts.",
      weeks: [
        { week: "Week 23 (Jun 4–6)", event: "Raleigh’s International Food Festival at City Plaza (100+ cultural food stalls)." },
        { week: "Week 24 (Jun 11–13)", event: "Outdoor Summer Movie Night at the NC Museum of Art Park." },
        { week: "Week 25 (Jun 18–20)", event: "Juneteenth Festival celebrations & Father's Day barbecue trail." },
        { week: "Week 26 (Jun 25–27)", event: "Out! Raleigh Pride festival & street fair downtown." },
        { week: "Week 27 (Jul 2–4)", event: "Fourth of July Fireworks & Red, White, and Blue celebration at Dorothea Dix Park." },
        { week: "Week 28 (Jul 9–11)", event: "Summer Concerts at Coastal Credit Union Music Park & Red Hat Amphitheater." },
        { week: "Week 29 (Jul 16–18)", event: "GalaxyCon Raleigh (comics, gaming, cosplay & celebrity panels at the Convention Center)." },
        { week: "Week 30 (Jul 23–25)", event: "Sunflower Field bloom walks at Dorothea Dix Park & NCMA Park." },
        { week: "Week 31 (Jul 30–Aug 1)", event: "Peak City Pig Fest & summer food hall hop." },
        { week: "Week 32 (Aug 6–8)", event: "First Friday Gallery Walk & evening greenway bike ride." },
        { week: "Week 33 (Aug 13–15)", event: "Packapalooza preview & NC Courage pro soccer match at WakeMed Soccer Park." },
        { week: "Week 34 (Aug 20–22)", event: "Packapalooza (massive all-day street festival & concert on Hillsborough Street)." },
        { week: "Week 35 (Aug 27–29)", event: "Lazy Daze Arts & Crafts Festival (300+ artists, live music & food trucks)." }
      ]
    },
    fall: {
      name: "Fall",
      months: "September – November",
      tagline: "NC State Fair, world-renowned bluegrass jams, pumpkin patches, and crisp foliage trails.",
      weeks: [
        { week: "Week 36 (Sep 3–5)", event: "Labor Day Weekend hikes at William B. Umstead State Park & NC State football opener." },
        { week: "Week 37 (Sep 10–12)", event: "Hopscotch Music Festival (three days of indie, rock & hip-hop across downtown)." },
        { week: "Week 38 (Sep 17–19)", event: "La Fiesta del Pueblo (largest Latin American cultural festival in the Triangle)." },
        { week: "Week 39 (Sep 24–26)", event: "International Bluegrass Music Association (IBMA) & Raleigh Wide Open festival." },
        { week: "Week 40 (Oct 1–3)", event: "First Friday Art Walk & autumn pumpkin patch tours." },
        { week: "Week 41 (Oct 8–10)", event: "Falling for Local at Dorothea Dix Park (hayrides, local makers & live music)." },
        { week: "Week 42 (Oct 15–17)", event: "North Carolina State Fair opening weekend (rides, concerts & fair food)." },
        { week: "Week 43 (Oct 22–24)", event: "North Carolina State Fair closing weekend & giant fireworks." },
        { week: "Week 44 (Oct 29–31)", event: "Halloween Ghost Walk in Historic Oakwood & Trick-or-Treat at the museums." },
        { week: "Week 45 (Nov 5–7)", event: "Diwali Festival of Lights & NC Museum of Art autumn trail walk." },
        { week: "Week 46 (Nov 12–14)", event: "Raleigh Christmas Parade kickoff & downtown outdoor ice rink opening." },
        { week: "Week 47 (Nov 19–21)", event: "North Hills Tree Lighting Ceremony & NC Chinese Lantern Festival opening weekend." },
        { week: "Week 48 (Nov 26–28)", event: "MAKRS Holiday Fest at City Plaza & NC Symphony Holiday Pops." }
      ]
    },
    holiday: {
      name: "Holiday Season",
      months: "December",
      tagline: "Historic candlelight tours, millions of lantern lights, The Nutcracker, and the Acorn Drop.",
      weeks: [
        { week: "Week 49 (Dec 3–5)", event: "Moore Square Winterfaire & Historic Oakwood Candlelight Tour." },
        { week: "Week 50 (Dec 10–12)", event: "Holidays Around the World market at City Plaza & Lake Myra Christmas Lights." },
        { week: "Week 51 (Dec 17–19)", event: "The Nutcracker by Carolina Ballet & Fantasy Lake Christmas light show." },
        { week: "Week 52 (Dec 24–31)", event: "Kwanzaa Celebration & First Night Raleigh New Year’s Eve Acorn Drop." }
      ]
    }
  },

  // 5. About Raleigh Tabs (Why City of Oaks, History, Education, Geography & Facts)
  about: {
    oaks: {
      badge: "Origin of the Nickname",
      title: "Why Is Raleigh Called the \"City of Oaks\"?",
      summary: "Raleigh earned its beloved nickname because of the thousands of stately willow oaks, white oaks, and red oaks shading its streets, parks, and Capitol Square since the 1800s.",
      cards: [
        {
          icon: "01",
          heading: "Historic Tree Canopy",
          text: "Early city leaders intentionally planted willow oaks along wide downtown avenues and around Capitol Square. Today, Raleigh maintains tens of thousands of street trees and lush neighborhoods like Historic Oakwood."
        },
        {
          icon: "02",
          heading: "The Giant Copper Acorn",
          text: "To celebrate its oak heritage, Raleigh rings in every New Year at First Night Raleigh by dropping a famous 1,250-pound copper and steel Acorn at midnight in City Plaza."
        },
        {
          icon: "03",
          heading: "Parks & Green Spaces",
          text: "From the 5,599-acre oak and hickory forests of William B. Umstead State Park to 308-acre Dorothea Dix Park and 115+ miles of paved greenways, nature sits around every corner."
        }
      ],
      funFact: "In 1992, Raleigh celebrated its 200th birthday by crafting the Giant Copper Acorn, which has been a proud symbol of the city ever since!"
    },
    history: {
      badge: "Founded in 1792",
      title: "Founding, Sir Walter Raleigh & Planned Capital",
      summary: "Raleigh is one of the very few cities in the United States specifically planned and built from scratch to serve as a state capital.",
      cards: [
        {
          icon: "01",
          heading: "Named for Sir Walter Raleigh",
          text: "In 1792, North Carolina lawmakers selected a wooded crossroads near Joel Lane's plantation and named the new capital after Sir Walter Raleigh, sponsor of the 1580s Roanoke Colony."
        },
        {
          icon: "02",
          heading: "Four Historic Squares",
          text: "Surveyor William Christmas designed downtown around Union Square (now Capitol Square) with four surrounding parks—Moore, Nash, Burke, and Caswell Squares. Moore and Nash Squares remain active public parks today!"
        },
        {
          icon: "03",
          heading: "Landmarks Built to Last",
          text: "Visitors can still tour the Greek Revival North Carolina State Capitol (1840), the Victorian Executive Mansion (1891), and Pullen Park (1887), North Carolina's oldest public park."
        }
      ],
      funFact: "Before 1792, North Carolina had no permanent capital—lawmakers met in different towns until they voted to build Raleigh right in the center of the state!"
    },
    education: {
      badge: "Innovation & Campuses",
      title: "Education & The Research Triangle",
      summary: "Raleigh forms one corner of the world-famous Research Triangle (with Durham and Chapel Hill), blending historic colleges with cutting-edge science and technology.",
      cards: [
        {
          icon: "01",
          heading: "NC State University",
          text: "Founded in 1887, North Carolina State University is the largest university in the Carolinas—renowned for engineering, agriculture, textiles, and ACC Wolfpack athletics."
        },
        {
          icon: "02",
          heading: "Historic HBCUs & Colleges",
          text: "Raleigh is home to Shaw University (founded in 1865 as the oldest Historically Black University in the South), Saint Augustine's University, Meredith College, and William Peace University."
        },
        {
          icon: "03",
          heading: "Research Triangle Park (RTP)",
          text: "Nearby Research Triangle Park connects top universities with hundreds of science, medicine, and software companies—making Raleigh a national leader in STEM careers and startups."
        }
      ],
      funFact: "Raleigh's Centennial Campus at NC State mixes university labs, middle/high school partnerships, lakeside trails, and businesses all on one campus!"
    },
    facts: {
      badge: "Geography & Lifestyle",
      title: "Geography, Climate & Raleigh Fast Facts",
      summary: "Sitting in North Carolina's central Piedmont region, Raleigh gives residents and visitors easy access to both the mountains and the Atlantic coast.",
      cards: [
        {
          icon: "01",
          heading: "Perfect Mid-State Location",
          text: "As the county seat of Wake County, Raleigh is roughly 2.5 hours from Atlantic Ocean beaches to the east and 3 hours from the Blue Ridge Mountains to the west."
        },
        {
          icon: "02",
          heading: "Four Mild Seasons",
          text: "Raleigh enjoys over 210 sunny days a year—featuring blooming dogwoods in spring, warm lake days in summer, crisp colorful leaves in fall, and mild winters."
        },
        {
          icon: "03",
          heading: "Fast Facts at a Glance",
          text: "State Capital of North Carolina • Population: ~480,000+ (Wake County 1.1M+) • Airport: Raleigh-Durham International (RDU) • Official Flower: Dogwood / City Tree: Willow Oak."
        }
      ],
      funFact: "Raleigh's State Farmers Market spans 75 acres and operates year-round, showcasing fresh North Carolina peaches, sweet potatoes, strawberries, and honey!"
    }
  }
};
