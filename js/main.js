/* ========================================
   GameVault - Main JavaScript
   ======================================== */

// ========================================
// Navigation
// ========================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

// Sticky navbar on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// ========================================
// Particle Effect (Hero Section)
// ========================================
const particlesContainer = document.getElementById('particles');

if (particlesContainer) {
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particle.style.opacity = Math.random() * 0.5 + 0.1;
        particle.style.width = (Math.random() * 4 + 2) + 'px';
        particle.style.height = particle.style.width;
        particlesContainer.appendChild(particle);
    }
}

// ========================================
// Floating Action Buttons
// ========================================
const fabTop = document.getElementById('fabTop');
const fabNav = document.getElementById('fabNav');
const fabRandom = document.getElementById('fabRandom');
const quickNavModal = document.getElementById('quickNavModal');
const modalClose = document.getElementById('modalClose');

// Back to top FAB visibility
window.addEventListener('scroll', () => {
    if (fabTop) {
        if (window.scrollY > 500) {
            fabTop.classList.add('visible');
        } else {
            fabTop.classList.remove('visible');
        }
    }
});

// Back to top action
if (fabTop) {
    fabTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Quick nav modal
if (fabNav && quickNavModal) {
    fabNav.addEventListener('click', () => {
        quickNavModal.classList.add('active');
    });
}

if (modalClose && quickNavModal) {
    modalClose.addEventListener('click', () => {
        quickNavModal.classList.remove('active');
    });
}

// Close modal on overlay click
if (quickNavModal) {
    quickNavModal.addEventListener('click', (e) => {
        if (e.target === quickNavModal) {
            quickNavModal.classList.remove('active');
        }
    });
}

// Random game/navigation
if (fabRandom) {
    const pages = ['games.html', 'origins.html', 'mechanics.html', 'developers.html'];
    fabRandom.addEventListener('click', (e) => {
        e.preventDefault();
        const randomPage = pages[Math.floor(Math.random() * pages.length)];
        window.location.href = randomPage;
    });
}

// ========================================
// Newsletter Form
// ========================================
const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        alert(`Thank you for subscribing with ${email}! You'll receive our next newsletter soon.`);
        newsletterForm.reset();
    });
}

// ========================================
// Search Functionality
// ========================================
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

