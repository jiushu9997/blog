export class MusicPlayer {
    constructor() {
        this.songs = [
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
        this.currentSongIndex = 0;
        this.playBtn = null;
        this.prevBtn = null;
        this.nextBtn = null;
        this.progressBar = null;
        this.progressFill = null;
        this.volumeBtn = null;
        this.volumeBar = null;
        this.volumeFill = null;
        this.currentTimeEl = null;
        this.totalTimeEl = null;
        this.audio = new Audio();
        this.audio.volume = 0.7;
        this.setupAudioListeners();
        this.loadCurrentSong();
    }
    init() {
        this.cacheElements();
        this.bindEvents();
        this.updateSongInfo();
        this.updateProgress();
    }
    cacheElements() {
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
    bindEvents() {
        if (this.playBtn)
            this.playBtn.addEventListener("click", () => this.togglePlayback());
        if (this.prevBtn)
            this.prevBtn.addEventListener("click", () => this.prevSong());
        if (this.nextBtn)
            this.nextBtn.addEventListener("click", () => this.nextSong());
        if (this.progressBar)
            this.progressBar.addEventListener("click", (e) => this.handleProgressClick(e));
        if (this.volumeBar)
            this.volumeBar.addEventListener("click", (e) => this.handleVolumeClick(e));
        if (this.volumeBtn)
            this.volumeBtn.addEventListener("click", () => this.toggleMute());
    }
    setupAudioListeners() {
        this.audio.addEventListener("timeupdate", () => this.updateProgress());
        this.audio.addEventListener("ended", () => this.nextSong());
        this.audio.addEventListener("loadedmetadata", () => {
            this.updateTotalTime();
        });
        this.audio.addEventListener("error", (e) => {
            console.error("音频加载失败:", e);
            const song = this.songs[this.currentSongIndex];
            console.error("文件路径:", song.src);
        });
    }
    loadCurrentSong() {
        const song = this.songs[this.currentSongIndex];
        this.audio.src = song.src;
        this.audio.load();
    }
    updateSongInfo() {
        const song = this.songs[this.currentSongIndex];
        const songTitle = document.querySelector(".song-title");
        const songArtist = document.querySelector(".song-artist");
        if (songTitle)
            songTitle.textContent = song.title;
        if (songArtist)
            songArtist.textContent = song.artist;
    }
    updateTotalTime() {
        if (this.totalTimeEl && !isNaN(this.audio.duration)) {
            const minutes = Math.floor(this.audio.duration / 60);
            const seconds = Math.floor(this.audio.duration % 60);
            this.totalTimeEl.textContent = `${minutes}:${seconds.toString().padStart(2, "0")}`;
        }
    }
    togglePlayback() {
        if (this.audio.paused) {
            this.audio.play().catch((e) => console.error("播放失败:", e));
        }
        else {
            this.audio.pause();
        }
        const playIcon = this.playBtn?.querySelector("i");
        if (playIcon) {
            playIcon.className = this.audio.paused ? "fas fa-play" : "fas fa-pause";
        }
    }
    updateProgress() {
        if (!this.audio.duration || isNaN(this.audio.duration))
            return;
        const progressPercent = (this.audio.currentTime / this.audio.duration) * 100;
        if (this.progressFill) {
            this.progressFill.style.width = `${progressPercent}%`;
        }
        if (this.currentTimeEl) {
            const minutes = Math.floor(this.audio.currentTime / 60);
            const seconds = Math.floor(this.audio.currentTime % 60);
            this.currentTimeEl.textContent = `${minutes}:${seconds.toString().padStart(2, "0")}`;
        }
    }
    nextSong() {
        this.currentSongIndex = (this.currentSongIndex + 1) % this.songs.length;
        this.loadCurrentSong();
        this.updateSongInfo();
        this.updateProgress();
        if (!this.audio.paused) {
            this.audio.play().catch((e) => console.error("播放失败:", e));
        }
    }
    prevSong() {
        this.currentSongIndex =
            (this.currentSongIndex - 1 + this.songs.length) % this.songs.length;
        this.loadCurrentSong();
        this.updateSongInfo();
        this.updateProgress();
        if (!this.audio.paused) {
            this.audio.play().catch((e) => console.error("播放失败:", e));
        }
    }
    handleProgressClick(e) {
        if (!this.progressBar || !this.audio.duration || isNaN(this.audio.duration))
            return;
        const rect = this.progressBar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        this.audio.currentTime = percent * this.audio.duration;
    }
    handleVolumeClick(e) {
        if (!this.volumeBar)
            return;
        const rect = this.volumeBar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        const volume = Math.max(0, Math.min(1, percent));
        this.audio.volume = volume;
        if (this.volumeFill) {
            this.volumeFill.style.width = `${volume * 100}%`;
        }
    }
    toggleMute() {
        this.audio.muted = !this.audio.muted;
        const volumeIcon = this.volumeBtn?.querySelector("i");
        if (volumeIcon) {
            volumeIcon.className = this.audio.muted
                ? "fas fa-volume-mute"
                : "fas fa-volume-up";
        }
        if (this.volumeFill) {
            this.volumeFill.style.width = this.audio.muted
                ? "0%"
                : `${this.audio.volume * 100}%`;
        }
    }
}
//# sourceMappingURL=music.js.map