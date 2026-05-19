export class ThemeManager {
    constructor() {
        this.currentTheme = this.getInitialTheme();
    }
    getInitialTheme() {
        const savedTheme = localStorage.getItem("theme");
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        return savedTheme || (prefersDark ? "dark" : "light");
    }
    init(themeToggleId = "themetoggle") {
        this.applyTheme();
        const themeToggle = document.getElementById(themeToggleId);
        if (themeToggle) {
            themeToggle.addEventListener("click", () => this.toggle());
            this.updateButton(themeToggle);
        }
    }
    toggle() {
        this.currentTheme = this.currentTheme === "light" ? "dark" : "light";
        this.applyTheme();
    }
    get() {
        return this.currentTheme;
    }
    set(theme) {
        this.currentTheme = theme;
        this.applyTheme();
    }
    applyTheme() {
        document.documentElement.setAttribute("data-theme", this.currentTheme);
        localStorage.setItem("theme", this.currentTheme);
        this.updateAllButtons();
    }
    updateButton(button) {
        const icon = button.querySelector("i");
        const text = button.querySelector(".theme-text");
        if (this.currentTheme === "dark") {
            if (icon)
                icon.className = "fas fa-sun";
            if (text)
                text.textContent = "亮色模式";
        }
        else {
            if (icon)
                icon.className = "fas fa-moon";
            if (text)
                text.textContent = "暗色模式";
        }
    }
    updateAllButtons() {
        const themeToggle = document.getElementById("themetoggle");
        if (themeToggle) {
            this.updateButton(themeToggle);
        }
    }
}
//# sourceMappingURL=theme%20toggle.js.map