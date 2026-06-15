
const playlist = [
    {
        title: "Funk & Breakbeat",
        artist: "AlexGuz",
        src: "songs/song1.mp3",
        cover: "cover/cover1.png"
    },
    {
        title: "Water | Afro-pop Music",
        artist: "Kontraa",
        src: "songs/song2.mp3",
        cover: "cover/cover2.jpg"
    },
    {
        title: "Energetic Action Sport",
        artist: "AlexGrohl",
        src: "songs/song3.mp3",
        cover: "cover/cover3.png"
    }
];

// DOM Elements
const audio = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const volumeSlider = document.getElementById('volumeSlider');
const progressBar = document.querySelector('.progress-bar');
const progress = document.querySelector('.progress');
const currentTimeSpan = document.getElementById('currentTime');
const durationSpan = document.getElementById('duration');
const songTitle = document.getElementById('songTitle');
const artistName = document.getElementById('artistName');
const albumArt = document.getElementById('albumArt');
const playlistItems = document.getElementById('playlistItems');

let currentSongIndex = 0;
let isPlaying = false;

// Initialize player
function loadSong(index) {
    const song = playlist[index];
    songTitle.textContent = song.title;
    artistName.textContent = song.artist;
    albumArt.src = song.cover;
    audio.src = song.src;
    
    // Update active playlist item
    const items = document.querySelectorAll('#playlistItems li');
    items.forEach((item, i) => {
        if (i === index) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    // Reset progress
    progress.style.width = '0%';
    currentTimeSpan.textContent = '0:00';
}

// Play song
function playSong() {
    audio.play();
    isPlaying = true;
    playPauseBtn.textContent = '⏸️';
    playPauseBtn.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
}

// Pause song
function pauseSong() {
    audio.pause();
    isPlaying = false;
    playPauseBtn.textContent = '▶️';
    playPauseBtn.style.background = '#f0f0f0';
    playPauseBtn.style.color = 'black';
}

// Play or pause toggle
function togglePlayPause() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

// Next song
function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % playlist.length;
    loadSong(currentSongIndex);
    if (isPlaying) {
        playSong();
    }
}

// Previous song
function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
    loadSong(currentSongIndex);
    if (isPlaying) {
        playSong();
    }
}

// Update progress bar
function updateProgress() {
    if (audio.duration) {
        const percent = (audio.currentTime / audio.duration) * 100;
        progress.style.width = `${percent}%`;
        
        // Update current time
        const currentMinutes = Math.floor(audio.currentTime / 60);
        const currentSeconds = Math.floor(audio.currentTime % 60);
        currentTimeSpan.textContent = `${currentMinutes}:${currentSeconds.toString().padStart(2, '0')}`;
    }
}

// Set progress on click
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clickX / width) * duration;
}

// Update duration when metadata loads
function updateDuration() {
    if (audio.duration) {
        const minutes = Math.floor(audio.duration / 60);
        const seconds = Math.floor(audio.duration % 60);
        durationSpan.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }
}

// Set volume
function setVolume() {
    audio.volume = volumeSlider.value / 100;
}

// Auto-play next song when current ends
function autoPlayNext() {
    nextSong();
}

// Load playlist in UI
function loadPlaylist() {
    playlistItems.innerHTML = '';
    playlist.forEach((song, index) => {
        const li = document.createElement('li');
        li.textContent = `${song.title} - ${song.artist}`;
        li.setAttribute('data-index', index);
        li.addEventListener('click', () => {
            currentSongIndex = index;
            loadSong(currentSongIndex);
            if (isPlaying) {
                playSong();
            } else {
                playSong();
            }
        });
        playlistItems.appendChild(li);
    });
}

// Event Listeners
playPauseBtn.addEventListener('click', togglePlayPause);
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);
volumeSlider.addEventListener('input', setVolume);
progressBar.addEventListener('click', setProgress);
audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('loadedmetadata', updateDuration);
audio.addEventListener('ended', autoPlayNext);

// Keyboard support
document.addEventListener('keydown', (e) => {
    switch(e.code) {
        case 'Space':
            e.preventDefault();
            togglePlayPause();
            break;
        case 'ArrowLeft':
            prevSong();
            break;
        case 'ArrowRight':
            nextSong();
            break;
        case 'ArrowUp':
            volumeSlider.value = Math.min(100, parseInt(volumeSlider.value) + 10);
            setVolume();
            break;
        case 'ArrowDown':
            volumeSlider.value = Math.max(0, parseInt(volumeSlider.value) - 10);
            setVolume();
            break;
    }
});

// Initialize
loadPlaylist();
loadSong(0);
setVolume();