/* ==========================================
   TRAVEL PACKAGES DATABASE
   ========================================== */
const TOUR_PACKAGES = [
    {
        id: "char-dham",
        title: "Char Dham Yatra Tour",
        category: "domestic",
        location: "uttarakhand",
        duration: "12 Days / 11 Nights",
        price: "₹38,500",
        rating: "5.0",
        reviews: "48 reviews",
        img: "https://images.unsplash.com/photo-1545638190-4e0ff24729f2?auto=format&fit=crop&w=600&q=80",
        bannerImg: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
        description: "Embark on a sacred spiritual journey to the four holy shrines of Uttarakhand - Yamunotri, Gangotri, Kedarnath, and Badrinath. Our premium package provides 100% pure vegetarian meals (including Jain options), comfortable hotel accommodations, and reliable transport options.",
        inclusions: [
            "Pure Veg Breakfast, Lunch & Dinner by our Gujarati & Rajasthani chefs",
            "Deluxe twin-sharing rooms in comfortable hotels",
            "Srinagar, Barkot, Uttarkashi, Guptkashi & Badrinath stays",
            "All road transport in luxury AC Coaches / Cabs",
            "All inner line permits, local guide assistance, and parking fees",
            "Dedicated Tour Manager support throughout the journey"
        ],
        itinerary: [
            { day: "Day 1", title: "Arrival in Haridwar", desc: "Welcome to Haridwar. Check in at hotel, attend the divine evening Ganga Aarti at Har Ki Pauri, and meet your tour mates." },
            { day: "Day 2-3", title: "Yamunotri Dham Journey", desc: "Drive to Barkot. Trek to Yamunotri Temple (6km trek by foot, pony, or doli). Offer prayers at the hot springs." },
            { day: "Day 4-5", title: "Gangotri Dham Journey", desc: "Drive to Uttarkashi. Visit Vishwanath Temple, then proceed to Gangotri Temple beside the holy Bhagirathi river." },
            { day: "Day 6-7", title: "Kedarnath Dham Yatra", desc: "Drive to Guptkashi, proceed to Sonprayag/Gaurikund. Hike or take a helicopter to Kedarnath Temple. Night stay near Temple." },
            { day: "Day 8-9", title: "Badrinath Dham Journey", desc: "Trek down to Gaurikund, drive to Joshimath and Badrinath Temple. Attend evening darshan and hot springs bath." },
            { day: "Day 10-12", title: "Return via Rishikesh & Departure", desc: "Drive to Rishikesh. Explore Ram Jhula, Laxman Jhula. Return to Haridwar/Dehradun for onward journey home." }
        ]
    },
    {
        id: "badri-kedar",
        title: "Badrinath Kedarnath Do Dham Yatra",
        category: "domestic",
        location: "uttarakhand",
        duration: "8 Days / 7 Nights",
        price: "₹24,000",
        rating: "4.9",
        reviews: "32 reviews",
        img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80",
        bannerImg: "https://images.unsplash.com/photo-1545638190-4e0ff24729f2?auto=format&fit=crop&w=1200&q=80",
        description: "A specially curated spiritual pilgrimage covering Kedarnath and Badrinath shrines. Designed for senior citizens and families desiring comfortable accommodations, pure vegetarian meals, and guided tour management.",
        inclusions: [
            "Comfortable, hygienic hotels near both temples",
            "100% Pure Veg Home-Style Meals (Jain options available)",
            "Sanitized AC Cabs/Temp Traveler for mountain terrains",
            "VIP Darshan assistance at Kedarnath & Badrinath",
            "First aid kit, oxygen cylinders support in vehicles"
        ],
        itinerary: [
            { day: "Day 1", title: "Haridwar to Guptkashi", desc: "Drive along the scenic Mandakini River. Arrive at Guptkashi and check in at hotel." },
            { day: "Day 2-3", title: "Kedarnath Darshan", desc: "Trek from Gaurikund to Kedarnath Dham. Witness evening/morning Aarti, stay in Kedarnath valley." },
            { day: "Day 4", title: "Return to Pipalkoti", desc: "Trek back to Gaurikund. Relaxing drive to Pipalkoti/Joshimath for overnight stay." },
            { day: "Day 5-6", title: "Badrinath Darshan & Mana Village", desc: "Travel to Badrinath, take bath in Tapt Kund, visit temple. Discover Mana, the last Indian village." },
            { day: "Day 7-8", title: "Rishikesh Sightseeing & Return", desc: "Drive back to Rishikesh. Explore local markets and sights. Drop-off at Haridwar railway station." }
        ]
    },
    {
        id: "kashmir",
        title: "Kashmir Paradise Group Tour",
        category: "domestic",
        location: "kashmir",
        duration: "7 Days / 6 Nights",
        price: "₹28,500",
        rating: "5.0",
        reviews: "75 reviews",
        img: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=600&q=80",
        bannerImg: "https://images.unsplash.com/photo-1595841696667-aa9611f365d9?auto=format&fit=crop&w=1200&q=80",
        description: "Experience the ultimate heaven on Earth. Stay in cozy Srinagar houseboats, witness snow fields in Gulmarg, and walk through pine forests in Pahalgam. Our special group tour guarantees delicious pure vegetarian meals prepared by local veg chefs.",
        inclusions: [
            "5 Nights Premium Hotel Rooms + 1 Night Deluxe Dal Lake Houseboat",
            "All vegetarian meals - Breakfast, Lunch, High Tea & Dinner",
            "Shikara Ride on Dal Lake (complimentary 1 hour)",
            "Airport Pick up & Drop off in Srinagar",
            "Internal tour transport via luxury Coach / Innova Cabs",
            "Local guides and Gondola Cable Car booking support"
        ],
        itinerary: [
            { day: "Day 1", title: "Srinagar Arrival & Houseboat Stay", desc: "Arrive at Srinagar airport. Transfer to Deluxe houseboat. Enjoy a romantic evening Shikara ride on Dal Lake." },
            { day: "Day 2", title: "Srinagar Local Garden Sightseeing", desc: "Visit Mughal Gardens - Shalimar Bagh, Nishat Bagh, and Chashme Shahi. Seek blessings at Shankaracharya Temple." },
            { day: "Day 3", title: "Day Tour to Gulmarg (Meadow of Flowers)", desc: "Excursion to Gulmarg. Take the world-famous Gondola ride (Cable Car Phase 1 & 2) and try snow skiing." },
            { day: "Day 4-5", title: "Pahalgam Valley Exploration", desc: "Drive to Pahalgam. Enroute visit saffron fields. Explore Betaab Valley, Aru Valley, and Chandanwari via local jeeps." },
            { day: "Day 6", title: "Sonamarg Meadow excursion", desc: "Drive to Sonamarg (Meadow of Gold). Walk to Thajiwas Glacier or take a pony ride to the river streams." },
            { day: "Day 7", title: "Departure from Srinagar", desc: "After breakfast, pack your bags and head to Srinagar Airport for your journey back home." }
        ]
    },
    {
        id: "bhutan",
        title: "Bhutan Kingdom Wonders Tour",
        category: "international",
        location: "bhutan",
        duration: "7 Days / 6 Nights",
        price: "₹32,000",
        rating: "4.9",
        reviews: "60 reviews",
        img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80",
        bannerImg: "https://images.unsplash.com/photo-1578593139888-39622e2047de?auto=format&fit=crop&w=1200&q=80",
        description: "Travel to the Land of the Thunder Dragon. Explore Thimphu's modern culture, Punakha's ancient Dzongs, and hike to the world-renowned Tiger's Nest Monastery in Paro. 100% Indian vegetarian catering throughout the tour.",
        inclusions: [
            "Fascinating hotels in Paro, Thimphu & Punakha",
            "Pure Veg Indian Meals (Jain choices included)",
            "Bhutan entry permits, tourist visa process assistance",
            "Bilingual English/Hindi speaking certified Bhutanese guide",
            "All transfers in clean private mini-coaches"
        ],
        itinerary: [
            { day: "Day 1", title: "Paro to Thimphu", desc: "Arrive at Paro. Beautiful drive along the river to Thimphu, the capital city. Check in at hotel." },
            { day: "Day 2", title: "Thimphu Sightseeing", desc: "Explore Buddha Dordenma Statue, Tashichho Dzong, National Library, and Simply Bhutan museum." },
            { day: "Day 3", title: "Thimphu to Punakha via Dochula", desc: "Drive through Dochula Pass (3,100m) with panoramic Himalayan views. Visit Punakha Dzong, the longest suspension bridge." },
            { day: "Day 4", title: "Punakha to Paro", desc: "Drive back to Paro. Visit Ta Dzong (National Museum) and Paro Rinpung Dzong." },
            { day: "Day 5", title: "Trek to Tiger's Nest (Taktsang)", desc: "Exhilarating trek up to the iconic Tiger's Nest Monastery built on a cliffside (pony rental available)." },
            { day: "Day 6-7", title: "Paro Local & Departure", desc: "Discover Drugyel Dzong, local Paro markets. Transfer to airport for departure." }
        ]
    },
    {
        id: "dubai",
        title: "Dubai Glamour Group Tour",
        category: "international",
        location: "dubai",
        duration: "6 Days / 5 Nights",
        price: "₹48,000",
        rating: "4.8",
        reviews: "54 reviews",
        img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80",
        bannerImg: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80",
        description: "Enjoy a luxury experience in the futuristic city of Dubai. This all-inclusive package includes Burj Khalifa observatory tickets, desert safaris, dhow cruise dinners, and delicious vegetarian options in Dubai's finest Indian restaurants.",
        inclusions: [
            "4-Star Premium Hotel Stays in Deira/Bur Dubai",
            "Indian Vegetarian Breakfast, Lunch, and Dinner",
            "Burj Khalifa 124th Floor Entry Tickets + Dubai Mall Aquarium",
            "Desert Safari with BBQ Veg Dinner & Tanoura Show",
            "Marina Dhow Cruise dinner with glass canopy views",
            "Dubai Visa charges + tourist insurance included"
        ],
        itinerary: [
            { day: "Day 1", title: "Arrival in Dubai & Marina Dhow Cruise", desc: "Meet on arrival. Evening Marina Dhow Cruise with buffet veg dinner, tanoura dance, and skyline views." },
            { day: "Day 2", title: "Dubai City Tour & Burj Khalifa", desc: "Half-day city tour (Jumeirah Mosque, Burj Al Arab backdrop, Palm Island). Afternoon visit to Burj Khalifa 124th floor." },
            { day: "Day 3", title: "Desert Safari Adventure", desc: "Afternoon 4x4 dune bashing, camel rides, sandboarding. Enjoy sunset and dinner at desert camp." },
            { day: "Day 4", title: "Future Museum & Dubai Frame", desc: "Visit the spectacular Museum of the Future and stand high on the glass floor at Dubai Frame." },
            { day: "Day 5-6", title: "Miracle Garden & Departure", desc: "Wander through the flower arches of Miracle Garden. Airport drop-off after souvenir shopping." }
        ]
    },
    {
        id: "nepal",
        title: "Nepal Heritage & Scenic Tour",
        category: "international",
        location: "nepal",
        duration: "6 Days / 5 Nights",
        price: "₹19,500",
        rating: "4.7",
        reviews: "28 reviews",
        img: "https://images.unsplash.com/photo-1548425121-6cd7243b785e?auto=format&fit=crop&w=600&q=80",
        bannerImg: "https://images.unsplash.com/photo-1526712306191-236b2f76b247?auto=format&fit=crop&w=1200&q=80",
        description: "A cultural exploration of Kathmandu combined with the scenic lakes and mountain views of Pokhara. Ideal for families wanting a spiritual, natural, and relaxed vacation. Features 100% pure vegetarian meals daily.",
        inclusions: [
            "Comfortable double-sharing hotel stays",
            "Pure Veg Breakfast, Lunch & Dinner",
            "Pashupatinath Temple & Boudhanath Stupa entry permits",
            "Boat ride on Phewa Lake Pokhara",
            "All transfers in private AC vehicle"
        ],
        itinerary: [
            { day: "Day 1", title: "Arrival in Kathmandu", desc: "Welcome at airport. Transfer to hotel. Relax and stroll around Thamel markets." },
            { day: "Day 2", title: "Kathmandu Valley Tour", desc: "Visit sacred Pashupatinath Temple, Boudhanath Stupa, and the ancient Patan Durbar Square." },
            { day: "Day 3", title: "Kathmandu to Pokhara", desc: "Scenic drive to Pokhara (Lake City). Enroute visit Manakamana Temple via cable car." },
            { day: "Day 4", title: "Pokhara Sightseeing", desc: "Sunrise at Sarangkot. Visit Davis Fall, Gupteshwor Cave, and enjoy boating on Phewa Lake." },
            { day: "Day 5-6", title: "Return to Kathmandu & Departure", desc: "Drive back to Kathmandu. Free afternoon for local handicraft shopping. Drop-off at airport." }
        ]
    },
    {
        id: "thailand",
        title: "Thailand Island Treasures Tour",
        category: "international",
        location: "thailand",
        duration: "6 Days / 5 Nights",
        price: "₹34,500",
        rating: "4.8",
        reviews: "42 reviews",
        img: "https://images.unsplash.com/photo-1528181304800-2f1908c3951f?auto=format&fit=crop&w=600&q=80",
        bannerImg: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1200&q=80",
        description: "Unwind on Pattaya's beautiful sandy shores and tour Bangkok's famous gilded Buddhist temples. Includes speed boat rides, coral islands, cabaret shows, and gourmet vegetarian meals curated by Indian restaurants.",
        inclusions: [
            "Pattaya Premium Sea View Hotel + Bangkok Center Hotel",
            "Delectable vegetarian meals from authentic Indian caterers",
            "Coral Island Tour in speed boat with Indian buffet lunch",
            "Alcazar Cabaret Show VIP ticket",
            "Bangkok Golden Buddha & Marble Temple tour",
            "Comfortable private airport transfers"
        ],
        itinerary: [
            { day: "Day 1", title: "Bangkok to Pattaya", desc: "Land in Bangkok, road transfer to Pattaya beach city. Stroll around Walking Street." },
            { day: "Day 2", title: "Coral Island Speedboat Tour", desc: "Take a speedboat to Coral Island. Spend the morning parasailing, jet-skiing, or swimming. Indian veg buffet lunch." },
            { day: "Day 3", title: "Nong Nooch Tropical Garden & Alcazar Show", desc: "Explore botanical gardens and watch traditional Thai dances. Enjoy the Alcazar Cabaret Show in the evening." },
            { day: "Day 4", title: "Pattaya to Bangkok", desc: "Drive back to Bangkok. Visit Wat Traimit (Golden Buddha) and Wat Benchamabophit (Marble Temple)." },
            { day: "Day 5-6", title: "Safari World & Departure", desc: "Full day tour of Safari World & Marine Park with animal shows. Airport transfer for departure." }
        ]
    },
    {
        id: "rajasthan",
        title: "Rajasthan Heritage & Royal Tour",
        category: "domestic",
        location: "rajasthan",
        duration: "7 Days / 6 Nights",
        price: "₹18,500",
        rating: "4.9",
        reviews: "38 reviews",
        img: "https://images.unsplash.com/photo-1477584308802-e9c378852d9a?auto=format&fit=crop&w=600&q=80",
        bannerImg: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
        description: "Immerse yourself in the royal legacy of Rajasthan. Traverse the forts of Jaipur, the blue alleys of Jodhpur, and Udaipur's serene lakes. Savor authentic Rajasthani Dal Baati Churma cooked in pure ghee.",
        inclusions: [
            "Jaipur, Jodhpur & Udaipur Deluxe hotels",
            "100% Veg meals, highlighting local Marwari cuisines",
            "Elephant ride at Amer Fort + Lake Pichola boating",
            "AC vehicle for all inter-city sightseeing",
            "Professional local guides at historic monuments"
        ],
        itinerary: [
            { day: "Day 1", title: "Jaipur - Pink City Arrival", desc: "Arrive in Jaipur, transfer to hotel. Visit Birla Temple and enjoy dinner at Chokhi Dhani." },
            { day: "Day 2", title: "Jaipur Forts Sightseeing", desc: "Visit Hawa Mahal, Jal Mahal, City Palace, Jantar Mantar observatory, and climb Amer Fort." },
            { day: "Day 3", title: "Jaipur to Jodhpur", desc: "Drive to Jodhpur (Blue City). Visit Umaid Bhawan Palace and watch sunset from Mehrangarh Fort." },
            { day: "Day 4", title: "Jodhpur to Udaipur via Ranakpur", desc: "Drive to Udaipur. Enroute visit the beautifully carved Jain Temples of Ranakpur." },
            { day: "Day 5-7", title: "Udaipur Lakes & Departure", desc: "Tour City Palace, Saheliyon-ki-Bari, and take a sunset boat ride on Lake Pichola. Drop at Udaipur/Jaipur." }
        ]
    },
    {
        id: "kerala",
        title: "Kerala Backwaters & Houseboat Tour",
        category: "domestic",
        location: "kerala",
        duration: "6 Days / 5 Nights",
        price: "₹21,500",
        rating: "4.9",
        reviews: "45 reviews",
        img: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80",
        bannerImg: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
        description: "Explore the Venice of the East. Float along serene backwaters in a luxury Alleppey houseboat, walk through the mist-covered tea plantations of Munnar, and visit Kovalam's golden beaches. A perfect nature escape with 100% pure veg meals.",
        inclusions: [
            "1 Night Premium Alleppey Houseboat + 4 Nights Deluxe Hotel rooms",
            "100% Pure Veg daily meals cooked fresh",
            "Cochin, Munnar, Thekkady & Alleppey tours",
            "Sunderban style boating & Periyar Wildlife Safari tickets",
            "Private AC Tour Cab for all transfers"
        ],
        itinerary: [
            { day: "Day 1", title: "Cochin Arrival & Munnar Drive", desc: "Pick up from Cochin Airport. Drive through scenic Valara and Cheeyappara waterfalls to Munnar. Check in at resort." },
            { day: "Day 2", title: "Munnar Tea Gardens Sightseeing", desc: "Visit Eravikulam National Park (Nilgiri Tahr), Mattupetty Dam, Echo Point, and stroll through Munnar tea gardens." },
            { day: "Day 3", title: "Munnar to Thekkady Hill Station", desc: "Drive to Thekkady. Visit spice plantations and explore Periyar Lake Wildlife Sanctuary via local boat safari." },
            { day: "Day 4", title: "Thekkady to Alleppey Houseboat", desc: "Drive to Alleppey. Board your private luxury houseboat. Cruise through palm-fringed canals, enjoying traditional veg meals." },
            { day: "Day 5", title: "Alleppey to Kovalam Beach", desc: "Transfer to Kovalam. Relax on Lighthouse Beach, watch sunset, and explore local shopping streets." },
            { day: "Day 6", title: "Trivandrum Sightseeing & Departure", desc: "Visit Sri Padmanabhaswamy Temple. Transfer to Trivandrum Airport for departure." }
        ]
    }
];;

