const songs = [
  {
    id: 1,
    title: "Aananadam",
    artist: "Telugu",
    src: "C:/Users/Manohar/OneDrive/Desktop/react/project2/maana-songs/public/songs/telugu/Aananadam.mp3",
    image: "https://picsum.photos/200?1",
    language: "Telugu",
    genre: "Melody"
  },
];

//{title: "Song 2", src: "songs/song2.mp3" }
let currentSong = 0;
let audio = document.getElementById("audio");
let title = document.getElementById("title");
let playBtn = document.getElementById("playBtn");
let progress = document.getElementById("progress");

// Load song
function loadSong(index) {
  audio.src = songs[index].src;
  title.innerText = songs[index].title;
}
loadSong(currentSong);

// Play / Pause
function playPause() {
  if (audio.paused) {
    audio.play();
    playBtn.innerText = "⏸";
  } else {
    audio.pause();
    playBtn.innerText = "▶";
  }
}

// Next song
function nextSong() {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(currentSong);
  audio.play();
  playBtn.innerText = "⏸";
}

// Previous song
function prevSong() {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(currentSong);
  audio.play();
  playBtn.innerText = "⏸";
}
function setVolume(level) {
  const audio = document.getElementById("audio");
  audio.volume = level;
}
function toggleMute() {
  const audio = document.getElementById("audio");

  if (audio.muted) {
    audio.muted = false;
  } else {
    audio.muted = true;
  }
}

// Update progress bar
audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;
});

// Seek
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});