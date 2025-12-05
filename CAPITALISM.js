

let freedomLevel = 100;
let eagleCount = "INFINITE";
let burgerConsumption = "OFF THE CHARTS";
let currentSection = 'freedom';
let audioContext = null;

function initAudio() {
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
    }
}

document.addEventListener('DOMContentLoaded', function() {
    initAudio();
    initializeFreedom();
    playFreedomAnthem();

    let audioEnabled = false;
    const enableAudio = () => {
        if (!audioEnabled) {
            audioEnabled = true;
            setTimeout(() => {
                playEagleScreech();
                setTimeout(() => playGunshot(), 200);
            }, 500);
        }
    };

    document.addEventListener('click', enableAudio);
    document.addEventListener('keydown', enableAudio);
    document.addEventListener('touchstart', enableAudio);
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
            const sectionMappings = {
                'FREEDOM': 'freedom',
                'BURGERS': 'burgers',
                'GUNS': 'guns',
                'CAPITALISM': 'capitalism',
                'NY PIZZA': 'pizza'
            };
            const sectionId = sectionMappings[this.textContent.trim()];
            if (sectionId) {
                showSection(sectionId);
            }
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
}

function startFreedomAnimations() {
    setInterval(() => {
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
}

document.addEventListener('keydown', function(event) {
    if (event.key.toLowerCase() === 'f' && event.ctrlKey) {
        event.preventDefault();
        increaseFreedom();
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
        const audio = new Audio('fuckinMuricanEagle.mp3');
        audio.volume = 0.15;
        audio.currentTime = 0;
        audio.play().catch(e => {
            if (audioContext) {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                oscillator.frequency.setValueAtTime(1000, audioContext.currentTime);
                gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.3);
            }
        });
    } catch (e) {
    }
}

function playGunshot() {
    try {
        const audio = new Audio('fuckinMuricanGuns.mp3');
        audio.volume = 0.15;
        audio.currentTime = 0;
        audio.play().catch(e => {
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
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                source.start();
            }
        });
    } catch (e) {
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
    } catch (e) {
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

    setTimeout(() => playEagleScreech(), 200);
    setTimeout(() => playGunshot(), 400);
}

window.increaseFreedom = increaseFreedom;
window.showSection = showSection;
window.playEagleScreech = playEagleScreech;
window.playGunshot = playGunshot;
window.playFreedomSound = playFreedomSound;
