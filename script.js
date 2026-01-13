const audio = document.getElementById("audio");
const titleEl = document.getElementById("title");
const artistEl = document.getElementById("artist");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current");
const durationEl = document.getElementById("duration");
const playlistEl = document.getElementById("playlist");

const songs = [
  {
    name: "./song1.mp3.mp3",
    title: "First Song",
    artist: "Laiba Artist"
  },
  {
    name: "./song2.mp3.mp3",
    title: "Second Song",
    artist: "Laiba Artist"
  }
];

let songIndex = 0;
let isPlaying = false;

// load song
function loadSong(index) {
  audio.src = songs[index].name;
  titleEl.textContent = songs[index].title;
  artistEl.textContent = songs[index].artist;
  updatePlaylist();
}

// play / pause
function playPause() {
  if (!audio.src) return;

  if (isPlaying) {
    audio.pause();
    isPlaying = false;
  } else {
    audio.play().catch(err => console.log(err));
    isPlaying = true;
  }
}

// next
function nextSong() {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songIndex);
  audio.play();
  isPlaying = true;
}

// previous
function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songIndex);
  audio.play();
  isPlaying = true;
}

// progress bar update
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;

  progress.value = (audio.currentTime / audio.duration) * 100;
  currentTimeEl.textContent = formatTime(audio.currentTime);
  durationEl.textContent = formatTime(audio.duration);
});

// seek
progress.addEventListener("input", () => {
  if (!audio.duration) return;
  audio.currentTime = (progress.value / 100) * audio.duration;
});

// autoplay next
audio.addEventListener("ended", nextSong);

// volume
function setVolume(value) {
  audio.volume = value;
}

// time format
function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

// playlist
function updatePlaylist() {
  playlistEl.innerHTML = "";

  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = song.title;

    if (index === songIndex) li.classList.add("active");

    li.addEventListener("click", () => {
      songIndex = index;
      loadSong(songIndex);
      audio.play();
      isPlaying = true;
    });

    playlistEl.appendChild(li);
  });
}

// initial load
loadSong(songIndex);
audio.volume = 0.7;
