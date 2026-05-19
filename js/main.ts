//首页主程序
import { ThemeManager } from "./theme toggle.js";
import { ScrollAnimator } from "./scroll.js";
import { MusicPlayer } from "./music.js";
import { PixelArtGame } from "./pixel.js";
import { StickyNotesManager } from "./sticky.js";
import { UpdateLogsManager } from "./updates.js";
import { DigitalClock } from "./clock.js";
import { ContactManager } from "./contact.js";
import { NavManager } from "./nav.js";

class App {
  private themeManager: ThemeManager;
  private musicPlayer: MusicPlayer;
  private pixelArtGame: PixelArtGame;
  private stickyNotesManager: StickyNotesManager;
  private updateLogsManager: UpdateLogsManager;
  private digitalClock: DigitalClock;
  private contactManager: ContactManager;
  private navManager: NavManager;

  constructor() {
    this.themeManager = new ThemeManager();
    this.musicPlayer = new MusicPlayer();
    this.pixelArtGame = new PixelArtGame();
    this.stickyNotesManager = new StickyNotesManager();
    this.updateLogsManager = new UpdateLogsManager();
    this.digitalClock = new DigitalClock();
    this.contactManager = new ContactManager();
    this.navManager = new NavManager();
  }

  init(): void {
    this.themeManager.init();
    ScrollAnimator.init();
    this.navManager.init();
    this.musicPlayer.init();
    this.pixelArtGame.init();
    this.stickyNotesManager.init();
    this.updateLogsManager.init();
    this.digitalClock.init();
    this.contactManager.init();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new App().init();

  document.body.classList.add("page-transition");

  console.log(
    "%c🎨 shu的博客 %c欢迎来到我的空间！",
    "color: #a7ffeb; font-size: 18px; font-weight: bold;",
    "color: #8d6e63; font-size: 14px;",
  );
});
