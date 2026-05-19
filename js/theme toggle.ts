export type Theme = "light" | "dark";

export class ThemeManager {
  private currentTheme: Theme;

  constructor() {
    this.currentTheme = this.getInitialTheme();
  }

  private getInitialTheme(): Theme {
    const savedTheme = localStorage.getItem("theme") as Theme;
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    return savedTheme || (prefersDark ? "dark" : "light");
  }

  init(themeToggleId: string = "themetoggle"): void {
    this.applyTheme();

    const themeToggle = document.getElementById(themeToggleId);
    if (themeToggle) {
      themeToggle.addEventListener("click", () => this.toggle());
      this.updateButton(themeToggle);
    }
  }

  toggle(): void {
    this.currentTheme = this.currentTheme === "light" ? "dark" : "light";
    this.applyTheme();
  }

  get(): Theme {
    return this.currentTheme;
  }

  set(theme: Theme): void {
    this.currentTheme = theme;
    this.applyTheme();
  }

  private applyTheme(): void {
    document.documentElement.setAttribute("data-theme", this.currentTheme);
    localStorage.setItem("theme", this.currentTheme);
    this.updateAllButtons();
  }

  private updateButton(button: HTMLElement): void {
    const icon = button.querySelector("i");
    const text = button.querySelector(".theme-text");

    if (this.currentTheme === "dark") {
      if (icon) icon.className = "fas fa-sun";
      if (text) text.textContent = "亮色模式";
    } else {
      if (icon) icon.className = "fas fa-moon";
      if (text) text.textContent = "暗色模式";
    }
  }

  private updateAllButtons(): void {
    const themeToggle = document.getElementById("themetoggle");
    if (themeToggle) {
      this.updateButton(themeToggle);
    }
  }
}
