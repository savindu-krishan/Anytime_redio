/* ----------------------------------------------------
   Sindu Radio Core Engine - app.js
   ---------------------------------------------------- */

// ----------------------------------------------------
// Data Store
// ----------------------------------------------------

const FM_STATIONS = [
    {
        id: "hiru",
        title: "Hiru FM",
        subtitle: "96.1 MHz - Sri Lanka's Number 1",
        genre: "Sinhala Pop / Hits",
        logo: "linear-gradient(135deg, #ff0055 0%, #ff5500 100%)",
        streamUrl: "http://209.133.216.3:7018/;",
        fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        id: "shaa",
        title: "Shaa FM",
        subtitle: "91.1 MHz - Sindu Nitharama",
        genre: "Sinhala Non-Stop / DJ",
        logo: "linear-gradient(135deg, #ff00cc 0%, #330099 100%)",
        streamUrl: "http://209.133.216.3:7073/;",
        fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        id: "sirasa",
        title: "Sirasa FM",
        subtitle: "106.5 MHz - Hela Basa Surakina",
        genre: "Sinhala Classics / Talk",
        logo: "linear-gradient(135deg, #ff3c00 0%, #ffe600 100%)",
        streamUrl: "http://76.164.217.100:7024/stream",
        fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        id: "gold",
        title: "Gold FM",
        subtitle: "93.0 MHz - Golden Hits of All Time",
        genre: "English 70s/80s Classics",
        logo: "linear-gradient(135deg, #ffaa00 0%, #885500 100%)",
        streamUrl: "http://209.133.216.3:7038/;",
        fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    },
    {
        id: "yes",
        title: "Yes FM",
        subtitle: "101.0 MHz - Sri Lanka's Hit Station",
        genre: "English Hits / Hip Hop",
        logo: "linear-gradient(135deg, #00f0ff 0%, #002277 100%)",
        streamUrl: "http://209.133.216.3:7048/;",
        fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    },
    {
        id: "sun",
        title: "Sun FM",
        subtitle: "98.9 MHz - Your Music, Your Station",
        genre: "English Electronic / Pop",
        logo: "linear-gradient(135deg, #ffcc00 0%, #ff0055 100%)",
        streamUrl: "http://209.133.216.3:7058/;",
        fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
    },
    {
        id: "siyatha",
        title: "Siyatha FM",
        subtitle: "98.2 MHz - Colombo's Sound",
        genre: "Sinhala Pop / Mix",
        logo: "linear-gradient(135deg, #00ffb7 0%, #005533 100%)",
        streamUrl: "http://s3.voscast.com:8408/;",
        fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
    },
    {
        id: "neth",
        title: "Neth FM",
        subtitle: "94.8 MHz - Kalayuthu De Asena",
        genre: "Sinhala Hits / News",
        logo: "linear-gradient(135deg, #7000ff 0%, #aa00ff 100%)",
        streamUrl: "http://nethfm.net:8000/stream.mp3",
        fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
    }
];

