
const audio = document.getElementById("audio");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");

const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const songTitle = document.getElementById("song-title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

const songs = [
    {
        name: "Minecraft",
        artist: "Azizulloh",
        src: "song.mp3",
        cover: "cover.jpg"
    },
    {
        name: "Minecraft",
        artist: "Azizulloh",
        src: "songs/song2.mp3",
        cover: "covers/cover2.jpg"
    },
    {
        name: "Minecraft",
        artist: "Azizulloh",
        src: "songs/song3.mp3",
        cover: "covers/cover3.jpg"
    },
    {
        name: "Minecraft",
        artist: "Azizulloh",
        src: "songs/song4.mp3",
        cover: "covers/cover4.jpg"
    },
    {
        name: "Minecraft",
        artist: "Azizulloh",
        src: "songs/song5.mp3",
        cover: "covers/cover5.jpg"
    }
];

let songIndex = 0;

// Load song

function loadSong(index) {

    const song = songs[index];

    songTitle.textContent = song.name;
    artist.textContent = song.artist;

    audio.src = song.src;
    cover.src = song.cover;

    progress.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";
}

// Play song

function playSong() {
    audio.play();
    playBtn.textContent = "||";
}

// Pause song

function pauseSong() {
    audio.pause();
    playBtn.textContent = "▶";
}

// Play / Pause

playBtn.addEventListener("click", () => {

    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }

});

// Next song

nextBtn.addEventListener("click", () => {

    songIndex++;

    if (songIndex >= songs.length) {
        songIndex = 0;
    }

    loadSong(songIndex);
    playSong();

});

// Previous song

prevBtn.addEventListener("click", () => {

    songIndex--;

    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }

    loadSong(songIndex);
    playSong();

});

// Format time

function formatTime(time) {

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

}

// Duration

audio.addEventListener("loadedmetadata", () => {

    duration.textContent = formatTime(audio.duration);

});

// Update progress

audio.addEventListener("timeupdate", () => {

    if (audio.duration) {

        const progressPercent =
            (audio.currentTime / audio.duration) * 100;

        progress.value = progressPercent;

        currentTime.textContent =
            formatTime(audio.currentTime);

    }

});

// Change music time

progress.addEventListener("input", () => {

    if (audio.duration) {

        audio.currentTime =
            (progress.value / 100) * audio.duration;

    }

});

// Automatically next song

audio.addEventListener("ended", () => {

    nextBtn.click();

});

// Reset play button when song pauses or ends

audio.addEventListener("pause", () => {
    playBtn.textContent = "▶";
});

audio.addEventListener("play", () => {
    playBtn.textContent = "Ⅱ";
});

// Load first song

loadSong(songIndex);
