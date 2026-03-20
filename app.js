// 3D Brain Viewer Application
(function () {
    'use strict';

    // State
    let currentModel = 'limbic';
    let selectedRegion = null;

    // DOM Elements
    const viewer = document.getElementById('sketchfabViewer');
    const viewerLoading = document.getElementById('viewerLoading');
    const modelCards = document.querySelectorAll('.model-card');
    const regionList = document.getElementById('regionList');
    const regionDetail = document.getElementById('regionDetail');
    const detailTitle = document.getElementById('detailTitle');
    const detailDesc = document.getElementById('detailDesc');
    const detailFacts = document.getElementById('detailFacts');
    const closeDetail = document.getElementById('closeDetail');
    const helpBtn = document.getElementById('helpBtn');
    const helpModal = document.getElementById('helpModal');
    const closeHelp = document.getElementById('closeHelp');
    const fullscreenBtn = document.getElementById('fullscreenBtn');
    const controlsHint = document.getElementById('controlsHint');

    // Initialize
    function init() {
        loadModel(currentModel);
        bindEvents();
        // Auto-hide controls hint after 8 seconds
        setTimeout(() => {
            controlsHint.style.opacity = '0';
            setTimeout(() => {
                controlsHint.style.display = 'none';
            }, 400);
        }, 8000);
    }

    // Load a Sketchfab model
    function loadModel(modelKey) {
        const model = BRAIN_MODELS[modelKey];
        if (!model) return;

        currentModel = modelKey;
        selectedRegion = null;

        // Show loading
        viewerLoading.classList.remove('hidden');

        // Set iframe src
        viewer.src = model.embedUrl;

        // Hide loading when iframe loads
        viewer.onload = () => {
            setTimeout(() => {
                viewerLoading.classList.add('hidden');
            }, 500);
        };

        // Update active model card
        modelCards.forEach(card => {
            card.classList.toggle('active', card.dataset.model === modelKey);
        });

        // Render region list
        renderRegions(model.regions);

        // Hide detail panel
        regionDetail.classList.remove('visible');
    }

    // Render brain region list
    function renderRegions(regions) {
        regionList.innerHTML = '';
        regions.forEach((region, index) => {
            const item = document.createElement('div');
            item.className = 'region-item';
            item.dataset.index = index;
            item.innerHTML = `
                <div class="region-dot" style="background: ${region.color}"></div>
                <div>
                    <div class="region-name">${region.name}</div>
                    <div class="region-brief">${region.brief}</div>
                </div>
            `;
            item.addEventListener('click', () => selectRegion(index));
            regionList.appendChild(item);
        });
    }

    // Select a brain region
    function selectRegion(index) {
        const model = BRAIN_MODELS[currentModel];
        const region = model.regions[index];
        if (!region) return;

        selectedRegion = index;

        // Update active state
        document.querySelectorAll('.region-item').forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });

        // Show detail panel
        detailTitle.textContent = region.name;
        detailDesc.textContent = region.description;

        // Render facts
        detailFacts.innerHTML = '';
        region.facts.forEach(fact => {
            const factEl = document.createElement('div');
            factEl.className = 'fact-item';
            factEl.innerHTML = `
                <svg class="fact-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${region.color}" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>${fact}</span>
            `;
            detailFacts.appendChild(factEl);
        });

        regionDetail.classList.add('visible');
    }

    // Bind events
    function bindEvents() {
        // Model card clicks
        modelCards.forEach(card => {
            card.addEventListener('click', () => {
                loadModel(card.dataset.model);
            });
        });

        // Close detail panel
        closeDetail.addEventListener('click', () => {
            regionDetail.classList.remove('visible');
            selectedRegion = null;
            document.querySelectorAll('.region-item').forEach(item => {
                item.classList.remove('active');
            });
        });

        // Help modal
        helpBtn.addEventListener('click', () => {
            helpModal.classList.add('visible');
        });

        closeHelp.addEventListener('click', () => {
            helpModal.classList.remove('visible');
        });

        helpModal.addEventListener('click', (e) => {
            if (e.target === helpModal) {
                helpModal.classList.remove('visible');
            }
        });

        // Fullscreen toggle
        fullscreenBtn.addEventListener('click', toggleFullscreen);

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                helpModal.classList.remove('visible');
                const container = document.querySelector('.viewer-container');
                if (container.classList.contains('fullscreen')) {
                    container.classList.remove('fullscreen');
                }
            }
            if (e.key === 'f' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
                toggleFullscreen();
            }
        });
    }

    // Toggle fullscreen
    function toggleFullscreen() {
        const container = document.querySelector('.viewer-container');
        container.classList.toggle('fullscreen');
    }

    // Start
    init();
})();
