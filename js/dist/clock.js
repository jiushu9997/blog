export class DigitalClock {
    constructor() {
        this.clockTimeEl = null;
        this.clockDateEl = null;
    }
    init() {
        this.clockTimeEl = document.querySelector(".clock-time");
        this.clockDateEl = document.querySelector(".clock-date");
        if (!this.clockTimeEl || !this.clockDateEl)
            return;
        this.updateClock();
        setInterval(() => this.updateClock(), 1000);
    }
    updateClock() {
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
        if (this.clockTimeEl)
            this.clockTimeEl.textContent = timeStr;
        if (this.clockDateEl)
            this.clockDateEl.textContent = dateStr;
    }
}
//# sourceMappingURL=clock.js.map