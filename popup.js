document.addEventListener('DOMContentLoaded', () => {
    const showHomeCheckbox = document.getElementById('showHome');
    const showReelsCheckbox = document.getElementById('showReels');
    const showExploreCheckbox = document.getElementById('showExplore');
    const showSearchCheckbox = document.getElementById('showSearch');
    const showNotificationsCheckbox = document.getElementById('showNotifications');
    const showCreateCheckbox = document.getElementById('showCreate');

    // Load saved settings
    chrome.storage.sync.get({
        showHome: false,
        showReels: false,
        showExplore: false,
        showSearch: false,
        showNotifications: false,
        showCreate: false
    }, (items) => {
        showHomeCheckbox.checked = items.showHome;
        showReelsCheckbox.checked = items.showReels;
        showExploreCheckbox.checked = items.showExplore;
        showSearchCheckbox.checked = items.showSearch;
        showNotificationsCheckbox.checked = items.showNotifications;
        showCreateCheckbox.checked = items.showCreate;
    });

    // Save settings on change
    function saveOptions() {
        chrome.storage.sync.set({
            showHome: showHomeCheckbox.checked,
            showReels: showReelsCheckbox.checked,
            showExplore: showExploreCheckbox.checked,
            showSearch: showSearchCheckbox.checked,
            showNotifications: showNotificationsCheckbox.checked,
            showCreate: showCreateCheckbox.checked
        });
    }

    showHomeCheckbox.addEventListener('change', saveOptions);
    showReelsCheckbox.addEventListener('change', saveOptions);
    showExploreCheckbox.addEventListener('change', saveOptions);
    showSearchCheckbox.addEventListener('change', saveOptions);
    showNotificationsCheckbox.addEventListener('change', saveOptions);
    showCreateCheckbox.addEventListener('change', saveOptions);
});
