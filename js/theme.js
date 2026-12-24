(() => {
    const storageKey = "portfolio-theme";
    const root = document.documentElement;
    let theme = "light";

    try {
        if (localStorage.getItem(storageKey) === "dark") theme = "dark";
    } catch {
        // The current page can still switch themes when storage is unavailable.
    }

    root.dataset.theme = theme;

    document.addEventListener("DOMContentLoaded", () => {
        const toggle = document.querySelector(".theme-toggle");
        const themeColor = document.querySelector('meta[name="theme-color"]');

        const applyTheme = () => {
            root.dataset.theme = theme;
            toggle.setAttribute("aria-pressed", String(theme === "dark"));
            themeColor.content = getComputedStyle(root).getPropertyValue("--color-paper").trim();
        };

        applyTheme();
        toggle.hidden = false;
        toggle.addEventListener("click", () => {
            theme = theme === "dark" ? "light" : "dark";
            applyTheme();
            try {
                localStorage.setItem(storageKey, theme);
            } catch {
                // Keep the preference for this page when storage is unavailable.
            }
        });
    });
})();