const PLAYLIST_SONGS = [
    {
        id: "hantane",
        title: "Hanthanata Payana Sanda",
        artist: "W.D. Amaradeva",
        album: "Classic Sinhala Hits",
        logo: "linear-gradient(135deg, #1f1209 0%, #5c2f0d 100%)",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // Demo audio
        lyrics: [
            { time: 0, text: "🎵 Instrumental Intro (වාදනය)" },
            { time: 5, text: "හන්තානට පායන සන්දා..." },
            { time: 10, text: "ලස්සනදැයි කියන්න මා..." },
            { time: 15, text: "නොපෙනෙන හිම කඳු අතරේ..." },
            { time: 20, text: "මගේ ලොව සැඟවුණු සන්දා..." },
            { time: 25, text: "🎵 Violin & Flute Interlude (සංගීතය)" },
            { time: 35, text: "කඳු වැටි වටකර හෙමිහිට..." },
            { time: 40, text: "පීදෙන පිනි කැට අතරේ..." },
            { time: 45, text: "ඔබෙ මුව සිහිපත් වෙනවා..." },
            { time: 50, text: "සීතල සුළඟක් අතරේ..." },
            { time: 55, text: "හන්තානට පායන සන්දා..." }
        ]
    },
    {
        id: "nimhim",
        title: "Nim Him Sewwa Ma Siri Yame",
        artist: "W.D. Amaradeva",
        album: "Geetha Govindaya",
        logo: "linear-gradient(135deg, #091a14 0%, #1a4d38 100%)",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        lyrics: [
            { time: 0, text: "🎵 Beautiful Sitar Intro (සිතාර් වාදනය)" },
            { time: 6, text: "නිම් හිම් සෙව්වා මා සිරි යහනේ..." },
            { time: 12, text: "හමුවූවා යුගයෙන් යුගයේ..." },
            { time: 18, text: "සිත සැනසූ ආදර සිහිනය..." },
            { time: 24, text: "ඔබමද මා පැතූ කුමරී..." },
            { time: 30, text: "🎵 Flute Instrumental (බටනලා වාදනය)" },
            { time: 38, text: "සඳ කැන් වැසිලා කළුවර වී..." },
            { time: 44, text: "තාරකා දෑසින් මට ඉඟි බී..." },
            { time: 50, text: "සෙනෙහස දියවී හද සනසයි..." },
            { time: 56, text: "නිම් හිම් සෙව්වා මා සිරි යහනේ..." }
        ]
    },
    {
        id: "mangala",
        title: "Mangala Mal",
        artist: "Milton Mallawarachchi",
        album: "Milton Golden Classics",
        logo: "linear-gradient(135deg, #2b0416 0%, #6d0a39 100%)",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        lyrics: [
            { time: 0, text: "🎵 Retro Synthesizer Intro (වාදනය)" },
            { time: 8, text: "මංගල මල් දෝතින් අරගෙන..." },
            { time: 14, text: "ඔබ එන මඟ මා සැරසී ඉන්නම්..." },
            { time: 20, text: "පෙම් පණිවුඩ තටු සලසාලා..." },
            { time: 26, text: "ආදර ලෝකයේ රජවන්නම්..." },
            { time: 32, text: "🎵 Guitar Interlude (ගිටාර් වාදනය)" },
            { time: 42, text: "දිලිසෙන තරු කැට අහසේ පිපිලා..." },
            { time: 48, text: "ඔබෙ රූ සිහිනෙන් මට පෙනිලා..." },
            { time: 54, text: "සැනසුණු සිත මගේ ඉගිලී යන්නම්..." },
            { time: 60, text: "මංගල මල් දෝතින් අරගෙන..." }
        ]
    },
    {
        id: "dilhani",
        title: "Dilhani Duwani",
        artist: "Clarence Wijewardena",
        album: "Golden Pops",
        logo: "linear-gradient(135deg, #2e2600 0%, #695700 100%)",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        lyrics: [
            { time: 0, text: "🎵 Calypso Beat Intro (බේස් වාදනය)" },
            { time: 7, text: "දිල්හානි දුවණී මගේ..." },
            { time: 12, text: "සුරතල් මල් හිනාවයි ඔබේ..." },
            { time: 17, text: "සිත සතුටින් පිරී යනවා..." },
            { time: 22, text: "ඔබ මා ලඟ රැඳෙනා පැයේ..." },
            { time: 27, text: "🎵 Upbeat Conga Solo (සංගීතය)" },
            { time: 35, text: "කිරිල්ලියක සේ පියඹාලා..." },
            { time: 40, text: "ගී සිංදු කියන්නකෝ හිනැහී..." },
            { time: 45, text: "කිරි කෝඩු හිතට සැනසීම..." },
            { time: 50, text: "ඔබගේ ලඟ ඇත දිල්හානී..." }
        ]
    },
    {
        id: "rankurahan",
        title: "Ran Kurahan Mala Semයි",
        artist: "Gunadasa Kapuge",
        album: "Kampana",
        logo: "linear-gradient(135deg, #1c082b 0%, #441469 100%)",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        lyrics: [
            { time: 0, text: "🎵 Melodious Violin Intro (මියුරු වයලීන වාදනය)" },
            { time: 9, text: "රන් කුරහන් මල සේමයි..." },
            { time: 15, text: "ඈත කන්ද මුදුනෙන් එන සුවඳයි..." },
            { time: 21, text: "නෙලාගන්න බැරි වුණත් සඟවයි..." },
            { time: 27, text: "මගේ හිතේ තියෙනා ආදරයයි..." },
            { time: 33, text: "🎵 Flute Solo (බටනලා වාදනය)" },
            { time: 43, text: "මඩ දිය මත පිපෙනා නෙළුමක්..." },
            { time: 49, text: "විකසිත වී සුවඳ විහිදුවයි..." },
            { time: 55, text: "මා දෑසට කඳුලක් එක්කර..." },
            { time: 61, text: "නෙලාගන්න බැරි මලක් වුණා..." }
        ]
    }
];

// ----------------------------------------------------
// State Variables
// ----------------------------------------------------

