console.log("InstaFocus extension loaded.");

let settings = {
    showHome: false,
    showReels: false,
    showExplore: false,
    showSearch: false,
    showNotifications: false,
    showCreate: false
};

// Apply settings to body classes
function applySettings() {
    if (!document.body) return;
    document.body.classList.toggle('hide-home', !settings.showHome);
    document.body.classList.toggle('hide-reels', !settings.showReels);
    document.body.classList.toggle('hide-explore', !settings.showExplore);
    document.body.classList.toggle('hide-search', !settings.showSearch);
    document.body.classList.toggle('hide-notifications', !settings.showNotifications);
    document.body.classList.toggle('hide-create', !settings.showCreate);
}

function updateSettings() {
    chrome.storage.sync.get({
        showHome: false,
        showReels: false,
        showExplore: false,
        showSearch: false,
        showNotifications: false,
        showCreate: false
    }, (items) => {
        settings = items;
        applySettings();
    });
}

// Listen for changes
chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'sync') {
        updateSettings();
    }
});

function cleanUpFeed() {
    if (!document.body) return;

    // 1. Tag Suggested Posts with a class
    const xpath = "//*[contains(text(), 'Suggested for you') or contains(text(), 'Suggested posts') or contains(text(), 'Because you follow')]";
    const matchingElements = document.evaluate(xpath, document, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);

    for (let i = 0; i < matchingElements.snapshotLength; i++) {
        const element = matchingElements.snapshotItem(i);
        let parent = element.parentElement;
        let depth = 0;
        while (parent && depth < 5) {
            if (parent.tagName === 'ARTICLE') {
                parent.classList.add('productive-insta-hidden');
                break;
            }
            parent = parent.parentElement;
            depth++;
        }
        if (depth === 5 && element.offsetParent !== null) {
            if (element.parentElement && element.parentElement.parentElement && element.parentElement.parentElement.parentElement) {
                element.parentElement.parentElement.parentElement.classList.add('productive-insta-hidden');
            }
        }
    }

    // 2. Tag Loading Spinners
    const spinners = document.querySelectorAll('[data-visualcompletion="loading-state"], [role="progressbar"], svg[aria-label="Loading..."]');
    spinners.forEach(spinner => {
        spinner.classList.add('productive-insta-hidden');
    });
}

function init() {
    updateSettings();
    cleanUpFeed();

    const observer = new MutationObserver((mutations) => {
        cleanUpFeed();
    });
    observer.observe(document.body, { childList: true, subtree: true });
}

// Wait for body
if (document.body) {
    init();
} else {
    const rootObserver = new MutationObserver(() => {
        if (document.body) {
            rootObserver.disconnect();
            init();
        }
    });
    rootObserver.observe(document.documentElement, { childList: true });
}

// Interval check
setInterval(() => {
    if (document.body) cleanUpFeed();
}, 1000);
