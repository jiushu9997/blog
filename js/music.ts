interface Song {
  title: string;
  artist: string;
  src: string;
}

export class MusicPlayer {
  private songs: Song[] = [
    {
      title: "Cry For Me",
      artist: "Michita",
      src: "Audio/music/cry for me.mp3",
    },
    {
      title: "One More Last Time",
      artist: "Henry Young、Ashley Alisha",
      src: "Audio/music/One More Last Time.mp3",
    },
    {
      title: "ハレハレヤ (朗朗晴天)",
      artist: "猫瑾",
      src: "Audio/music/ハレハレヤ (朗朗晴天).mp3",
    },
  ];

  private currentSongIndex = 0;
  private audio: HTMLAudioElement;

  private playBtn: HTMLButtonElement | null = null;
  private prevBtn: HTMLButtonElement | null = null;
  private nextBtn: HTMLButtonElement | null = null;
  private progressBar: HTMLElement | null = null;
  private progressFill: HTMLElement | null = null;
  private volumeBtn: HTMLButtonElement | null = null;
  private volumeBar: HTMLElement | null = null;
  private volumeFill: HTMLElement | null = null;
  private currentTimeEl: HTMLElement | null = null;
  private totalTimeEl: HTMLElement | null = null;

  constructor() {
    this.audio = new Audio();
    this.audio.volume = 0.7;
    this.setupAudioListeners();
    this.loadCurrentSong();
  }

  init(): void {
    this.cacheElements();
    this.bindEvents();
    this.updateSongInfo();
    this.updateProgress();
  }

  private cacheElements(): void {
    this.playBtn = document.querySelector(".play-btn");
    this.prevBtn = document.querySelector(".prev-btn");
    this.nextBtn = document.querySelector(".next-btn");
    this.progressBar = document.querySelector(".progress-bar");
    this.progressFill = document.querySelector(".progress-fill");
    this.volumeBtn = document.querySelector(".volume-btn");
    this.volumeBar = document.querySelector(".volume-bar");
    this.volumeFill = document.querySelector(".volume-fill");
    this.currentTimeEl = document.querySelector(".current-time");
    this.totalTimeEl = document.querySelector(".total-time");
  }

  private bindEvents(): void {
    if (this.playBtn)
      this.playBtn.addEventListener("click", () => this.togglePlayback());
    if (this.prevBtn)
      this.prevBtn.addEventListener("click", () => this.prevSong());
    if (this.nextBtn)
      this.nextBtn.addEventListener("click", () => this.nextSong());
    if (this.progressBar)
      this.progressBar.addEventListener("click", (e) =>
        this.handleProgressClick(e),
      );
    if (this.volumeBar)
      this.volumeBar.addEventListener("click", (e) =>
        this.handleVolumeClick(e),
      );
    if (this.volumeBtn)
      this.volumeBtn.addEventListener("click", () => this.toggleMute());
  }

  private setupAudioListeners(): void {
    // 时间更新事件（用于进度条）
    this.audio.addEventListener("timeupdate", () => this.updateProgress());

    // 歌曲结束事件（自动下一首）
    this.audio.addEventListener("ended", () => this.nextSong());

    // 元数据加载完成（获取真实时长）
    this.audio.addEventListener("loadedmetadata", () => {
      this.updateTotalTime();
    });

    // 音频加载错误处理
    this.audio.addEventListener("error", (e) => {
      console.error("音频加载失败:", e);
      const song = this.songs[this.currentSongIndex];
      console.error("文件路径:", song.src);
    });
  }

  private loadCurrentSong(): void {
    const song = this.songs[this.currentSongIndex];
    this.audio.src = song.src;
    this.audio.load();
  }

  private updateSongInfo(): void {
    const song = this.songs[this.currentSongIndex];
    const songTitle = document.querySelector(".song-title");
    const songArtist = document.querySelector(".song-artist");
    if (songTitle) songTitle.textContent = song.title;
    if (songArtist) songArtist.textContent = song.artist;
    // 总时长在loadedmetadata事件中更新
  }

  private updateTotalTime(): void {
    if (this.totalTimeEl && !isNaN(this.audio.duration)) {
      const minutes = Math.floor(this.audio.duration / 60);
      const seconds = Math.floor(this.audio.duration % 60);
      this.totalTimeEl.textContent = `${minutes}:${seconds.toString().padStart(2, "0")}`;
    }
  }

  private togglePlayback(): void {
    if (this.audio.paused) {
      this.audio.play().catch((e) => console.error("播放失败:", e));
    } else {
      this.audio.pause();
    }

    // 更新播放按钮图标
    const playIcon = this.playBtn?.querySelector("i");
    if (playIcon) {
      playIcon.className = this.audio.paused ? "fas fa-play" : "fas fa-pause";
    }
  }

  private updateProgress(): void {
    if (!this.audio.duration || isNaN(this.audio.duration)) return;

    const progressPercent =
      (this.audio.currentTime / this.audio.duration) * 100;

    // 更新进度条
    if (this.progressFill) {
      this.progressFill.style.width = `${progressPercent}%`;
    }

    // 更新时间显示
    if (this.currentTimeEl) {
      const minutes = Math.floor(this.audio.currentTime / 60);
      const seconds = Math.floor(this.audio.currentTime % 60);
      this.currentTimeEl.textContent = `${minutes}:${seconds.toString().padStart(2, "0")}`;
    }
  }

  private nextSong(): void {
    this.currentSongIndex = (this.currentSongIndex + 1) % this.songs.length;
    this.loadCurrentSong();
    this.updateSongInfo();
    this.updateProgress();

    // 如果当前正在播放，继续播放新歌曲
    if (!this.audio.paused) {
      this.audio.play().catch((e) => console.error("播放失败:", e));
    }
  }

  private prevSong(): void {
    this.currentSongIndex =
      (this.currentSongIndex - 1 + this.songs.length) % this.songs.length;
    this.loadCurrentSong();
    this.updateSongInfo();
    this.updateProgress();

    // 如果当前正在播放，继续播放新歌曲
    if (!this.audio.paused) {
      this.audio.play().catch((e) => console.error("播放失败:", e));
    }
  }

  private handleProgressClick(e: MouseEvent): void {
    if (!this.progressBar || !this.audio.duration || isNaN(this.audio.duration))
      return;

    const rect = this.progressBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;

    // 设置音频当前时间
    this.audio.currentTime = percent * this.audio.duration;
  }

  private handleVolumeClick(e: MouseEvent): void {
    if (!this.volumeBar) return;

    const rect = this.volumeBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const volume = Math.max(0, Math.min(1, percent));

    // 设置音频音量
    this.audio.volume = volume;

    // 更新UI
    if (this.volumeFill) {
      this.volumeFill.style.width = `${volume * 100}%`;
    }
  }

  private toggleMute(): void {
    this.audio.muted = !this.audio.muted;

    // 更新UI图标
    const volumeIcon = this.volumeBtn?.querySelector("i");
    if (volumeIcon) {
      volumeIcon.className = this.audio.muted
        ? "fas fa-volume-mute"
        : "fas fa-volume-up";
    }

    // 更新音量条显示（静音时显示为0）
    if (this.volumeFill) {
      this.volumeFill.style.width = this.audio.muted
        ? "0%"
        : `${this.audio.volume * 100}%`;
    }
  }
}