/* ==========================================
   DOM ELEMENTS SELECTORS
   ========================================== */
const navbar = document.getElementById("main-navbar");
const navToggle = document.getElementById("nav-toggle-btn");
const navMenu = document.getElementById("nav-menu-links");
const navLinks = document.querySelectorAll(".nav-link");
const packagesContainer = document.getElementById("packages-container");
const filterButtons = document.querySelectorAll(".filter-btn");

// Modals
const packageModal = document.getElementById("package-detail-modal");
const modalClose = document.getElementById("btn-modal-close");
const privacyModal = document.getElementById("privacy-modal");
const privacyClose = document.getElementById("btn-privacy-close");
const privacyLink = document.getElementById("btn-privacy-link");

// Search Widget
const searchBtn = document.getElementById("btn-search-tours");
const searchDestInput = document.getElementById("search-dest");
const searchTypeSelect = document.getElementById("search-type");
const searchDateSelect = document.getElementById("search-date");

// Contact Form
const contactForm = document.getElementById("tour-inquiry-form");

/* ==========================================
   SPA ROUTING SYSTEM & NAVIGATION ACTIONS
   ========================================== */
function handleRouting() {
    let pageId = window.location.hash.substring(1) || "home";
    const validPages = ["home", "about", "packages", "destinations", "testimonials", "contact"];
    
    if (!validPages.includes(pageId)) {
        pageId = "home";
    }
    
    const pageWrappers = document.querySelectorAll(".page-wrapper");
    const targetWrapper = document.getElementById(`${pageId}-page`);
    
    if (targetWrapper) {
        // Deactivate all page wrappers
        pageWrappers.forEach(w => w.classList.remove("active-page"));
        
        // Activate target wrapper
        targetWrapper.classList.add("active-page");
        
        // Update active class on nav links
        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${pageId}`) {
                link.classList.add("active");
            }
        });
        
        // Close modal if open on routing
        if (packageModal) {
            packageModal.classList.remove("active");
        }
        document.body.style.overflow = "auto";
        
        // Force solid navbar background on all pages except Home
        if (pageId === "home") {
            if (window.scrollY > 50) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        } else {
            navbar.classList.add("scrolled");
        }
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: "instant" });
    }
}

// Listen to Hash Changes
window.addEventListener("hashchange", handleRouting);

window.addEventListener("DOMContentLoaded", () => {
    renderPackages(TOUR_PACKAGES);
    handleRouting();
    setupScrollAnimations();
});

// Mobile Navbar Toggle
if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        navToggle.classList.toggle("active");
        
        // Animated Hamburguer Icon
        const bars = navToggle.querySelectorAll(".bar");
        if (navMenu.classList.contains("active")) {
            bars[0].style.transform = "rotate(-45deg) translate(-5px, 6px)";
            bars[1].style.opacity = "0";
            bars[2].style.transform = "rotate(45deg) translate(-5px, -6px)";
        } else {
            bars[0].style.transform = "none";
            bars[1].style.opacity = "1";
            bars[2].style.transform = "none";
        }
    });
}

// Close mobile menu on click nav link
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        if (navMenu.classList.contains("active")) {
            navMenu.classList.remove("active");
            navToggle.classList.remove("active");
            const bars = navToggle.querySelectorAll(".bar");
            bars[0].style.transform = "none";
            bars[1].style.opacity = "1";
            bars[2].style.transform = "none";
        }
    });
});

// Header Scrolled Glassmorphism effect
window.addEventListener("scroll", () => {
    const pageId = window.location.hash.substring(1) || "home";
    if (pageId === "home") {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    } else {
        navbar.classList.add("scrolled");
    }
});


/* ==========================================
   RENDER & FILTER PACKAGES
   ========================================== */
function renderPackages(packages) {
    if (!packagesContainer) return;
    
    packagesContainer.innerHTML = "";
    
    if (packages.length === 0) {
        packagesContainer.innerHTML = `
            <div class="no-packages-found">
                <i class="fa-solid fa-plane-slash"></i>
                <h3>No packages found</h3>
                <p>Try searching for a different destination or check back later!</p>
            </div>
        `;
        return;
    }
    
    packages.forEach(pkg => {
        const card = document.createElement("div");
        card.className = "package-card";
        card.setAttribute("data-id", pkg.id);
        card.setAttribute("data-category", pkg.category);
        
        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${pkg.img}" alt="${pkg.title}">
                <div class="card-badges">
                    <span class="card-badge duration">${pkg.duration.split(" / ")[0]}</span>
                    <span class="card-badge price">${pkg.price}</span>
                </div>
                <div class="card-badge-veg">
                    <i class="fa-solid fa-leaf"></i> 100% Veg
                </div>
            </div>
            <div class="card-body">
                <span class="card-category">${pkg.category === 'domestic' ? 'Domestic Tour' : 'International Tour'}</span>
                <h3>${pkg.title}</h3>
                <p class="card-desc">${pkg.description}</p>
                <div class="card-footer">
                    <div class="card-rating">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <span>5.0</span>
                    </div>
                    <span class="card-cta-link">View Details <i class="fa-solid fa-arrow-right"></i></span>
                </div>
            </div>
        `;
        
        // Click to open detailed modal
        card.addEventListener("click", () => openPackageModal(pkg.id));
        packagesContainer.appendChild(card);
    });
}

