

let freedomLevel = 100;
let eagleCount = "INFINITE";
let burgerConsumption = "OFF THE CHARTS";
let currentSection = 'freedom';
let audioContext = null;

function initAudio() {
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        console.log("🇺🇸 AUDIO FREEDOM INITIALIZED 🇺🇸");
    } catch (e) {
        console.log("Audio not supported - continuing with silent patriotism");
    }
}

document.addEventListener('DOMContentLoaded', function() {
    console.log("🇺🇸 WELCOME TO 'MURICA! 🇺🇸");
    console.log("Initializing freedom protocols...");
    initAudio();
    initializeFreedom();
    playFreedomAnthem();

    setTimeout(() => {
        for (let i = 0; i < 10; i++) {
            setTimeout(() => playEagleScreech(), i * 50);
        }

        setTimeout(() => {
            for (let i = 0; i < 10; i++) {
                setTimeout(() => playGunshot(), i * 30);
            }
        }, 200);

        setTimeout(() => {
            for (let i = 0; i < 10; i++) {
                setTimeout(() => playEagleScreech(), i * 100);
                setTimeout(() => playGunshot(), i * 100 + 50);
            }
        }, 800);


    }, 1000);
});

function initializeFreedom() {
    updateFreedomStats();
    setupNavigation();
    setupFreedomButton();
    startFreedomAnimations();
}

function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');

    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const sectionId = this.textContent.toLowerCase().replace(' ', '-');
            showSection(sectionId);
        });
    });
}

function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionId;

        playSectionSound(sectionId);

        window.location.hash = sectionId;
    }
}

function setupFreedomButton() {
    const freedomBtn = document.querySelector('.freedom-btn');
    if (freedomBtn) {
        freedomBtn.addEventListener('click', increaseFreedom);
    }
}

function increaseFreedom() {
    freedomLevel += Math.floor(Math.random() * 50) + 10;

    if (freedomLevel > 9000) {
        freedomLevel = "OVER 9000!";
    }

    if (Math.random() > 0.7) {
        eagleCount = eagleCount === "INFINITE" ? "DOUBLE INFINITE" : "INFINITE";
    }

    const burgerLevels = ["OFF THE CHARTS", "THROUGH THE ROOF", "TO THE MOON", "BEYOND THE STARS"];
    const currentIndex = burgerLevels.indexOf(burgerConsumption);
    if (currentIndex < burgerLevels.length - 1) {
        burgerConsumption = burgerLevels[currentIndex + 1];
    }

    updateFreedomStats();

    celebrateFreedom();

    console.log("🇺🇸 FREEDOM LEVEL INCREASED! 🇺🇸");
}

function updateFreedomStats() {
    const freedomLevelEl = document.getElementById('freedom-level');
    const eagleCountEl = document.getElementById('eagle-count');
    const burgerStatEl = document.getElementById('burger-stat');

    if (freedomLevelEl) freedomLevelEl.textContent = freedomLevel + "%";
    if (eagleCountEl) eagleCountEl.textContent = eagleCount;
    if (burgerStatEl) burgerStatEl.textContent = burgerConsumption;
}

function celebrateFreedom() {
    createFreedomConfetti();

    document.body.style.animation = 'freedomShake 0.5s ease-in-out';

    setTimeout(() => {
        document.body.style.animation = '';
    }, 500);

    console.log("🎉 FREEDOM CELEBRATION! 🎉");
}

function createFreedomConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.textContent = '🇺🇸';
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-20px';
        confetti.style.fontSize = Math.random() * 20 + 20 + 'px';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;

        document.body.appendChild(confetti);

        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 5000);
    }
}

const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
        }
    }
    @keyframes freedomShake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(confettiStyle);

function playSectionSound(sectionId) {
    const sounds = {
        'freedom': "🎵 LAND OF THE FREE 🎵",
        'burgers': "🍔 BURGER NOM NOM 🍔",
        'guns': "🔫 FREEDOM STICKS 🔫",
        'capitalism': "💰 CHA-CHING! 💰",
        'pizza': "🍕 NEW YORK STYLE 🍕"
    };

    console.log(sounds[sectionId] || "🎵 'MURICAN THEME 🎵");
}

function startFreedomAnimations() {
    setInterval(() => {
        const quotes = [
            "🇺🇸 FREEDOM ISN'T FREE 🇺🇸",
            "🦅 EAGLES ARE WATCHING 🦅",
            "🍔 BURGERS MAKE YOU FREE 🍔",
            "🔫 SECOND AMENDMENT 🔫",
            "💰 CAPITALISM WORKS 💰"
        ];
        console.log(quotes[Math.floor(Math.random() * quotes.length)]);
    }, 10000);

    setInterval(updateStockTicker, 3000);
}

function updateStockTicker() {
    const ticker = document.getElementById('ticker');
    if (ticker) {
        const markets = [
            "NASDAQ: UP | DOW: UP | SPY: UP | FREEDOM: MAX",
            "NASDAQ: BOOM | DOW: YUGE | SPY: TO THE MOON | FREEDOM: INFINITE",
            "NASDAQ: FREEDOM | DOW: EAGLES | SPY: BURGERS | FREEDOM: OVER 9000",
            "NASDAQ: CAPITALISM | DOW: TAX CUTS | SPY: GUNS | FREEDOM: ABSOLUTE"
        ];
        ticker.textContent = markets[Math.floor(Math.random() * markets.length)];
    }
}

function playFreedomAnthem() {
    console.log(`
    🎵 OH SAY CAN YOU SEE... 🎵
    🎵 BY THE DAWN'S EARLY LIGHT... 🎵
    🎵 WHAT SO PROUDLY WE HAILED... 🎵
    🎵 AT THE TWILIGHT'S LAST GLEAMING... 🎵
    `);
}

