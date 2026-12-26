/**
 * Content script entry: load the saved settings, start BBLog in the page and
 * save the settings that BBLog posts back.
 */
const STORAGE_KEY = "BBLogStorage";

const waitForDocument = setInterval(async () => {
    if (!document.head || !document.body) return;
    clearInterval(waitForDocument);

    window.addEventListener("message", (event) => {
        if (event.source !== window || !event.data || event.data.action !== "store") return;
        // The content script writes directly. A port to a service worker would close
        // when Chrome stops the idle worker, and later saves would be lost.
        chrome.storage.local.set({ [STORAGE_KEY]: event.data.data }).catch((error) => {
            console.error("BBLog: could not save the settings", error);
        });
    });

    const saved = await chrome.storage.local.get(STORAGE_KEY);
    inject(document, chrome.runtime.getManifest().version, chrome.runtime.getURL("shared"), saved[STORAGE_KEY] || {});
}, 5);