let currentMode = 'fm'; // 'fm' or 'playlist'
let currentTrackIndex = 0;
let currentFMStation = FM_STATIONS[0];
let isPlaying = false;
let isMuted = false;
let volume = 0.8; // 0.0 to 1.0
let isShuffle = false;
let isRepeat = false;
let favorites = JSON.parse(localStorage.getItem('sindu_favorites') || '[]');
let sleepTimerId = null;
let sleepTimerEndTime = null;

// Web Audio API
let audioCtx = null;
let analyser = null;
let source = null;
let dataArray = null;
let bufferLength = 0;
let eqBass = null;
let eqVocal = null;
let eqTreble = null;
let isAudioCtxConnected = false;
let bypassWebAudio = true; // Set to true to bypass Web Audio context connection and prevent browser CORS silencing

// Simulated Visualizer variables (for CORS restricted streams)
let simAngle = 0;
let simFrequencies = Array.from({ length: 64 }, () => Math.random() * 50);

// Lyrics state
let activeLyricLineIndex = -1;
let autoscrollLyrics = true;

// DOM Elements
const audio = document.getElementById('audio-player');
const mainPlayBtn = document.getElementById('ctrl-play');
const playTitle = document.getElementById('player-title');
const playArtist = document.getElementById('player-artist');
const playArt = document.getElementById('player-art');
const artContainer = document.getElementById('art-container');
const liveBadge = document.getElementById('live-badge');
const progressContainer = document.getElementById('progress-container');
const progressFill = document.getElementById('progress-fill');
const progressHandle = document.getElementById('progress-handle');
const currentTimeEl = document.getElementById('current-time');
const totalDurationEl = document.getElementById('total-duration');
const volumeFill = document.getElementById('volume-fill');
const volumeHandle = document.getElementById('volume-slider-handle');
const volumeIcon = document.getElementById('volume-icon');
const canvas = document.getElementById('visualizer-canvas');
const ctx = canvas.getContext('2d');
const lyricsDrawer = document.getElementById('lyrics-drawer');
const lyricsBody = document.getElementById('lyrics-body');
const lyricsToggleBtn = document.getElementById('lyrics-toggle-btn');
const favBtn = document.getElementById('ctrl-fav');

// ----------------------------------------------------
// Initialize App
// ----------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
    // Generate UI lists
    renderFMList();
    renderPlaylist();
    
    // Set initial display
    updatePlayerMeta();
    setupVolumeSlider();
    
    // Setup canvas resolution
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initial theme check
    const savedTheme = localStorage.getItem('sindu_theme') || 'theme-neon-night';
    setTheme(savedTheme);

    // Audio elements event listeners
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', () => {
        if (currentMode === 'playlist') {
            totalDurationEl.textContent = formatTime(audio.duration);
        }
    });
    audio.addEventListener('ended', handlePlaybackEnd);
    audio.addEventListener('error', handlePlaybackError);

    // Set initial mute/volume state
    audio.volume = volume;
    updateVolumeSliderUI();

    // Start loop for animation
    drawVisualizer();
});

// ----------------------------------------------------
// UI Rendering & Switching
// ----------------------------------------------------

function switchMode(mode) {
    if (currentMode === mode) return;
    
    // Pause previous
    pauseAudio();
    
    currentMode = mode;
    
    // Toggle active tab buttons
    document.getElementById('tab-fm').classList.toggle('active', mode === 'fm');
    document.getElementById('tab-playlist').classList.toggle('active', mode === 'playlist');
    
    // Toggle lists
    document.getElementById('fm-list').classList.toggle('active', mode === 'fm');
    document.getElementById('playlist-list').classList.toggle('active', mode === 'playlist');
    
    // Toggle UI components specific to playlist
    if (mode === 'playlist') {
        liveBadge.classList.add('hidden');
        progressContainer.classList.add('active');
        lyricsToggleBtn.classList.remove('hidden');
        currentTrackIndex = 0;
    } else {
        liveBadge.classList.remove('hidden');
        progressContainer.classList.remove('active');
        lyricsToggleBtn.classList.add('hidden');
        lyricsDrawer.classList.add('hidden');
    }
    
    updatePlayerMeta();
    updateFavoriteUI();
}