// Combined Filter Logic (Tab + Location Dropdown)
function applyFilters() {
    const activeTab = document.querySelector(".filter-btn.active");
    const tabFilter = activeTab ? activeTab.getAttribute("data-filter") : "all";
    
    const locationSelect = document.getElementById("location-filter-select");
    const locationFilter = locationSelect ? locationSelect.value : "all";
    
    let results = TOUR_PACKAGES;
    
    // 1. Filter by category tab
    if (tabFilter !== "all") {
        results = results.filter(p => p.category === tabFilter);
    }
    
    // 2. Filter by location dropdown
    if (locationFilter !== "all") {
        results = results.filter(p => p.location === locationFilter);
    }
    
    renderPackages(results);
}

// Category filter tabs
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        applyFilters();
    });
});

// Location Filter Dropdown Change
const locationFilterSelect = document.getElementById("location-filter-select");
if (locationFilterSelect) {
    locationFilterSelect.addEventListener("change", applyFilters);
}

// Quick trigger filters from other links (e.g. footer)
window.triggerFilter = function(category) {
    // Switch to packages page first
    window.location.hash = "packages";
    
    // Reset location select to "all" to avoid filter conflicts
    const locationSelect = document.getElementById("location-filter-select");
    if (locationSelect) {
        locationSelect.value = "all";
    }
    
    // Slight delay to ensure the DOM updates before clicking
    setTimeout(() => {
        filterButtons.forEach(btn => {
            if (btn.getAttribute("data-filter") === category) {
                btn.click();
            }
        });
    }, 100);
};

