/**
 * Add the BBLog styles, settings and scripts to a Battlelog page.
 * The scripts are extension files, because BBLog needs the page's own JavaScript objects.
 */
function inject(document, version, folder, storage) {
    const has = (id) => !!document.getElementById(id);

    let style = null;
    if (has("base-bf3-html") && !document.getElementById("base-bf3-body")?.className.match(/preorderbf4/)) style = "bf3-mohw";
    if (has("base-mohw-html")) style = "bf3-mohw";
    if (has("base-bf4-html")) style = "bf4";
    if (has("base-bfh-html")) style = "bfh";
    if (!style) return;

    const addStyle = (file) => {
        const el = document.createElement("link");
        el.rel = "stylesheet";
        el.href = `${folder}/${file}?${version}`;
        document.head.appendChild(el);
    };
    const addScript = (file) => {
        const el = document.createElement("script");
        el.src = `${folder}/${file}?${version}`;
        // Run in the order added, so the data files are ready before bblog.js.
        el.async = false;
        document.head.appendChild(el);
    };

    addStyle("style-general.css");
    addStyle(`style-${style}.css`);

    // bblog.js reads the settings, the version and the folder from this element.
    const settings = document.createElement("div");
    settings.id = "bblog-storage-init";
    settings.dataset.version = version;
    settings.dataset.folder = folder;
    settings.style.display = "none";
    settings.textContent = JSON.stringify(storage);
    document.body.appendChild(settings);

    addScript("bblog-translations-compressed.js");
    addScript("gallery/gallery.js");
    if (has("base-bf3-html")) addScript("bblog-weapons-compressed.js");
    if (has("base-bf4-html")) {
        addScript("bblog-bf4weapons.js");
        addScript("charts_loader.js");
        addScript("html2canvas.min.js");
    }
    addScript("bblog.js");
}
