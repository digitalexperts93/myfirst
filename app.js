document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Dynamic Hero Banners ---
    const heroSection = document.getElementById('hero');
    let currentBannerIndex = 0;

    // Set initial banner
    if (config.banners && config.banners.length > 0) {
        heroSection.style.backgroundImage = `url('${config.banners[currentBannerIndex]}')`;

        // Cycle banners every 5 seconds
        setInterval(() => {
            currentBannerIndex = (currentBannerIndex + 1) % config.banners.length;
            heroSection.style.backgroundImage = `url('${config.banners[currentBannerIndex]}')`;
        }, 5000);
    }


    // --- 2. Dynamic Alphabet Generation ---
    const alphabetContainer = document.getElementById('alphabet-container');
    const alphabets = ['All', ...Array.from(Array(26)).map((e, i) => String.fromCharCode(i + 65))];
    let currentFilter = 'All';

    // Create buttons
    alphabets.forEach(letter => {
        const btn = document.createElement('button');
        btn.className = `alpha-btn ${letter === 'All' ? 'active' : ''}`;
        btn.textContent = letter;
        btn.dataset.letter = letter;

        btn.addEventListener('click', () => {
            // Update active state
            document.querySelectorAll('.alpha-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Set filter and render
            currentFilter = letter;
            renderNames();
        });

        alphabetContainer.appendChild(btn);
    });


    // --- 3. Dynamic Name Rendering & Filtering ---
    const namesContainer = document.getElementById('names-container');
    const filterTitle = document.getElementById('current-filter-title');
    const countBadge = document.getElementById('name-count-badge');

    // Sort data alphabetically initially just in case
    const sortedData = [...namesData].sort((a, b) => a.name.localeCompare(b.name));

    function renderNames() {
        // Clear container
        namesContainer.innerHTML = '';

        // Filter data
        let filteredNames = sortedData;
        if (currentFilter !== 'All') {
            filteredNames = sortedData.filter(item =>
                item.name.toUpperCase().startsWith(currentFilter)
            );
        }

        // Update Headers
        filterTitle.textContent = currentFilter === 'All' ? 'Showing All Names' : `Names starting with '${currentFilter}'`;
        countBadge.textContent = `${filteredNames.length} names found`;

        // Render Cards
        if (filteredNames.length === 0) {
            namesContainer.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-light);">
                    <h3 style="font-family: var(--font-heading); font-size: 1.5rem; margin-bottom: 1rem;">No names found</h3>
                    <p>Try selecting another letter or add new names to data.js!</p>
                </div>
            `;
            return;
        }

        filteredNames.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = `name-card gender-${item.gender}`;

            // Stagger animation delay
            card.style.animation = `fadeUp 0.5s ease forwards ${index * 0.05}s`;
            card.style.opacity = '0'; // starting state for animation

            card.innerHTML = `
                <div class="gender-tag">${item.gender}</div>
                <h4 class="name-title">${item.name}</h4>
                <p class="name-meaning">${item.meaning}</p>
            `;
            namesContainer.appendChild(card);
        });
    }

    // Initial Render
    renderNames();
});