document.addEventListener('keydown', function(event) {
    if (event.key.toLowerCase() === 'f' && event.ctrlKey) {
        event.preventDefault();
        increaseFreedom();
        console.log("🇺🇸 FREEDOM SHORTCUT ACTIVATED! 🇺🇸");
    }

    const sectionKeys = {
        '1': 'freedom',
        '2': 'burgers',
        '3': 'guns',
        '4': 'capitalism',
        '5': 'pizza'
    };

    if (sectionKeys[event.key]) {
        showSection(sectionKeys[event.key]);
    }
});

document.addEventListener('mouseover', function(event) {
    if (event.target.classList.contains('nav-btn')) {
        console.log("🇺🇸 NAVIGATING FREEDOM 🇺🇸");
    }
});

setInterval(() => {
    const elements = document.querySelectorAll('*');
    const randomElement = elements[Math.floor(Math.random() * elements.length)];

    if (Math.random() > 0.95) {
        randomElement.style.boxShadow = '0 0 20px rgba(255, 215, 0, 0.5)';
        setTimeout(() => {
            randomElement.style.boxShadow = '';
        }, 1000);
    }
}, 5000);

function playEagleScreech() {
    try {
        for (let i = 0; i < 3; i++) {
            const audio = new Audio('fuckinMuricanEagle.mp3');
            audio.volume = 1.0;
            audio.currentTime = 0;
            audio.play().catch(e => {
                console.log("🦅 EAGLE BLOCKED BY BROWSER - CLICK ANYWHERE FOR FREEDOM! 🦅");
                if (audioContext) {
                    const oscillator = audioContext.createOscillator();
                    const gainNode = audioContext.createGain();
                    oscillator.connect(gainNode);
                    gainNode.connect(audioContext.destination);
                    oscillator.frequency.setValueAtTime(1000, audioContext.currentTime);
                    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                    oscillator.start();
                    oscillator.stop(audioContext.currentTime + 0.3);
                }
            });
        }
        console.log("🦅🦅🦅 REAL MURICAN EAGLE SCREECH OVERLOAD! 🦅🦅🦅");
    } catch (e) {
        console.log("🦅 EAGLE SCREECH (fallback mode) 🦅");
    }
}

function playGunshot() {
    try {
        const audio = new Audio('fuckinMuricanGuns.mp3');
        audio.volume = 0.5;
        audio.currentTime = 0;
        audio.play().catch(e => {
            console.log("🔫 GUNS BLOCKED BY BROWSER - CLICK ANYWHERE FOR FREEDOM! 🔫");
            if (audioContext) {
                const bufferSize = audioContext.sampleRate * 0.1;
                const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
                const output = buffer.getChannelData(0);
                for (let i = 0; i < bufferSize; i++) {
                    output[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
                }
                const source = audioContext.createBufferSource();
                const gainNode = audioContext.createGain();
                source.buffer = buffer;
                source.connect(gainNode);
                gainNode.connect(audioContext.destination);
                gainNode.gain.setValueAtTime(0.6, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                source.start();
            }
        });
        console.log("🔫 REAL MURICAN GUNSHOT! 🔫");
    } catch (e) {
        console.log("🔫 GUNSHOT (fallback mode) 🔫");
    }
}

function playFreedomSound() {
    if (!audioContext) return;

    try {
        const notes = [523.25, 659.25, 783.99, 1046.50];

        notes.forEach((freq, index) => {
            setTimeout(() => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();

                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);

                oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
                oscillator.type = 'sawtooth';

                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.5);
            }, index * 100);
        });

        console.log("🇺🇸 FREEDOM! 🇺🇸");
    } catch (e) {
        console.log("🇺🇸 FREEDOM! (imaginary) 🇺🇸");
    }
}

function increaseFreedom() {
    freedomLevel += Math.floor(Math.random() * 50) + 10;

    if (freedomLevel > 9000) {
        freedomLevel = "OVER 9000!";
    }

    if (Math.random() > 0.7) {
        eagleCount = eagleCount === "INFINITE" ? "DOUBLE INFINITE" : "INFINITE";
    }

    const burgerLevels = ["OFF THE CHARTS", "THROUGH THE ROOF", "TO THE MOON", "BEYOND THE STARS"];
    const currentIndex = burgerLevels.indexOf(burgerConsumption);
    if (currentIndex < burgerLevels.length - 1) {
        burgerConsumption = burgerLevels[currentIndex + 1];
    }

    updateFreedomStats();

    celebrateFreedom();

    for (let i = 0; i < 5; i++) {
        setTimeout(() => playEagleScreech(), i * 100);
        setTimeout(() => playGunshot(), i * 100 + 50);
    }

    console.log("🇺🇸 FREEDOM LEVEL INCREASED! 🇺🇸");
}

window.increaseFreedom = increaseFreedom;
window.showSection = showSection;
window.playEagleScreech = playEagleScreech;
window.playGunshot = playGunshot;
window.playFreedomSound = playFreedomSound;

console.log("🇺🇸 'MURICA INITIALIZED - FREEDOM LEVEL: MAXIMUM 🇺🇸");
console.log("Navigate with number keys 1-5 or use Ctrl+F for more freedom!");
console.log("🎵 MARIO SFX REMOVED - PURE EAGLE AND GUN CHAOS! 🎵");
console.log("🔊 EAGLE SCREECHES NOW AT 750% VOLUME WITH 3x AUDIO INSTANCES! 🔊");
console.log("🚨 WARNING: DEAFENING PATRIOTIC VOLUME - TURN SPEAKERS TO 1% OR RISK EAR DAMAGE! 🚨");