/* ==========================================
   SEARCH ENGINE ACTIONS
   ========================================== */
if (searchBtn) {
    searchBtn.addEventListener("click", () => {
        const query = searchDestInput.value.toLowerCase().trim();
        const durationSelect = searchDateSelect.value;
        
        let results = TOUR_PACKAGES;
        
        // Filter by Query
        if (query !== "") {
            results = results.filter(p => 
                p.title.toLowerCase().includes(query) || 
                p.description.toLowerCase().includes(query)
            );
        }
        
        // Filter by Duration
        if (durationSelect !== "any") {
            results = results.filter(p => {
                const daysNum = parseInt(p.duration.match(/\d+/)[0]);
                if (durationSelect === "short") return daysNum <= 5;
                if (durationSelect === "medium") return daysNum >= 6 && daysNum <= 9;
                if (durationSelect === "long") return daysNum >= 10;
                return true;
            });
        }
        
        // Redirect to packages page
        window.location.hash = "packages";
        
        // Reset location dropdown to 'all' to avoid search override conflicts
        const locationSelect = document.getElementById("location-filter-select");
        if (locationSelect) {
            locationSelect.value = "all";
        }
        
        // Reset category buttons filter to 'all' to show search results correctly
        filterButtons.forEach(b => b.classList.remove("active"));
        filterButtons[0].classList.add("active");
        
        renderPackages(results);
    });
}