// Search data - comprehensive database of all content
const searchData = {
    games: [
        { title: "The Witcher 3: Wild Hunt", year: "2015", developer: "CD Projekt Red", genre: "RPG", tags: ["open world", "rpg", "fantasy", "geralt", "choices"], url: "games.html" },
        { title: "Super Mario Bros.", year: "1985", developer: "Nintendo", genre: "Platformer", tags: ["platformer", "nintendo", "mario", "classic", "nes"], url: "games.html" },
        { title: "God of War", year: "2018", developer: "Santa Monica Studio", genre: "Action", tags: ["action", "adventure", "kratos", "mythology", "playstation"], url: "games.html" },
        { title: "Baldur's Gate 3", year: "2023", developer: "Larian Studios", genre: "RPG", tags: ["rpg", "d&d", "fantasy", "turn-based", "choices"], url: "games.html" },
        { title: "Minecraft", year: "2011", developer: "Mojang", genre: "Sandbox", tags: ["sandbox", "survival", "crafting", "building", "indie"], url: "games.html" },
        { title: "Halo 3", year: "2007", developer: "Bungie", genre: "FPS", tags: ["fps", "shooter", "xbox", "multiplayer", "sci-fi"], url: "games.html" },
        { title: "Elden Ring", year: "2022", developer: "FromSoftware", genre: "RPG", tags: ["souls-like", "open world", "rpg", "challenging", "fantasy"], url: "games.html" },
        { title: "The Legend of Zelda: Ocarina of Time", year: "1998", developer: "Nintendo", genre: "Adventure", tags: ["adventure", "zelda", "nintendo", "3d", "classic"], url: "games.html" },
        { title: "Doom", year: "1993", developer: "id Software", genre: "FPS", tags: ["fps", "shooter", "classic", "pc", "demons"], url: "games.html" },
        { title: "StarCraft II", year: "2010", developer: "Blizzard", genre: "RTS", tags: ["rts", "strategy", "sci-fi", "esports", "multiplayer"], url: "games.html" },
        { title: "Hades", year: "2020", developer: "Supergiant Games", genre: "Roguelike", tags: ["roguelike", "indie", "mythology", "action", "dungeon"], url: "games.html" },
        { title: "Mass Effect 2", year: "2010", developer: "BioWare", genre: "RPG", tags: ["rpg", "sci-fi", "choices", "squad", "space"], url: "games.html" },
        { title: "The Last of Us", year: "2013", developer: "Naughty Dog", genre: "Action", tags: ["action", "story", "zombies", "survival", "playstation"], url: "games.html" },
        { title: "Dark Souls", year: "2011", developer: "FromSoftware", genre: "RPG", tags: ["souls-like", "challenging", "rpg", "dark fantasy", "combat"], url: "games.html" },
        { title: "Grand Theft Auto V", year: "2013", developer: "Rockstar Games", genre: "Action", tags: ["open world", "action", "crime", "multiplayer", "sandbox"], url: "games.html" },
        { title: "Red Dead Redemption 2", year: "2018", developer: "Rockstar Games", genre: "Action", tags: ["open world", "western", "story", "action", "adventure"], url: "games.html" },
        { title: "Portal 2", year: "2011", developer: "Valve", genre: "Puzzle", tags: ["puzzle", "fps", "co-op", "sci-fi", "portal"], url: "games.html" },
        { title: "Skyrim", year: "2011", developer: "Bethesda", genre: "RPG", tags: ["rpg", "open world", "fantasy", "dragons", "modding"], url: "games.html" },
        { title: "Fortnite", year: "2017", developer: "Epic Games", genre: "Battle Royale", tags: ["battle royale", "multiplayer", "building", "free-to-play", "competitive"], url: "games.html" },
        { title: "League of Legends", year: "2009", developer: "Riot Games", genre: "MOBA", tags: ["moba", "multiplayer", "esports", "competitive", "strategy"], url: "games.html" }
    ],
    mechanics: [
        { title: "Health Bars", origin: "Dungeon (1975)", category: "Core Systems", tags: ["health", "ui", "vitality", "damage", "core"], url: "mechanics.html" },
        { title: "Experience Points (XP)", origin: "Dungeon (1975)", category: "Progression", tags: ["xp", "leveling", "progression", "rpg", "stats"], url: "mechanics.html" },
        { title: "Quick Time Events (QTE)", origin: "Dragon's Lair (1983)", category: "Combat", tags: ["qte", "timed", "cinematic", "action", "prompts"], url: "mechanics.html" },
        { title: "Open World", origin: "Elite (1984)", category: "World & Exploration", tags: ["open world", "exploration", "non-linear", "sandbox", "freedom"], url: "mechanics.html" },
        { title: "Skill Trees", origin: "Diablo (1996)", category: "Progression", tags: ["skills", "progression", "upgrades", "abilities", "customization"], url: "mechanics.html" },
        { title: "Battle Royale", origin: "ARMA 2 Mod (2013)", category: "Multiplayer", tags: ["battle royale", "multiplayer", "competitive", "last-standing", "shrinking zone"], url: "mechanics.html" },
        { title: "Procedural Generation", origin: "Rogue (1980)", category: "World & Exploration", tags: ["procedural", "random", "generation", "roguelike", "infinite"], url: "mechanics.html" },
        { title: "Cover Systems", origin: "Kill.Switch (2003)", category: "Combat", tags: ["cover", "tactical", "shooter", "positioning", "defense"], url: "mechanics.html" },
        { title: "Crafting Systems", origin: "Early RPGs (1980s)", category: "Progression", tags: ["crafting", "resources", "items", "creation", "survival"], url: "mechanics.html" },
        { title: "Gacha Mechanics", origin: "Japanese Mobile Games (2010s)", category: "Multiplayer", tags: ["gacha", "random", "monetization", "mobile", "loot"], url: "mechanics.html" },
        { title: "Lives System", origin: "Spacewar! Derivatives (1960s)", category: "Core Systems", tags: ["lives", "game over", "arcade", "attempts", "classic"], url: "mechanics.html" },
        { title: "Fast Travel", origin: "The Elder Scrolls Series", category: "World & Exploration", tags: ["fast travel", "teleport", "convenience", "traversal", "qol"], url: "mechanics.html" },
        { title: "Checkpoint System", origin: "1980s Platformers", category: "Core Systems", tags: ["checkpoint", "save", "progress", "respawn", "difficulty"], url: "mechanics.html" },
        { title: "Mini-map", origin: "1980s Racing Games", category: "UI", tags: ["minimap", "map", "navigation", "ui", "radar"], url: "mechanics.html" },
        { title: "Combo System", origin: "Beat 'em ups (1980s)", category: "Combat", tags: ["combo", "chain", "attacks", "fighting", "multiplier"], url: "mechanics.html" }
    ],
    developers: [
        { title: "Nintendo EPD", location: "Kyoto, Japan", founded: "1889", tags: ["nintendo", "mario", "zelda", "pokemon", "aaa"], url: "developers.html" },
        { title: "FromSoftware", location: "Tokyo, Japan", founded: "1986", tags: ["fromsoft", "souls", "elden ring", "sekiro", "aaa"], url: "developers.html" },
        { title: "CD Projekt Red", location: "Warsaw, Poland", founded: "1994", tags: ["cdpr", "witcher", "cyberpunk", "rpg", "aaa"], url: "developers.html" },
        { title: "Rockstar Games", location: "New York, USA", founded: "1998", tags: ["rockstar", "gta", "red dead", "open world", "aaa"], url: "developers.html" },
        { title: "Supergiant Games", location: "San Francisco, USA", founded: "2009", tags: ["supergiant", "hades", "bastion", "indie", "transistor"], url: "developers.html" },
        { title: "Team Cherry", location: "Adelaide, Australia", founded: "2014", tags: ["team cherry", "hollow knight", "indie", "metroidvania"], url: "developers.html" },
        { title: "ConcernedApe", location: "USA", founded: "2013", tags: ["concernedape", "stardew valley", "indie", "farming sim"], url: "developers.html" },
        { title: "Larian Studios", location: "Ghent, Belgium", founded: "1996", tags: ["larian", "baldurs gate", "divinity", "rpg", "aaa"], url: "developers.html" },
        { title: "Valve", location: "Washington, USA", founded: "1996", tags: ["valve", "half-life", "portal", "steam", "source"], url: "developers.html" },
        { title: "Blizzard", location: "California, USA", founded: "1991", tags: ["blizzard", "warcraft", "diablo", "overwatch", "aaa"], url: "developers.html" },
        { title: "id Software", location: "Texas, USA", founded: "1991", tags: ["id", "doom", "quake", "fps", "wolfenstein"], url: "developers.html" },
        { title: "Bungie", location: "Washington, USA", founded: "1991", tags: ["bungie", "halo", "destiny", "fps", "aaa"], url: "developers.html" }
    ],
    origins: [
        { title: "Tennis for Two", year: "1958", creator: "William Higinbotham", tags: ["first game", "oscilloscope", "tennis", "analog", "1950s"], url: "origins.html" },
        { title: "Spacewar!", year: "1962", creator: "Steve Russell", tags: ["first digital", "mainframe", "space", "multiplayer", "1960s"], url: "origins.html" },
        { title: "Pong", year: "1972", creator: "Atari", tags: ["arcade", "commercial", "tennis", "atari", "1970s"], url: "origins.html" },
        { title: "Atari 2600", year: "1977", creator: "Atari", tags: ["console", "cartridges", "home", "atari", "1970s"], url: "origins.html" },
        { title: "Pac-Man", year: "1980", creator: "Namco", tags: ["arcade", "icon", "maze", "namco", "1980s"], url: "origins.html" },
        { title: "Super Mario Bros.", year: "1985", creator: "Nintendo", tags: ["nes", "platformer", "mario", "nintendo", "1980s"], url: "origins.html" },
        { title: "Doom", year: "1993", creator: "id Software", tags: ["fps", "3d", "pc", "id software", "1990s"], url: "origins.html" },
        { title: "Super Mario 64", year: "1996", creator: "Nintendo", tags: ["3d", "platformer", "n64", "nintendo", "1990s"], url: "origins.html" },
        { title: "Xbox Live", year: "2001", creator: "Microsoft", tags: ["online", "xbox", "multiplayer", "microsoft", "2000s"], url: "origins.html" },
        { title: "World of Warcraft", year: "2004", creator: "Blizzard", tags: ["mmorpg", "wow", "blizzard", "subscription", "2000s"], url: "origins.html" },
        { title: "Minecraft", year: "2011", creator: "Mojang", tags: ["indie", "sandbox", "building", "mojang", "2010s"], url: "origins.html" },
        { title: "Battle Royale", year: "2017", creator: "Various", tags: ["battle royale", "pubg", "fortnite", "competitive", "2010s"], url: "origins.html" }
    ],
    technology: [
        { title: "Unreal Engine", creator: "Epic Games", tags: ["engine", "epic", "graphics", "fortnite", "aaa"], url: "technology.html" },
        { title: "Unity", creator: "Unity Technologies", tags: ["engine", "indie", "cross-platform", "c#", "mobile"], url: "technology.html" },
        { title: "Godot", creator: "Godot Community", tags: ["engine", "open source", "free", "gdscript", "indie"], url: "technology.html" },
        { title: "CryEngine", creator: "Crytek", tags: ["engine", "graphics", "crysis", "crytek", "pc"], url: "technology.html" },
        { title: "RE Engine", creator: "Capcom", tags: ["engine", "capcom", "resident evil", "internal", "aaa"], url: "technology.html" },
        { title: "Source Engine", creator: "Valve", tags: ["engine", "valve", "physics", "half-life", "portal"], url: "technology.html" },
        { title: "Ray Tracing", creator: "NVIDIA/AMD", tags: ["graphics", "lighting", "rtx", "realistic", "modern"], url: "technology.html" },
        { title: "DLSS", creator: "NVIDIA", tags: ["upscaling", "ai", "performance", "nvidia", "modern"], url: "technology.html" }
    ],
    culture: [
        { title: "Esports", tags: ["competitive", "tournaments", "professional", "league of legends", "csgo"], url: "culture.html" },
        { title: "Streaming", tags: ["twitch", "youtube", "content creators", "live", "broadcasting"], url: "culture.html" },
        { title: "Conventions", tags: ["e3", "gamescom", "pax", "tgs", "events"], url: "culture.html" },
        { title: "Fan Communities", tags: ["fan art", "cosplay", "fan fiction", "community", "creative"], url: "culture.html" },
        { title: "Modding", tags: ["mods", "workshop", "community content", "skyrim", "creation"], url: "culture.html" },
        { title: "Preservation", tags: ["emulation", "archives", "museums", "history", "retro"], url: "culture.html" },
        { title: "Speedrunning", tags: ["speedrun", "any%", "glitches", "competitive", "records"], url: "culture.html" },
        { title: "Game Pass", tags: ["subscription", "xbox", "microsoft", "cloud", "access"], url: "culture.html" }
    ]
};