function renderFMList() {
    const container = document.getElementById('fm-channels-container');
    container.innerHTML = '';
    
    FM_STATIONS.forEach((station, index) => {
        const isActive = currentMode === 'fm' && currentFMStation.id === station.id;
        const isFav = favorites.includes(station.id);
        
        const card = document.createElement('div');
        card.className = `list-item-card ${isActive ? 'active' : ''}`;
        card.onclick = () => selectFMStation(index);
        
        card.innerHTML = `
            <div class="card-num">${(index + 1).toString().padStart(2, '0')}</div>
            <div class="card-art-thumb" style="background: ${station.logo}"></div>
            <div class="card-info">
                <div class="card-title">${station.title}</div>
                <div class="card-subtitle">${station.subtitle}</div>
            </div>
            ${isFav ? '<i class="fa-solid fa-heart card-fav-indicator"></i>' : ''}
            <div class="card-badge">FM</div>
        `;
        container.appendChild(card);
    });
}

function renderPlaylist() {
    const container = document.getElementById('playlist-container');
    container.innerHTML = '';
    
    PLAYLIST_SONGS.forEach((song, index) => {
        const isActive = currentMode === 'playlist' && currentTrackIndex === index;
        const isFav = favorites.includes(song.id);
        
        const card = document.createElement('div');
        card.className = `list-item-card ${isActive ? 'active' : ''}`;
        card.onclick = () => selectPlaylistSong(index);
        
        card.innerHTML = `
            <div class="card-num">${(index + 1).toString().padStart(2, '0')}</div>
            <div class="card-art-thumb" style="background: ${song.logo}"></div>
            <div class="card-info">
                <div class="card-title">${song.title}</div>
                <div class="card-subtitle">${song.artist} • ${song.album}</div>
            </div>
            ${isFav ? '<i class="fa-solid fa-heart card-fav-indicator"></i>' : ''}
            <div class="card-badge">MP3</div>
        `;
        container.appendChild(card);
    });
}

function filterFMChannels() {
    const query = document.getElementById('fm-search').value.toLowerCase();
    const cards = document.getElementById('fm-channels-container').querySelectorAll('.list-item-card');
    
    FM_STATIONS.forEach((station, index) => {
        const matches = station.title.toLowerCase().includes(query) || station.genre.toLowerCase().includes(query) || station.subtitle.toLowerCase().includes(query);
        cards[index].style.display = matches ? 'flex' : 'none';
    });
}

function filterPlaylist() {
    const query = document.getElementById('playlist-search').value.toLowerCase();
    const cards = document.getElementById('playlist-container').querySelectorAll('.list-item-card');
    
    PLAYLIST_SONGS.forEach((song, index) => {
        const matches = song.title.toLowerCase().includes(query) || song.artist.toLowerCase().includes(query) || song.album.toLowerCase().includes(query);
        cards[index].style.display = matches ? 'flex' : 'none';
    });
}

// ----------------------------------------------------
// Playback Control Logic
// ----------------------------------------------------

function initAudioContext() {
    if (bypassWebAudio) return;
    if (audioCtx) return;
    
    try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContextClass();
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 128; // Small fft for retro stylized bars
        bufferLength = analyser.frequencyBinCount;
        dataArray = new Uint8Array(bufferLength);
        
        // Equalizer Biquad Filter Nodes
        eqBass = audioCtx.createBiquadFilter();
        eqBass.type = 'lowshelf';
        eqBass.frequency.value = 200; // Bass below 200Hz
        
        eqVocal = audioCtx.createBiquadFilter();
        eqVocal.type = 'peaking';
        eqVocal.Q.value = 1.0;
        eqVocal.frequency.value = 1000; // Vocals around 1kHz
        
        eqTreble = audioCtx.createBiquadFilter();
        eqTreble.type = 'highshelf';
        eqTreble.frequency.value = 4000; // Treble above 4kHz
        
        // Connect Element
        source = audioCtx.createMediaElementSource(audio);
        
        // Connect chain: source -> bass -> vocal -> treble -> analyser -> destination
        source.connect(eqBass);
        eqBass.connect(eqVocal);
        eqVocal.connect(eqTreble);
        eqTreble.connect(analyser);
        analyser.connect(audioCtx.destination);
        
        isAudioCtxConnected = true;
        
        // Initial gains
        updateEQ();
    } catch (e) {
        console.error("Web Audio API not supported or blocked by security policy", e);
        bypassWebAudio = true;
    }
}

function selectFMStation(index) {
    currentFMStation = FM_STATIONS[index];
    renderFMList();
    updatePlayerMeta();
    loadAndPlay(currentFMStation.streamUrl, true);
}

function selectPlaylistSong(index) {
    currentTrackIndex = index;
    renderPlaylist();
    updatePlayerMeta();
    loadAndPlay(PLAYLIST_SONGS[currentTrackIndex].url, false);
}