/* ==========================================
   DYNAMIC MODAL CONTROLLER
   ========================================== */
function openPackageModal(id) {
    const pkg = TOUR_PACKAGES.find(p => p.id === id);
    if (!pkg) return;
    
    // Render Modal details
    document.getElementById("modal-banner-img").style.backgroundImage = `url('${pkg.bannerImg}')`;
    document.getElementById("modal-duration-tag").textContent = pkg.duration;
    document.getElementById("modal-category-tag").textContent = pkg.category === "domestic" ? "Domestic Tour" : "International Tour";
    document.getElementById("modal-title").textContent = pkg.title;
    document.getElementById("modal-price-tag").textContent = pkg.price;
    document.getElementById("modal-description").textContent = pkg.description;
    
    // Inclusions
    const inclusionsUl = document.getElementById("modal-inclusions");
    inclusionsUl.innerHTML = "";
    pkg.inclusions.forEach(inc => {
        const li = document.createElement("li");
        li.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${inc}`;
        inclusionsUl.appendChild(li);
    });
    
    // Itinerary Timeline
    const itineraryDiv = document.getElementById("modal-itinerary");
    itineraryDiv.innerHTML = "";
    pkg.itinerary.forEach(item => {
        const itItem = document.createElement("div");
        itItem.className = "timeline-item";
        itItem.innerHTML = `
            <div class="timeline-marker"></div>
            <h4>${item.day}: ${item.title}</h4>
            <p>${item.desc}</p>
        `;
        itineraryDiv.appendChild(itItem);
    });
    
    // prefills
    const waText = encodeURIComponent(`Hi Vidhyashree Travels, I'm visiting your website and interested in booking the "${pkg.title}" (${pkg.duration}). Please share the tour cost, upcoming departure dates, and seats availability.`);
    document.getElementById("modal-wa-cta").href = `https://wa.me/919827172993?text=${waText}`;
    
    // Form action fallback
    const formCta = document.getElementById("modal-form-cta");
    formCta.addEventListener("click", () => {
        packageModal.classList.remove("active");
        document.body.style.overflow = "auto";
        const formDest = document.getElementById("form-destination");
        if (formDest) {
            // Find matches and select
            for (let i = 0; i < formDest.options.length; i++) {
                if (formDest.options[i].text.toLowerCase().includes(pkg.title.split(" ")[0].toLowerCase())) {
                    formDest.selectedIndex = i;
                    break;
                }
            }
        }
    });
    
    // Open Modal
    packageModal.classList.add("active");
    document.body.style.overflow = "hidden"; // Prevent background scroll
}

// Close Modal
if (modalClose) {
    modalClose.addEventListener("click", () => {
        packageModal.classList.remove("active");
        document.body.style.overflow = "auto";
    });
}

window.addEventListener("click", (e) => {
    if (e.target === packageModal) {
        packageModal.classList.remove("active");
        document.body.style.overflow = "auto";
    }
    if (e.target === privacyModal) {
        privacyModal.classList.remove("active");
    }
});

// ESC key listener to close modal
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        packageModal.classList.remove("active");
        privacyModal.classList.remove("active");
        document.body.style.overflow = "auto";
    }
});