// Search function
function performSearch(query) {
    if (!query || query.trim() === '') return [];
    
    const searchTerms = query.toLowerCase().split(' ').filter(term => term.length > 0);
    const results = [];
    
    // Search through all categories
    Object.keys(searchData).forEach(category => {
        searchData[category].forEach(item => {
            let score = 0;
            const searchText = `${item.title} ${item.tags.join(' ')} ${item.developer || item.creator || ''} ${item.year || item.founded || ''}`.toLowerCase();
            
            searchTerms.forEach(term => {
                // Exact title match = highest score
                if (item.title.toLowerCase().includes(term)) {
                    score += 10;
                }
                // Tag match = high score
                if (item.tags.some(tag => tag.includes(term))) {
                    score += 5;
                }
                // Developer/creator match
                if ((item.developer || item.creator || '').toLowerCase().includes(term)) {
                    score += 8;
                }
                // Year match
                if ((item.year || item.founded || '').includes(term)) {
                    score += 3;
                }
                // Partial text match
                if (searchText.includes(term)) {
                    score += 2;
                }
            });
            
            if (score > 0) {
                results.push({
                    ...item,
                    category,
                    score
                });
            }
        });
    });
    
    // Sort by relevance score
    results.sort((a, b) => b.score - a.score);
    
    return results.slice(0, 10); // Return top 10 results
}