function loadAndPlay(url, isFM) {
    isPlaying = false;
    mainPlayBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
    
    // Stop previous sleep timers / timeouts
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    
    // Web Audio connection requires CORS headers. If server blocks, we reload without crossorigin to allow play
    if (!bypassWebAudio) {
        audio.crossOrigin = "anonymous";
    } else {
        audio.removeAttribute('crossorigin');
        audio.crossOrigin = null;
    }
    
    audio.src = url;
    audio.load();
    
    // Attempt play
    const playPromise = audio.play();
    if (playPromise !== undefined) {
        playPromise.then(() => {
            initAudioContext();
            isPlaying = true;
            mainPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            playArt.classList.remove('playing-paused');
            
            if (isFM) {
                liveBadge.innerHTML = `<span class="pulse-dot"></span> LIVE`;
                liveBadge.className = "badge badge-live";
            }
        }).catch(err => {
            console.warn("CORS or playback issue. Retrying without CORS settings...", err);
            // Retry without crossOrigin (mutes visualizer analysis but plays audio)
            bypassWebAudio = true;
            audio.removeAttribute('crossorigin');
            audio.crossOrigin = null;
            audio.src = url;
            audio.load();
            audio.play().then(() => {
                isPlaying = true;
                mainPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
                playArt.classList.remove('playing-paused');
            }).catch(e => {
                console.error("Critical Audio Playback Failure:", e);
                // Fallback to sample music
                handlePlaybackError();
            });
        });
    }
}

function togglePlay() {
    initAudioContext();
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    if (!audio.src) {
        // First load
        if (currentMode === 'fm') {
            selectFMStation(0);
        } else {
            selectPlaylistSong(0);
        }
        return;
    }

    if (isPlaying) {
        pauseAudio();
    } else {
        audio.play().then(() => {
            isPlaying = true;
            mainPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            playArt.classList.remove('playing-paused');
        }).catch(err => {
            console.error("Playback failed", err);
            handlePlaybackError();
        });
    }
}

function pauseAudio() {
    audio.pause();
    isPlaying = false;
    mainPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    playArt.classList.add('playing-paused');
}

function playNext() {
    if (currentMode === 'fm') {
        let index = FM_STATIONS.findIndex(s => s.id === currentFMStation.id);
        index = (index + 1) % FM_STATIONS.length;
        selectFMStation(index);
    } else {
        if (isShuffle) {
            currentTrackIndex = Math.floor(Math.random() * PLAYLIST_SONGS.length);
        } else {
            currentTrackIndex = (currentTrackIndex + 1) % PLAYLIST_SONGS.length;
        }
        selectPlaylistSong(currentTrackIndex);
    }
}

function playPrevious() {
    if (currentMode === 'fm') {
        let index = FM_STATIONS.findIndex(s => s.id === currentFMStation.id);
        index = (index - 1 + FM_STATIONS.length) % FM_STATIONS.length;
        selectFMStation(index);
    } else {
        if (isShuffle) {
            currentTrackIndex = Math.floor(Math.random() * PLAYLIST_SONGS.length);
        } else {
            currentTrackIndex = (currentTrackIndex - 1 + PLAYLIST_SONGS.length) % PLAYLIST_SONGS.length;
        }
        selectPlaylistSong(currentTrackIndex);
    }
}

function handlePlaybackEnd() {
    if (currentMode === 'playlist') {
        if (isRepeat) {
            audio.currentTime = 0;
            audio.play();
        } else {
            playNext();
        }
    }
}

