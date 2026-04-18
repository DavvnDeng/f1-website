// 只使用 .ogg 格式播放
const musicList = [
  "assets/music/rose-messy.ogg",
  "assets/music/lose-my-mind.ogg"
];

const music = document.getElementById("bg-music");
const toggleBtn = document.getElementById("music-toggle");

let playing = false;

// 随机选一首音乐
const randomIndex = Math.floor(Math.random() * musicList.length);
music.src = musicList[randomIndex];

toggleBtn.addEventListener("click", () => {
  if (!playing) {
    music.play();
    toggleBtn.textContent = "🔇 关闭音乐";
    playing = true;
  } else {
    music.pause();
    toggleBtn.textContent = "🎵 开启音乐";
    playing = false;
  }
});