// Create and show search results dropdown
function showSearchResults(results, input) {
    // Remove existing dropdown
    const existingDropdown = document.querySelector('.search-results-dropdown');
    if (existingDropdown) {
        existingDropdown.remove();
    }
    
    if (results.length === 0) {
        return;
    }
    
    const dropdown = document.createElement('div');
    dropdown.className = 'search-results-dropdown';
    dropdown.style.cssText = `
        position: absolute;
        top: 100%;
        right: 0;
        width: 400px;
        max-height: 500px;
        overflow-y: auto;
        background: var(--bg-secondary);
        border: 1px solid rgba(212, 175, 55, 0.2);
        border-radius: 12px;
        box-shadow: var(--shadow-lg);
        z-index: 1001;
        margin-top: 8px;
    `;
    
    results.forEach(result => {
        const resultItem = document.createElement('a');
        resultItem.href = result.url;
        resultItem.className = 'search-result-item';
        resultItem.style.cssText = `
            display: block;
            padding: 16px 20px;
            border-bottom: 1px solid rgba(212, 175, 55, 0.1);
            transition: background var(--transition-fast);
            text-decoration: none;
            color: inherit;
        `;
        resultItem.onmouseover = () => {
            resultItem.style.background = 'rgba(212, 175, 55, 0.1)';
        };
        resultItem.onmouseout = () => {
            resultItem.style.background = 'transparent';
        };
        
        resultItem.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                <h4 style="margin: 0; color: var(--text-primary); font-size: 1rem;">${result.title}</h4>
                <span style="background: rgba(212, 175, 55, 0.2); color: var(--accent-gold); padding: 2px 8px; border-radius: 10px; font-size: 0.75rem; text-transform: capitalize;">${result.category}</span>
            </div>
            <p style="margin: 0; color: var(--text-secondary); font-size: 0.85rem;">
                ${result.developer || result.creator || result.origin || result.tags.slice(0, 3).join(', ')}
            </p>
        `;
        
        dropdown.appendChild(resultItem);
    });
    
    // Add "View All" link
    const viewAll = document.createElement('a');
    viewAll.href = '#';
    viewAll.className = 'search-view-all';
    viewAll.style.cssText = `
        display: block;
        padding: 14px 20px;
        text-align: center;
        color: var(--accent-gold);
        font-weight: 600;
        text-decoration: none;
        border-top: 1px solid rgba(212, 175, 55, 0.1);
    `;
    viewAll.textContent = 'View All Results';
    dropdown.appendChild(viewAll);
    
    // Position dropdown relative to search input
    const searchContainer = input.closest('.nav-search') || input.parentElement;
    searchContainer.style.position = 'relative';
    searchContainer.appendChild(dropdown);
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function closeDropdown(e) {
        if (!searchContainer.contains(e.target)) {
            dropdown.remove();
            document.removeEventListener('click', closeDropdown);
        }
    });
}

// Search input handler
if (searchInput) {
    let debounceTimer;
    
    searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        const query = e.target.value;
        
        debounceTimer = setTimeout(() => {
            const results = performSearch(query);
            showSearchResults(results, e.target);
        }, 200);
    });
    
    // Handle Enter key to search
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = e.target.value;
            if (query.trim()) {
                const results = performSearch(query);
                if (results.length > 0) {
                    // Go to the most relevant result
                    window.location.href = results[0].url;
                }
            }
        }
    });
}

if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        searchInput.focus();
    });
}

// ========================================
// Filter Functionality (Games Page)
// ========================================
const genreFilter = document.getElementById('genreFilter');
const platformFilter = document.getElementById('platformFilter');
const decadeFilter = document.getElementById('decadeFilter');
const sortFilter = document.getElementById('sortFilter');
const gameCards = document.querySelectorAll('.game-card');

function filterGames() {
    const genre = genreFilter ? genreFilter.value : 'all';
    const platform = platformFilter ? platformFilter.value : 'all';
    const decade = decadeFilter ? decadeFilter.value : 'all';
    const sort = sortFilter ? sortFilter.value : 'rating';
    
    gameCards.forEach(card => {
        const cardGenre = card.dataset.genre;
        const cardPlatform = card.dataset.platform;
        const cardDecade = card.dataset.decade;
        
        let matchesGenre = genre === 'all' || cardGenre === genre;
        let matchesPlatform = platform === 'all' || cardPlatform.includes(platform);
        let matchesDecade = decade === 'all' || cardDecade === decade;
        
        if (matchesGenre && matchesPlatform && matchesDecade) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
    
    // Sort games
    if (sortFilter && gameCards.length > 0) {
        const gamesContainer = gameCards[0].parentElement;
        const cardsArray = Array.from(gameCards);
        
        cardsArray.sort((a, b) => {
            if (sort === 'rating') {
                return parseFloat(b.dataset.rating) - parseFloat(a.dataset.rating);
            } else if (sort === 'alpha') {
                return a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent);
            }
            return 0;
        });
        
        cardsArray.forEach(card => gamesContainer.appendChild(card));
    }
}

if (genreFilter) genreFilter.addEventListener('change', filterGames);
if (platformFilter) platformFilter.addEventListener('change', filterGames);
if (decadeFilter) decadeFilter.addEventListener('change', filterGames);
if (sortFilter) sortFilter.addEventListener('change', filterGames);

// ========================================
// Mechanics Category Filter
// ========================================
const tabBtns = document.querySelectorAll('.tab-btn');
const mechanicCards = document.querySelectorAll('.mechanic-card');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active tab
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const category = btn.dataset.category;
        
        mechanicCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ========================================
// Blog Category Filter
// ========================================
const blogFilters = document.querySelectorAll('.blog-filter');
const blogCards = document.querySelectorAll('.blog-card');

blogFilters.forEach(filter => {
    filter.addEventListener('click', () => {
        blogFilters.forEach(f => f.classList.remove('active'));
        filter.classList.add('active');
        
        const category = filter.dataset.filter;
        
        blogCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ========================================
// Stats Counter Animation
// ========================================
const statNumbers = document.querySelectorAll('.stat-number');

const animateStats = () => {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                stat.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                stat.textContent = target.toLocaleString() + (target >= 1000 ? '+' : '');
            }
        };
        
        updateCounter();
    });
};

// Trigger animation when stats section is visible
const statsSection = document.querySelector('.stats-section');
if (statsSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(statsSection);
}

// ========================================
// Smooth Scroll for Anchor Links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========================================
// Fade In Animation on Scroll
// ========================================
const fadeElements = document.querySelectorAll('.timeline-item, .pioneer-card, .game-card, .mechanic-card, .article-card, .developer-card, .engine-card, .culture-card, .blog-card');

const fadeInOnScroll = () => {
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Set initial state for fade elements
fadeElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

window.addEventListener('scroll', fadeInOnScroll);
fadeInOnScroll(); // Trigger on load

console.log('🎮 GameVault loaded successfully!');