function handlePlaybackError() {
    console.warn("Audio stream failed. Loading fallback/demo audio path...");
    
    let fallback = "";
    if (currentMode === 'fm') {
        fallback = currentFMStation.fallbackUrl;
        liveBadge.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> OFFLINE (DEMO)`;
        liveBadge.className = "badge btn-danger";
    } else {
        fallback = PLAYLIST_SONGS[currentTrackIndex].url;
    }
    
    // Play the fallback demo
    audio.removeAttribute('crossorigin');
    audio.crossOrigin = null;
    audio.src = fallback;
    audio.load();
    audio.play().then(() => {
        isPlaying = true;
        mainPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        playArt.classList.remove('playing-paused');
    }).catch(e => {
        console.error("Fallback path also failed", e);
        mainPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        isPlaying = false;
        alert("Audio stream failed to load. Please check your internet connection.");
    });
}

// ----------------------------------------------------
// UI Sync & Metadata Updates
// ----------------------------------------------------

function updatePlayerMeta() {
    if (currentMode === 'fm') {
        playTitle.textContent = currentFMStation.title;
        playArtist.textContent = currentFMStation.genre;
        
        // CSS Logo background replacement for album art
        playArt.src = "";
        playArt.style.display = "none";
        artContainer.style.background = currentFMStation.logo;
        
        // Hide lyrics option
        lyricsDrawer.classList.add('hidden');
    } else {
        const song = PLAYLIST_SONGS[currentTrackIndex];
        playTitle.textContent = song.title;
        playArtist.textContent = song.artist + " • " + song.album;
        
        playArt.style.display = "block";
        playArt.src = "assets/cover.png";
        artContainer.style.background = song.logo;
        
        // Populate lyrics
        renderLyrics(song.lyrics);
    }
    
    updateFavoriteUI();
}

function updateProgress() {
    if (currentMode !== 'playlist' || isNaN(audio.duration)) return;
    
    const pct = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = pct + '%';
    progressHandle.style.left = pct + '%';
    
    currentTimeEl.textContent = formatTime(audio.currentTime);
    
    // Lyrics sync highlight
    syncLyricsHighlight(audio.currentTime);
}

function seekAudio(e) {
    if (currentMode !== 'playlist' || isNaN(audio.duration)) return;
    const rect = document.getElementById('progress-track').getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    audio.currentTime = pos * audio.duration;
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return mins + ":" + secs.toString().padStart(2, '0');
}

// ----------------------------------------------------
// Lyrics Sync Engine
// ----------------------------------------------------

function renderLyrics(lyrics) {
    lyricsBody.innerHTML = '';
    activeLyricLineIndex = -1;
    
    if (!lyrics || lyrics.length === 0) {
        lyricsBody.innerHTML = '<p class="lyric-prompt">Lyrics unavailable for this song</p>';
        return;
    }
    
    lyrics.forEach((line, index) => {
        const el = document.createElement('p');
        el.className = 'lyric-line';
        el.dataset.time = line.time;
        el.dataset.index = index;
        el.textContent = line.text;
        lyricsBody.appendChild(el);
    });
}

function syncLyricsHighlight(time) {
    const lines = lyricsBody.querySelectorAll('.lyric-line');
    if (lines.length === 0) return;
    
    let highlightIndex = -1;
    
    for (let i = 0; i < lines.length; i++) {
        const lineTime = parseFloat(lines[i].dataset.time);
        if (time >= lineTime) {
            highlightIndex = i;
        } else {
            break;
        }
    }
    
    if (highlightIndex !== -1 && highlightIndex !== activeLyricLineIndex) {
        // Remove previous highlight
        if (activeLyricLineIndex !== -1 && lines[activeLyricLineIndex]) {
            lines[activeLyricLineIndex].classList.remove('active');
        }
        
        // Highlight active line
        const activeLine = lines[highlightIndex];
        activeLine.classList.add('active');
        activeLyricLineIndex = highlightIndex;
        
        // Autoscroll
        if (autoscrollLyrics) {
            const containerHeight = lyricsBody.clientHeight;
            const lineTop = activeLine.offsetTop;
            const lineHeight = activeLine.clientHeight;
            
            // Scroll to center line in container
            lyricsBody.scrollTop = lineTop - (containerHeight / 2) + (lineHeight / 2);
        }
    }
}

function toggleLyricsDrawer() {
    lyricsDrawer.classList.toggle('hidden');
    
    // Auto-scroll update if opening
    if (!lyricsDrawer.classList.contains('hidden') && activeLyricLineIndex !== -1) {
        setTimeout(() => {
            const activeLine = lyricsBody.querySelectorAll('.lyric-line')[activeLyricLineIndex];
            if (activeLine) {
                lyricsBody.scrollTop = activeLine.offsetTop - (lyricsBody.clientHeight / 2);
            }
        }, 100);
    }
}

function toggleLyricsAutoscroll() {
    autoscrollLyrics = !autoscrollLyrics;
    const btn = document.querySelector('.lyrics-header button');
    btn.classList.toggle('active-badge', autoscrollLyrics);
}

// ----------------------------------------------------
// Volume Control
// ----------------------------------------------------

function setupVolumeSlider() {
    const volumeTrack = document.getElementById('volume-track');
    // Volume initial UI sync
    updateVolumeSliderUI();
}

function adjustVolume(e) {
    const rect = document.getElementById('volume-track').getBoundingClientRect();
    let pos = (e.clientX - rect.left) / rect.width;
    pos = Math.max(0, Math.min(1, pos));
    
    volume = pos;
    audio.volume = volume;
    isMuted = false;
    
    updateVolumeSliderUI();
}

function toggleMute() {
    isMuted = !isMuted;
    audio.muted = isMuted;
    updateVolumeSliderUI();
}

function updateVolumeSliderUI() {
    const fill = isMuted ? 0 : volume * 100;
    volumeFill.style.width = fill + '%';
    volumeHandle.style.left = fill + '%';
    
    if (isMuted || volume === 0) {
        volumeIcon.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
        volumeIcon.style.color = 'var(--text-muted)';
    } else if (volume < 0.4) {
        volumeIcon.innerHTML = '<i class="fa-solid fa-volume-low"></i>';
        volumeIcon.style.color = 'var(--text-main)';
    } else {
        volumeIcon.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
        volumeIcon.style.color = 'var(--text-main)';
    }
}

// ----------------------------------------------------
// Audio Equalizer Control
// ----------------------------------------------------

function toggleEQ() {
    const body = document.getElementById('eq-body');
    const arrow = document.getElementById('eq-arrow');
    body.classList.toggle('hidden');
    arrow.classList.toggle('rotate');
}

function updateEQ() {
    if (!isAudioCtxConnected || bypassWebAudio) return;
    
    const bassVal = parseFloat(document.getElementById('eq-bass').value);
    const vocalVal = parseFloat(document.getElementById('eq-vocal').value);
    const trebleVal = parseFloat(document.getElementById('eq-treble').value);
    
    eqBass.gain.value = bassVal;
    eqVocal.gain.value = vocalVal;
    eqTreble.gain.value = trebleVal;
}

function setEQPreset(preset) {
    const bassSlider = document.getElementById('eq-bass');
    const vocalSlider = document.getElementById('eq-vocal');
    const trebleSlider = document.getElementById('eq-treble');
    
    // Remove active state
    document.querySelectorAll('.eq-preset-buttons button').forEach(b => b.classList.remove('active'));
    
    if (preset === 'flat') {
        bassSlider.value = 0;
        vocalSlider.value = 0;
        trebleSlider.value = 0;
        event.target.classList.add('active');
    } else if (preset === 'bass') {
        bassSlider.value = 8;
        vocalSlider.value = 1;
        trebleSlider.value = -2;
        event.target.classList.add('active');
    } else if (preset === 'vocal') {
        bassSlider.value = -3;
        vocalSlider.value = 7;
        trebleSlider.value = 3;
        event.target.classList.add('active');
    }
    
    updateEQ();
}

// ----------------------------------------------------
// Sleep Timer Drawer & Logic
// ----------------------------------------------------

function toggleSleepTimerDrawer() {
    document.getElementById('timer-drawer').classList.toggle('hidden');
}

function setSleepTimer(minutes) {
    cancelSleepTimer();
    
    const durationMs = minutes * 60 * 1000;
    sleepTimerEndTime = Date.now() + durationMs;
    
    // Toggle active badges/counters
    document.getElementById('timer-badge').classList.remove('hidden');
    document.getElementById('timer-badge').textContent = minutes;
    document.getElementById('timer-status').classList.remove('hidden');
    
    sleepTimerId = setInterval(updateSleepTimerCountdown, 1000);
    updateSleepTimerCountdown();
    
    // Show active message
    setTimeout(toggleSleepTimerDrawer, 1200);
}

function updateSleepTimerCountdown() {
    const timeLeftMs = sleepTimerEndTime - Date.now();
    
    if (timeLeftMs <= 0) {
        // Timer triggered
        cancelSleepTimer();
        pauseAudio();
        alert("Sleep Timer: Music paused.");
        return;
    }
    
    const minutesLeft = Math.floor(timeLeftMs / 1000 / 60);
    const secondsLeft = Math.floor((timeLeftMs / 1000) % 60);
    
    document.getElementById('timer-countdown').textContent = 
        minutesLeft.toString().padStart(2, '0') + ":" + secondsLeft.toString().padStart(2, '0');
    document.getElementById('timer-badge').textContent = minutesLeft;
}

function cancelSleepTimer() {
    if (sleepTimerId) {
        clearInterval(sleepTimerId);
        sleepTimerId = null;
    }
    sleepTimerEndTime = null;
    document.getElementById('timer-badge').classList.add('hidden');
    document.getElementById('timer-status').classList.add('hidden');
    document.getElementById('timer-countdown').textContent = "00:00";
}

// ----------------------------------------------------
// Shuffle & Repeat (Playlist Mode)
// ----------------------------------------------------

function toggleShuffle() {
    isShuffle = !isShuffle;
    document.getElementById('ctrl-shuffle').classList.toggle('active', isShuffle);
}

function toggleRepeat() {
    isRepeat = !isRepeat;
    document.getElementById('ctrl-repeat').classList.toggle('active', isRepeat);
}

// ----------------------------------------------------
// Favorites Local Storage Persistence
// ----------------------------------------------------

function toggleFavorite() {
    const activeId = currentMode === 'fm' ? currentFMStation.id : PLAYLIST_SONGS[currentTrackIndex].id;
    const index = favorites.indexOf(activeId);
    
    if (index === -1) {
        favorites.push(activeId);
    } else {
        favorites.splice(index, 1);
    }
    
    localStorage.setItem('sindu_favorites', JSON.stringify(favorites));
    updateFavoriteUI();
    renderFMList();
    renderPlaylist();
}

function updateFavoriteUI() {
    const activeId = currentMode === 'fm' ? currentFMStation.id : PLAYLIST_SONGS[currentTrackIndex].id;
    const isFav = favorites.includes(activeId);
    
    if (isFav) {
        favBtn.innerHTML = '<i class="fa-solid fa-heart"></i>';
        favBtn.style.color = 'var(--color-primary)';
    } else {
        favBtn.innerHTML = '<i class="fa-regular fa-heart"></i>';
        favBtn.style.color = 'var(--text-muted)';
    }
}

// ----------------------------------------------------
// Themes Management
// ----------------------------------------------------

function setTheme(themeName) {
    // Remove previous themes
    document.body.className = '';
    document.body.classList.add(themeName);
    
    // Save theme
    localStorage.setItem('sindu_theme', themeName);
    
    // Update active dropdown UI
    document.querySelectorAll('.theme-menu button').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('onclick').includes(themeName)) {
            btn.classList.add('active');
        }
    });
}

// ----------------------------------------------------
// Canvas Graphic Audio Visualizer
// ----------------------------------------------------

function resizeCanvas() {
    // Get computing bounding box
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
}

function drawVisualizer() {
    requestAnimationFrame(drawVisualizer);
    
    const w = canvas.width / (window.devicePixelRatio || 1);
    const h = canvas.height / (window.devicePixelRatio || 1);
    const cx = w / 2;
    const cy = h / 2;
    
    ctx.clearRect(0, 0, w, h);
    
    // Retrieve data
    let frequencies = [];
    const pointsCount = 48; // Number of bars around visualizer circle
    
    if (isPlaying && isAudioCtxConnected && !bypassWebAudio) {
        analyser.getByteFrequencyData(dataArray);
        // Map Uint8 data to fits
        for (let i = 0; i < pointsCount; i++) {
            const bin = Math.floor((i / pointsCount) * bufferLength * 0.7);
            frequencies.push(dataArray[bin]);
        }
    } else if (isPlaying) {
        // Fallback simulated frequencies
        simAngle += 0.05;
        for (let i = 0; i < pointsCount; i++) {
            // Noise generator for organic look
            const noise = Math.sin(simAngle + i * 0.3) * Math.cos(simAngle * 0.5 + i * 0.1) * 35;
            frequencies.push(Math.max(10, 45 + noise));
        }
    } else {
        // Idle frequencies
        for (let i = 0; i < pointsCount; i++) {
            frequencies.push(0);
        }
    }
    
    // Draw visualizer neon circular bars
    const innerRadius = 105;
    const themeStyle = getComputedStyle(document.body);
    const primaryColor = themeStyle.getPropertyValue('--color-primary').trim();
    const secondaryColor = themeStyle.getPropertyValue('--color-secondary').trim();
    
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    
    for (let i = 0; i < pointsCount; i++) {
        const val = frequencies[i];
        const amp = (val / 255) * 60; // Max bar height
        
        const angle = (i / pointsCount) * Math.PI * 2 + simAngle * 0.01;
        
        // Start point on circle border
        const x1 = cx + Math.cos(angle) * innerRadius;
        const y1 = cy + Math.sin(angle) * innerRadius;
        
        // End point extending outwards
        const x2 = cx + Math.cos(angle) * (innerRadius + amp);
        const y2 = cy + Math.sin(angle) * (innerRadius + amp);
        
        // Gradient color for bar
        const grad = ctx.createLinearGradient(x1, y1, x2, y2);
        grad.addColorStop(0, primaryColor);
        grad.addColorStop(1, secondaryColor);
        
        ctx.strokeStyle = grad;
        ctx.shadowColor = primaryColor;
        ctx.shadowBlur = isPlaying ? 8 : 0;
        
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    }
    
    // Reset shadow
    ctx.shadowBlur = 0;
}
