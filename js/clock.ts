//时钟
export class DigitalClock {
  private clockTimeEl: HTMLElement | null = null;
  private clockDateEl: HTMLElement | null = null;

  init(): void {
    this.clockTimeEl = document.querySelector(".clock-time");
    this.clockDateEl = document.querySelector(".clock-date");

    if (!this.clockTimeEl || !this.clockDateEl) return;

    this.updateClock();
    setInterval(() => this.updateClock(), 1000);
  }

  private updateClock(): void {
    const now = new Date();

    const timeStr = now.toLocaleTimeString("zh-CN", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    const dateStr = now.toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "long",
      day: "numeric",
      weekday: "long",
    });

    if (this.clockTimeEl) this.clockTimeEl.textContent = timeStr;
    if (this.clockDateEl) this.clockDateEl.textContent = dateStr;
  }
}
