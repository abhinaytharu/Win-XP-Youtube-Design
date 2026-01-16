/**
 * Popup Logic
 * Handles mode switching and analytics navigation.
 */

document.addEventListener('DOMContentLoaded', async () => {
    const db = window.UltraStorage;
    const settings = await db.getSettings();

    const masterToggle = document.getElementById('master-toggle');
    const statusText = document.getElementById('status-text');
    const modeSelector = document.querySelector('.mode-selector');

    // Initialize UI from settings
    updateActiveUI(settings.mode);
    masterToggle.checked = settings.enabled !== false;
    updateEnabledUI(masterToggle.checked);

    // Master Toggle Handler
    masterToggle.onchange = async () => {
        const isEnabled = masterToggle.checked;
        settings.enabled = isEnabled;
        await db.setSettings(settings);
        updateEnabledUI(isEnabled);
    };

    // Mode Selector Handlers
    document.querySelectorAll('.mode-option').forEach(option => {
        option.onclick = async () => {
            if (!masterToggle.checked) return; // Ignore if disabled

            const mode = option.getAttribute('data-mode');
            settings.mode = mode;
            await db.setSettings(settings);
            updateActiveUI(mode);
        };
    });

    const statsBtn = document.querySelector('.stats-btn');
    if (statsBtn) {
        statsBtn.onclick = () => {
            chrome.runtime.sendMessage({ action: 'openAnalytics' });
        };
    }

    function updateEnabledUI(enabled) {
        statusText.textContent = enabled ? 'Active' : 'Disabled';
        modeSelector.style.opacity = enabled ? '1' : '0.4';
        modeSelector.style.pointerEvents = enabled ? 'all' : 'none';

        // The master-toggle-container background and border are handled by CSS variables 
        // that respond to prefers-color-scheme, which is more robust.
        // We can just toggle a class if we need specific disabled styling beyond opacity.
    }

});

function updateActiveUI(mode) {
    document.querySelectorAll('.mode-option').forEach(opt => {
        opt.classList.toggle('active', opt.getAttribute('data-mode') === mode);
    });
}
