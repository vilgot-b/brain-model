// 3D Brain Explorer
(function () {
    'use strict';

    // State
    let selectedRegion = null; // { catIdx, itemIdx }

    // DOM
    const viewer = document.getElementById('sketchfabViewer');
    const viewerLoading = document.getElementById('viewerLoading');
    const regionCategories = document.getElementById('regionCategories');
    const regionDetail = document.getElementById('regionDetail');
    const detailAccent = document.getElementById('detailAccent');
    const detailTitle = document.getElementById('detailTitle');
    const detailBrief = document.getElementById('detailBrief');
    const detailDesc = document.getElementById('detailDesc');
    const detailFacts = document.getElementById('detailFacts');
    const closeDetail = document.getElementById('closeDetail');
    const searchInput = document.getElementById('searchInput');
    const helpBtn = document.getElementById('helpBtn');
    const helpModal = document.getElementById('helpModal');
    const closeHelp = document.getElementById('closeHelp');
    const fullscreenBtn = document.getElementById('fullscreenBtn');
    const controlsHint = document.getElementById('controlsHint');
    const viewerContainer = document.getElementById('viewerContainer');

    function init() {
        loadModel();
        renderCategories();
        bindEvents();

        // Fade out controls hint
        setTimeout(() => {
            controlsHint.style.opacity = '0';
            setTimeout(() => { controlsHint.style.display = 'none'; }, 500);
        }, 7000);
    }

    // Load the single Sketchfab model
    function loadModel() {
        viewerLoading.classList.remove('hidden');
        viewer.src = BRAIN_MODEL.embedUrl;
        viewer.onload = () => {
            setTimeout(() => { viewerLoading.classList.add('hidden'); }, 400);
        };
    }

    // Render all categories and region items
    function renderCategories(filter) {
        regionCategories.innerHTML = '';
        const query = (filter || '').toLowerCase().trim();
        let totalVisible = 0;

        BRAIN_REGIONS.forEach((cat, catIdx) => {
            const catEl = document.createElement('div');
            catEl.className = 'category open';
            catEl.dataset.catIdx = catIdx;

            // Filter items
            const matchingItems = cat.items.filter(item =>
                !query || item.name.toLowerCase().includes(query) || item.brief.toLowerCase().includes(query)
            );

            if (matchingItems.length === 0) return;
            totalVisible += matchingItems.length;

            // Header
            const header = document.createElement('button');
            header.className = 'category-header';
            header.innerHTML = `
                <span>${cat.category}</span>
                <svg class="category-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="6 9 12 15 18 9"/>
                </svg>
            `;
            header.addEventListener('click', () => {
                catEl.classList.toggle('open');
            });

            // Items container
            const itemsEl = document.createElement('div');
            itemsEl.className = 'category-items';

            matchingItems.forEach(item => {
                const origIdx = cat.items.indexOf(item);
                const el = document.createElement('div');
                el.className = 'region-item';
                el.dataset.catIdx = catIdx;
                el.dataset.itemIdx = origIdx;

                if (selectedRegion && selectedRegion.catIdx === catIdx && selectedRegion.itemIdx === origIdx) {
                    el.classList.add('active');
                }

                el.innerHTML = `
                    <div class="region-dot" style="background: ${item.color}; color: ${item.color}"></div>
                    <div class="region-info">
                        <div class="region-name">${highlightMatch(item.name, query)}</div>
                        <div class="region-brief">${item.brief}</div>
                    </div>
                `;
                el.addEventListener('click', () => selectRegion(catIdx, origIdx));
                itemsEl.appendChild(el);
            });

            catEl.appendChild(header);
            catEl.appendChild(itemsEl);
            regionCategories.appendChild(catEl);
        });

        if (totalVisible === 0) {
            const noResults = document.createElement('div');
            noResults.className = 'no-results';
            noResults.textContent = 'No regions found';
            regionCategories.appendChild(noResults);
        }
    }

    // Highlight matching text in search
    function highlightMatch(text, query) {
        if (!query) return text;
        const idx = text.toLowerCase().indexOf(query);
        if (idx === -1) return text;
        const before = text.slice(0, idx);
        const match = text.slice(idx, idx + query.length);
        const after = text.slice(idx + query.length);
        return `${before}<strong style="color:#fff">${match}</strong>${after}`;
    }

    // Select a brain region
    function selectRegion(catIdx, itemIdx) {
        const region = BRAIN_REGIONS[catIdx].items[itemIdx];
        if (!region) return;

        // Toggle if already selected
        if (selectedRegion && selectedRegion.catIdx === catIdx && selectedRegion.itemIdx === itemIdx) {
            closeRegionDetail();
            return;
        }

        selectedRegion = { catIdx, itemIdx };

        // Update active states
        document.querySelectorAll('.region-item').forEach(el => {
            const matches = parseInt(el.dataset.catIdx) === catIdx && parseInt(el.dataset.itemIdx) === itemIdx;
            el.classList.toggle('active', matches);
        });

        // Populate detail
        detailAccent.style.background = `linear-gradient(90deg, ${region.color}, ${region.color}44)`;
        detailTitle.textContent = region.name;
        detailTitle.style.color = region.color;
        detailBrief.textContent = region.brief;
        detailBrief.style.color = region.color;
        detailDesc.textContent = region.description;

        detailFacts.innerHTML = '';
        region.facts.forEach(fact => {
            const el = document.createElement('div');
            el.className = 'fact-item';
            el.innerHTML = `
                <svg class="fact-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="${region.color}" stroke-width="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>${fact}</span>
            `;
            detailFacts.appendChild(el);
        });

        regionDetail.classList.add('visible');
    }

    // Close detail panel
    function closeRegionDetail() {
        selectedRegion = null;
        regionDetail.classList.remove('visible');
        document.querySelectorAll('.region-item').forEach(el => el.classList.remove('active'));
    }

    // Bind all events
    function bindEvents() {
        // Close detail
        closeDetail.addEventListener('click', closeRegionDetail);

        // Search
        searchInput.addEventListener('input', () => {
            renderCategories(searchInput.value);
        });

        // Help modal
        helpBtn.addEventListener('click', () => helpModal.classList.add('visible'));
        closeHelp.addEventListener('click', () => helpModal.classList.remove('visible'));
        helpModal.addEventListener('click', (e) => {
            if (e.target === helpModal) helpModal.classList.remove('visible');
        });

        // Fullscreen
        fullscreenBtn.addEventListener('click', toggleFullscreen);

        // Keyboard
        document.addEventListener('keydown', (e) => {
            if (e.target.tagName === 'INPUT') {
                if (e.key === 'Escape') {
                    searchInput.blur();
                    searchInput.value = '';
                    renderCategories();
                }
                return;
            }
            if (e.key === 'Escape') {
                helpModal.classList.remove('visible');
                if (viewerContainer.classList.contains('fullscreen')) {
                    viewerContainer.classList.remove('fullscreen');
                } else {
                    closeRegionDetail();
                }
            }
            if (e.key === 'f' && !e.ctrlKey && !e.metaKey) {
                toggleFullscreen();
            }
            if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
                e.preventDefault();
                searchInput.focus();
            }
        });
    }

    function toggleFullscreen() {
        viewerContainer.classList.toggle('fullscreen');
    }

    init();
})();