/* ==========================================
   PRIVACY POLICY CONTROL
   ========================================== */
if (privacyLink && privacyModal && privacyClose) {
    privacyLink.addEventListener("click", (e) => {
        e.preventDefault();
        privacyModal.classList.add("active");
    });
    privacyClose.addEventListener("click", () => {
        privacyModal.classList.remove("active");
    });
}

/* ==========================================
   GALLERY FILTER
   ========================================== */
window.filterGallery = function(category) {
    const items = document.querySelectorAll(".gallery-item");
    const tabs = document.querySelectorAll(".gallery-tab");
    
    // Active tabs styling
    tabs.forEach(tab => {
        tab.classList.remove("active");
        if (tab.getAttribute("onclick").includes(category)) {
            tab.classList.add("active");
        }
    });
    
    items.forEach(item => {
        if (item.getAttribute("data-category") === category) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
};

/* ==========================================
   CONTACT FORM HANDLER
   ========================================== */
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const name = document.getElementById("form-name").value;
        const phone = document.getElementById("form-phone").value;
        const email = document.getElementById("form-email").value || "N/A";
        const destSelect = document.getElementById("form-destination");
        const destination = destSelect.options[destSelect.selectedIndex]?.text || "General Inquiry";
        const travelers = document.getElementById("form-travelers").value || "Not specified";
        const message = document.getElementById("form-message").value || "No special requests.";
        
        // WhatsApp prefilled formatting
        const text = `*New Tour Inquiry - Vidhyashree Travels*\n\n` +
                     `👤 *Name:* ${name}\n` +
                     `📞 *Phone:* ${phone}\n` +
                     `📧 *Email:* ${email}\n` +
                     `✈️ *Destination:* ${destination}\n` +
                     `👥 *Travelers:* ${travelers}\n` +
                     `📝 *Requirements:* ${message}`;
        
        const waUrl = `https://wa.me/919827172993?text=${encodeURIComponent(text)}`;
        
        // Open in new tab
        window.open(waUrl, "_blank");
        
        // Reset form
        contactForm.reset();
        alert("Thank you for your inquiry! Your request has been compiled. We are opening WhatsApp to submit it to our tour advisor.");
    });
}

/* ==========================================
   SCROLL EFFECTS / LAZY REVEAL MOCKUP
   ========================================== */
function setupScrollAnimations() {
    const elements = document.querySelectorAll(".feature-card, .package-card, .dest-card, .testimonial-card");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });
    
    elements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(25px)";
        el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
        observer.observe(el);
    });
}
