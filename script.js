// --- СЛОВНИК ПЕРЕКЛАДІВ ---
const translations = {
    uk: {
        "site-title": "SkoroGames༼ つ ◕_◕",
        "settings-btn": "⚙️ Налаштування",
        "category-label": "Категорія: ",
        "cat-all": "Усі ігри (Звичайні)",
        "cat-1p": "На одного гравця",
        "cat-2p": "На двох гравців",
        "settings-title": "Налаштування",
        "lang-label": "Мова (Language):",
        "volume-label": "Гучність звуку:",
        "badge-2p": "2 гравці",
        "badge-1p": "1 гравець",
        "game-tictactoe": "Хрестики-нулики",
        "game-pingpong": "Пінг-понг",
        "game-chess": "Шахи",
        "game-snake": "Змійка",
        "btn-local": "💻 Грати на одному пристрої",
        "btn-room": "🌐 Кімната (грати з другом)",
        "btn-create-room": "Створити кімнату",
        "room-code-text": "Код твоєї кімнати:",
        "room-wait-text": "Передай цей код другу та чекай підключення...",
        "join-placeholder": "Введи код кімнати",
        "btn-join": "Приєднатися",
        "btn-restart": "Заново",
        "turn-text": "Хід гравця: ",
        "win-text": " переміг! 🎉",
        "draw-text": "Нічия! 🤝",
        "dev-msg": " в розробці! Скоро буде доступна.",
        "snake-msg": "Запускаємо одиночну гру: ",
        "snake-score": "Рахунок:",
        "snake-best": "Рекорд:",
        "snake-default-status": "Збирай яблука та уникай стін!",
        "snake-game-over": "Гра закінчена! Натисни 'Заново'.",
        "snake-restart-btn": "Заново",
        "snake-controls": "Керування: Стрілки на клавіатурі або W / A / S / D",
        "pong-score-p1": "Гравець О (1):",
        "pong-score-p2": "Гравець Х (2):",
        "pong-status-serve1": "Подача гравця 1...",
        "pong-status-serve2": "Подача гравця 2...",
        "pong-status-play1": "Гра йде! Подає гравець 1",
        "pong-status-play2": "Гра йде! Подає гравець 2",
        "pong-status-point1": "Гравець 1 заробляє бал! Наступна подача...",
        "pong-status-point2": "Гравець 2 заробляє бал! Наступна подача...",
        "pong-controls": "Керування: Гравець 1 (W / S) | Гравець 2 (Стрілки Вгору / Вниз)",
        "game-racing": "Трафік",
        "racing-score": "Час (сек):",
        "racing-status": "Керуй повзунком і не врізайся!",
        "racing-game-over": "Аварія! Твій час: ",
        "racing-controls": "Затисни та тягни повзунок вліво або вправо",
        "racing-horn-recharging": "Гудок перезаряджається! Ще ",
        "racing-horn-cleared": "🔊 Машина спереду звільнила смугу!",
        "racing-horn-boosted": "🔊 Машина спереду прискорилась!",
        "racing-horn-none": "Немає машин попереду для гудка!",
        "game-dino": "Динозаврик",
        "dino-score": "Рахунок:",
        "dino-best": "Рекорд:",
        "dino-status": "Плигай!",
        "dino-game-over": "Гра закінчена! Твій рахунок: ",
        "dino-controls": "Керування: Пробіл, Стрілка Вгору або клік мишкою",
        "sweeper-title": "Сапер",
        "sweeper-mines": "Міни:",
        "sweeper-flags": "Прапорці:",
        "sweeper-status": "Гра триває",
        "sweeper-win": "Перемога! 🏆",
        "sweeper-game-over": "Вибух! Гра закінчена 💥",
        "sweeper-restart": "Заново",
        "sweeper-controls": "Клік — відкрити клітинку, правий клік / довгий тап — поставити прапорець.",
        "game-flappy": "Потужноліт",
        "flappy-score": "Рахунок:",
        "flappy-best": "Рекорд:",
        "flappy-status": "Тисни Пробіл або клікай для зльоту!",
        "flappy-game-over": "Аварія! Твій рахунок: ",
        "flappy-restart": "Заново",
        "flappy-controls": "Керування: Клік мишкою або тап по екрану",
        "game-billiards": "Міні-Більярд",
        "billiards-score": "Забито куль:",
        "billiards-status": "Цілись і тягни кий для удару!",
        "billiards-restart": "Заново",
        "billiards-controls": "Керування: Затисни мишку/палець на кулі, відтягни назад для сили й відпусти.",
        "billiards-potted": "Забито: ",
        "billiards-strokes": "Рахунок: ",
        "billiards-penalty": "Біла куля в лузі! Штраф +2 очки.",
        "billiards-win": "Перемога! Твій рахунок: ",
        "chess-turn-white": "♔ Хід білих",
        "chess-turn-black": "♚ Хід чорних",
        "chess-restart": "Заново",
        "chess-captured-white": "Забрані білі:",
        "chess-captured-black": "Забрані чорні:",
        "chess-check": "— ШАХ! ⚠️",
        "chess-mate-white": "Білі перемогли матом! 🎉",
        "chess-mate-black": "Чорні перемогли матом! 🎉",
        "chess-stalemate": "Пат! Нічия 🤝",
        "chess-time-white": "Час білих вийшов! Чорні перемогли ⏱️🎉",
        "chess-time-black": "Час чорних вийшов! Білі перемогли ⏱️🎉",
        "chess-promo-title": "Вибери фігуру для пішака:",
        "chess-hint": "Натисни на фігуру, щоб побачити можливі ходи.",
        "game-2048": "2048",
        "2048-score": "Рахунок:",
        "2048-best": "Рекорд:",
        "2048-status": "З'єднуй однакові числа!",
        "2048-win": "Перемога! Ти зібрав 2048! 🏆",
        "2048-game-over": "Гра закінчена! Твій рахунок: ",
        "2048-controls": "Керування: Стрілки на клавіатурі, W/A/S/D або свайпи"
    },
    en: {
        "site-title": "SkoroGames",
        "settings-btn": "⚙️ Settings",
        "category-label": "Category: ",
        "cat-all": "All Games (Normal)",
        "cat-1p": "Singleplayer",
        "cat-2p": "Multiplayer (2 Players)",
        "settings-title": "Settings",
        "lang-label": "Language:",
        "volume-label": "Volume:",
        "badge-2p": "2 Players",
        "badge-1p": "1 Player",
        "game-tictactoe": "Tic-Tac-Toe",
        "game-pingpong": "Ping-Pong",
        "game-chess": "Chess",
        "game-snake": "Snake",
        "btn-local": "💻 Play on One Device",
        "btn-room": "🌐 Room (Play with Friend)",
        "btn-create-room": "Create Room",
        "room-code-text": "Your room code:",
        "room-wait-text": "Share this code with your friend and wait...",
        "join-placeholder": "Enter room code",
        "btn-join": "Join",
        "btn-restart": "Restart",
        "turn-text": "Player's turn: ",
        "win-text": " won! 🎉",
        "draw-text": "Draw! 🤝",
        "dev-msg": " is in development! Coming soon.",
        "snake-msg": "Starting singleplayer game: ",
        "snake-score": "Score:",
        "snake-best": "Best:",
        "snake-default-status": "Collect apples and avoid walls!",
        "snake-game-over": "Game over! Click 'Restart'.",
        "snake-restart-btn": "Restart",
        "snake-controls": "Controls: Arrow keys or W / A / S / D",
        "pong-score-p1": "Player O (1):",
        "pong-score-p2": "Player X (2):",
        "pong-status-serve1": "Player 1 serve...",
        "pong-status-serve2": "Player 2 serve...",
        "pong-status-play1": "Game on! Player 1 serving",
        "pong-status-play2": "Game on! Player 2 serving",
        "pong-status-point1": "Player 1 scores a point! Next serve...",
        "pong-status-point2": "Player 2 scores a point! Next serve...",
        "pong-controls": "Controls: Player 1 (W / S) | Player 2 (Up / Down Arrows)",
        "game-racing": "Traffic Racer",
        "racing-score": "Time (sec):",
        "racing-status": "Steer the car and don't crash!",
        "racing-game-over": "Crash! Your time: ",
        "racing-controls": "Drag the slider left or right to steer",
        "racing-horn-recharging": "Horn recharging! Wait ",
        "racing-horn-cleared": "🔊 Car ahead cleared the lane!",
        "racing-horn-boosted": "🔊 Car ahead accelerated!",
        "racing-horn-none": "No cars ahead to honk at!",
        "game-dino": "Dino Run",
        "dino-score": "Score:",
        "dino-best": "Best:",
        "dino-status": "Jump!",
        "dino-game-over": "Game over! Your score: ",
        "dino-controls": "Controls: Space, Up Arrow or mouse click",
        "sweeper-title": "Minesweeper",
        "sweeper-mines": "Mines:",
        "sweeper-flags": "Flags:",
        "sweeper-status": "Game in progress",
        "sweeper-win": "Victory! 🏆",
        "sweeper-game-over": "Boom! Game Over 💥",
        "sweeper-restart": "Restart",
        "sweeper-controls": "Click — open cell, right click / long press — place flag.",
        "game-flappy": "Potuzhnolit",
        "flappy-score": "Score:",
        "flappy-best": "Best:",
        "flappy-status": "Press Space or click to fly!",
        "flappy-game-over": "Crash! Your score: ",
        "flappy-restart": "Restart",
        "flappy-controls": "Controls: Click or tap the screen",
        "game-billiards": "Mini Billiards",
        "billiards-score": "Balls potted:",
        "billiards-status": "Aim and pull back cue to shoot!",
        "billiards-restart": "Restart",
        "billiards-controls": "Controls: Drag back from the cue ball and release.",
        "billiards-potted": "Potted: ",
        "billiards-strokes": "Score: ",
        "billiards-penalty": "Cue ball in pocket! Penalty +2 points.",
        "billiards-win": "Victory! Your score: ",
        "chess-turn-white": "♔ White's turn",
        "chess-turn-black": "♚ Black's turn",
        "chess-restart": "Restart",
        "chess-captured-white": "Captured white:",
        "chess-captured-black": "Captured black:",
        "chess-check": "— CHECK! ⚠️",
        "chess-mate-white": "White wins by checkmate! 🎉",
        "chess-mate-black": "Black wins by checkmate! 🎉",
        "chess-stalemate": "Stalemate! Draw 🤝",
        "chess-time-white": "White's time is up! Black wins ⏱️🎉",
        "chess-time-black": "Black's time is up! White wins ⏱️🎉",
        "chess-promo-title": "Choose promotion piece:",
        "chess-hint": "Click a piece to see possible moves.",
        "game-2048": "2048",
        "2048-score": "Score:",
        "2048-best": "Best:",
        "2048-status": "Combine matching numbers!",
        "2048-win": "Victory! You reached 2048! 🏆",
        "2048-game-over": "Game Over! Your score: ",
        "2048-controls": "Controls: Arrow keys, W/A/S/D or swipes"
    }
};

// Запобігаємо прокручуванню сторінки стрілками та пробілом під час гри
window.addEventListener('keydown', function(e) {
    // Перевіряємо, чи натиснуті стрілки або пробіл
    if(["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(e.code) > -1) {
        // Забороняємо стандартну поведінку браузера (прокручування)
        e.preventDefault();
    }
}, false);

let currentAnimationId = null;
let currentGameTimeout = null;

function clearPreviousGame() {
    if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }
    if (currentGameTimeout) {
        clearTimeout(currentGameTimeout);
        currentGameTimeout = null;
    }
}

let currentLang = 'uk';
let gameVolume = 50;

const categorySelect = document.getElementById('category-select');
const gameCards = document.querySelectorAll('.game-card');

const settingsBtn = document.getElementById('settings-btn');
const settingsModal = document.getElementById('settings-modal');
const closeSettings = document.getElementById('close-settings');
const volumeRange = document.getElementById('volume-range');

const modeModal = document.getElementById('mode-modal');
const closeMode = document.getElementById('close-mode');
const selectedGameTitle = document.getElementById('selected-game-title');
const gameMenuOptions = document.getElementById('game-menu-options');
const gameContainer = document.getElementById('game-container');
const localPlayBtn = document.getElementById('local-play-btn');

const initialTicTacToeHTML = gameContainer.innerHTML;

const roomToggleBtn = document.getElementById('room-toggle-btn');
const roomOptions = document.getElementById('room-options');
const createRoomBtn = document.getElementById('create-room-btn');
const roomCodeDisplay = document.getElementById('room-code-display');
const generatedCode = document.getElementById('generated-code');
const joinRoomBtn = document.getElementById('join-room-btn');
const joinCodeInput = document.getElementById('join-code-input');

let cells = document.querySelectorAll('.cell');
let gameStatus = document.getElementById('game-status');
let restartGameBtn = document.getElementById('restart-game-btn');
let restartInfo = document.getElementById('restart-info');
let restartVotesEl = document.getElementById('restart-votes');
let roomTimerEl = document.getElementById('room-timer');

let scoreX = 0;
let scoreO = 0;
let scoreXEl = document.getElementById('score-x');
let scoreOEl = document.getElementById('score-o');

let currentPlayer = 'X';
let board = ['', '', '', '', '', '', '', '', ''];
let isGameActive = false;

let currentRoomCode = null;
let myOnlineRole = null;

window.addEventListener('DOMContentLoaded', () => {
    const savedVolume = localStorage.getItem('skoro_volume');
    if (savedVolume !== null) {
        gameVolume = parseInt(savedVolume);
        if (volumeRange) volumeRange.value = gameVolume;
    }

    const savedLang = localStorage.getItem('skoro_lang');
    if (savedLang && translations[savedLang]) {
        currentLang = savedLang;
        if (langSelect) {
            langSelect.value = savedLang;
        }
        changeLanguage(savedLang);
    }
});

if (volumeRange) {
    volumeRange.addEventListener('input', (e) => {
        gameVolume = e.target.value;
        localStorage.setItem('skoro_volume', gameVolume);
    });
}

function playMoveSound(role) {
    let soundElement = null;
    if (role === 'X') {
        soundElement = document.getElementById('sound-x');
    } else if (role === 'O') {
        soundElement = document.getElementById('sound-o');
    }

    if (soundElement) {
        soundElement.volume = gameVolume / 100;
        soundElement.currentTime = 0;
        soundElement.play().catch(error => {
            console.log("Автозапуск звуку заблоковано браузером:", error);
        });
    }
}

function playBounceSound() {
    const soundElement = document.getElementById('sound-pong');
    if (soundElement) {
        soundElement.volume = gameVolume / 100;
        soundElement.currentTime = 0;
        soundElement.play().catch(error => {
            console.log("Автозапуск звуку заблоковано браузером:", error);
        });
    }
}

function playEatSound() {
    const soundElement = document.getElementById('sound-eat');
    if (soundElement) {
        soundElement.volume = gameVolume / 100;
        soundElement.currentTime = 0;
        soundElement.play().catch(error => {
            console.log("Автозапуск звуку заблоковано браузером:", error);
        });
    }
}

function playHornSound() {
    const soundElement = document.getElementById('sound-horn');
    if (soundElement) {
        soundElement.volume = gameVolume / 100;
        soundElement.currentTime = 0;
        soundElement.play().catch(error => {
            console.log("Автозапуск звуку заблоковано браузером:", error);
        });
    }
}

function playJumpSound() {
    const soundElement = document.getElementById('sound-jump');
    if (soundElement) {
        soundElement.volume = gameVolume / 100;
        soundElement.currentTime = 0;
        soundElement.play().catch(error => {
            console.log("Автозапуск звуку заблоковано браузером:", error);
        });
    }
}

function playNightSound() {
    const soundElement = document.getElementById('sound-night');
    if (soundElement) {
        soundElement.volume = gameVolume / 100;
        soundElement.currentTime = 0;
        soundElement.play().catch(error => {
            console.log("Автозапуск звуку заблоковано браузером:", error);
        });
    }
}

function playChessMoveSound() {
    const soundElement = document.getElementById('move-sound');
    if (soundElement) {
        soundElement.volume = gameVolume / 100;
        soundElement.currentTime = 0;
        soundElement.play().catch(error => {
            console.log("Автозапуск звуку заблоковано браузером:", error);
        });
    }
}

function playBilliardsSound() {
    const soundElement = document.getElementById('sound-billiards'); // або використати 'sound-pong'
    if (soundElement) {
        soundElement.volume = gameVolume / 100;
        soundElement.currentTime = 0;
        soundElement.play().catch(error => {
            console.log("Автозапуск звуку заблоковано браузером:", error);
        });
    }
}

function removeLine() {
    const existingLine = document.getElementById('winning-line');
    if (existingLine) existingLine.remove();
}

function drawLine(condition) {
    removeLine();
    if (!condition) return;

    const boardEl = cells[0].parentElement;
    if (!boardEl) return;
    boardEl.style.position = 'relative';

    const c1 = cells[condition[0]].getBoundingClientRect();
    const c3 = cells[condition[2]].getBoundingClientRect();
    const b = boardEl.getBoundingClientRect();

    let x1 = c1.left + c1.width / 2 - b.left;
    let y1 = c1.top + c1.height / 2 - b.top;
    let x2 = c3.left + c3.width / 2 - b.left;
    let y2 = c3.top + c3.height / 2 - b.top;

    const isDiagonal = (condition.join(',') === '0,4,8' || condition.join(',') === '2,4,6');

    const angle = Math.atan2(y2 - y1, x2 - x1);
    const fullLength = Math.hypot(x2 - x1, y2 - y1);
    
    const extension = 25; 
    const length = fullLength + extension * 2;
    
    let startX = x1 - Math.cos(angle) * extension;
    let startY = y1 - Math.sin(angle) * extension;

    if (isDiagonal) {
        startY -= 4; 
    }

    const line = document.createElement('div');
    line.id = 'winning-line';
    line.style.position = 'absolute';
    line.style.backgroundColor = '#111';
    line.style.height = '6px';
    line.style.borderRadius = '4px';
    line.style.zIndex = '10';
    line.style.pointerEvents = 'none';
    line.style.transformOrigin = '0 50%';
    line.style.left = `${startX}px`;
    line.style.top = `${startY}px`;
    line.style.width = `${length}px`;
    line.style.transform = `rotate(${angle * (180 / Math.PI)}deg)`;

    boardEl.appendChild(line);
}

function updateGameStatus(text) {
    if (!gameStatus) return;
    gameStatus.textContent = text;
    if (currentPlayer === 'X') {
        gameStatus.style.color = '#ff5722';
    } else {
        gameStatus.style.color = '#1976d2';
    }
}

function changeLanguage(lang) {
    currentLang = lang;
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    const inputs = document.querySelectorAll('[data-i18n-placeholder]');
    inputs.forEach(input => {
        const key = input.getAttribute('data-i18n-placeholder');
        if (translations[lang] && translations[lang][key]) {
            input.placeholder = translations[lang][key];
        }
    });

    if (isGameActive) {
        updateGameStatus(translations[currentLang]["turn-text"] + currentPlayer);
    }
}

const langSelect = document.getElementById('lang-select');
if (langSelect) {
    langSelect.addEventListener('change', (event) => {
        const selectedLang = event.target.value;
        localStorage.setItem('skoro_lang', selectedLang);
        changeLanguage(selectedLang);
    });
}

categorySelect.addEventListener('change', () => {
    const selected = categorySelect.value;
    
    gameCards.forEach(card => {
        const players = card.getAttribute('data-players');
        
        // Спочатку прибираємо клас анімації, щоб вона могла спрацювати заново
        card.classList.remove('fade-in');
        
        if (selected === 'all' || selected === players) {
            card.style.display = 'block';
            
            // Додаємо невелику затримку для каскадного ефекту появи карток
            setTimeout(() => {
                card.classList.add('fade-in');
            }, 10);
        } else {
            card.style.display = 'none';
        }
    });
});

settingsBtn.addEventListener('click', () => {
    settingsModal.classList.remove('hidden');
});

// Універсальна функція для плавного закриття будь-якого модального вікна
function closeModalSmoothly(modalElement, onComplete) {
    if (!modalElement || modalElement.classList.contains('hidden')) return;
    
    modalElement.classList.add('closing');
    setTimeout(() => {
        modalElement.classList.remove('closing');
        modalElement.classList.add('hidden');
        if (onComplete) onComplete();
    }, 240); // Час трохи менший за 0.25s в CSS, щоб уникнути блимання
}

// Плавне закриття вікна налаштувань
closeSettings.addEventListener('click', () => {
    closeModalSmoothly(settingsModal);
});

// Плавне закриття вікна з іграми
closeMode.addEventListener('click', () => {
    if (currentRoomCode) {
        localStorage.removeItem('skoro_room_' + currentRoomCode);
    }
    clearPreviousGame();
    removeLine();
    isGameActive = false;
    currentRoomCode = null;
    myOnlineRole = null;

    closeModalSmoothly(modeModal, () => {
        if (restartInfo) restartInfo.classList.add('hidden');
    });
});

gameCards.forEach(card => {
    card.addEventListener('click', () => {
        const gameName = card.querySelector('p').textContent;
        const gameId = card.getAttribute('data-game');

        selectedGameTitle.textContent = gameName;
        gameContainer.classList.add('hidden');
        gameMenuOptions.classList.remove('hidden');
        roomOptions.classList.add('hidden');
        roomCodeDisplay.classList.add('hidden');
        if (restartInfo) restartInfo.classList.add('hidden');
        modeModal.classList.remove('hidden');

        if (gameId === 'tictactoe') {
            localPlayBtn.onclick = () => {
                clearPreviousGame();
                currentRoomCode = null;
                myOnlineRole = null;
                gameMenuOptions.classList.add('hidden');
                gameContainer.classList.remove('hidden');
                
                scoreX = 0;
                scoreO = 0;

                startLocalTicTacToe();
            };
        } 
        else if (gameId === 'pingpong') {
            clearPreviousGame();
            gameMenuOptions.classList.add('hidden');
            gameContainer.classList.remove('hidden');
            if (restartInfo) restartInfo.classList.add('hidden');
            startPingPong();
        } 
        else if (gameId === 'chess') {
            clearPreviousGame();
            gameMenuOptions.classList.add('hidden');
            gameContainer.classList.remove('hidden');
            if (restartInfo) restartInfo.classList.add('hidden');
            startChess();
        }
        else if (gameId === 'snake') {
            clearPreviousGame();
            gameMenuOptions.classList.add('hidden');
            gameContainer.classList.remove('hidden');
            if (restartInfo) restartInfo.classList.add('hidden');
            startSnake();
        }
         else if (gameId === 'racing') {
            clearPreviousGame();
            gameMenuOptions.classList.add('hidden');
            gameContainer.classList.remove('hidden');
            if (restartInfo) restartInfo.classList.add('hidden');
            startRacing();
        }
        else if (gameId === 'dino') {
            clearPreviousGame();
            gameMenuOptions.classList.add('hidden');
            gameContainer.classList.remove('hidden');
            if (restartInfo) restartInfo.classList.add('hidden');
            startDino();
        }
        else if (gameId === 'sweeper') {
            clearPreviousGame();
            gameMenuOptions.classList.add('hidden');
            gameContainer.classList.remove('hidden');
            if (restartInfo) restartInfo.classList.add('hidden');
            startMinesweeper();
        }
        else if (gameId === 'flappy') {
            clearPreviousGame();
            gameMenuOptions.classList.add('hidden');
            gameContainer.classList.remove('hidden');
            if (restartInfo) restartInfo.classList.add('hidden');
            startFlappy();
        }
        else if (gameId === 'billiards') {
            clearPreviousGame();
            gameMenuOptions.classList.add('hidden');
            gameContainer.classList.remove('hidden');
            if (restartInfo) restartInfo.classList.add('hidden');
            startBilliards();
        }
        else if (gameId === '2048') {
            clearPreviousGame();
            gameMenuOptions.classList.add('hidden');
            gameContainer.classList.remove('hidden');
            if (restartInfo) restartInfo.classList.add('hidden');
            start2048();
        }
    });
});


roomToggleBtn.addEventListener('click', () => {
    roomOptions.classList.toggle('hidden');
});

function refreshTicTacToeElements() {
    cells = document.querySelectorAll('.cell');
    gameStatus = document.getElementById('game-status');
    restartGameBtn = document.getElementById('restart-game-btn');
    restartInfo = document.getElementById('restart-info');
    restartVotesEl = document.getElementById('restart-votes');
    roomTimerEl = document.getElementById('room-timer');
    scoreXEl = document.getElementById('score-x');
    scoreOEl = document.getElementById('score-o');

    if (restartGameBtn) {
        restartGameBtn.onclick = () => {
            if (currentRoomCode) {
                handleOnlineRestart();
            } else {
                startLocalTicTacToe();
            }
        };
    }
}

// --- ХРЕСТИКИ-НУЛИКИ ---
createRoomBtn.addEventListener('click', () => {
    clearPreviousGame();
    const randomCode = Math.floor(1000 + Math.random() * 9000).toString();
    generatedCode.textContent = randomCode;
    roomCodeDisplay.classList.remove('hidden');

    currentRoomCode = randomCode;
    myOnlineRole = 'X';

    const roomData = {
        code: randomCode,
        board: ['', '', '', '', '', '', '', '', ''],
        turn: 'X',
        status: 'waiting',
        winner: null,
        winningCondition: null,
        endTime: null,
        votedX: false,
        votedO: false,
        restartCount: 0,
        scoreX: 0,
        scoreO: 0
    };

    localStorage.setItem('skoro_room_' + randomCode, JSON.stringify(roomData));
    startHostPolling(randomCode);
});

joinRoomBtn.addEventListener('click', () => {
    clearPreviousGame();
    const codeToJoin = joinCodeInput.value.trim();
    const roomKey = 'skoro_room_' + codeToJoin;
    const roomDataJson = localStorage.getItem(roomKey);

    if (!roomDataJson) {
        alert("Кімнату з таким кодом не знайдено!");
        return;
    }

    currentRoomCode = codeToJoin;
    myOnlineRole = 'O';

    const roomData = JSON.parse(roomDataJson);
    roomData.status = 'active';
    localStorage.setItem(roomKey, JSON.stringify(roomData));

    gameMenuOptions.classList.add('hidden');
    gameContainer.classList.remove('hidden');
    
    gameContainer.innerHTML = initialTicTacToeHTML;
    refreshTicTacToeElements();

    startOnlineGame(codeToJoin, 'O');
});

function startHostPolling(code) {
    const roomKey = 'skoro_room_' + code;
    const interval = setInterval(() => {
        const roomData = JSON.parse(localStorage.getItem(roomKey));
        if (!roomData) {
            clearInterval(interval);
            return;
        }
        if (roomData && roomData.status === 'active') {
            clearInterval(interval);
            gameMenuOptions.classList.add('hidden');
            gameContainer.classList.remove('hidden');
            
            gameContainer.innerHTML = initialTicTacToeHTML;
            refreshTicTacToeElements();

            startOnlineGame(code, 'X');
        }
    }, 1000);
}

function startLocalTicTacToe() {
    gameContainer.innerHTML = initialTicTacToeHTML;
    refreshTicTacToeElements();

    if (scoreXEl) scoreXEl.textContent = scoreX;
    if (scoreOEl) scoreOEl.textContent = scoreO;

    board = ['', '', '', '', '', '', '', '', ''];
    isGameActive = true;
    currentPlayer = 'X';
    removeLine();
    if (restartInfo) restartInfo.classList.add('hidden');
    updateGameStatus(translations[currentLang]["turn-text"] + currentPlayer);
    
    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            const index = cell.getAttribute('data-index');
            if (board[index] !== '' || !isGameActive) return;

            board[index] = currentPlayer;
            cell.textContent = currentPlayer;
            cell.style.color = currentPlayer === 'X' ? '#ff5722' : '#1976d2';

            playMoveSound(currentPlayer);

            checkLocalWinner();
        });
    });
}

function checkLocalWinner() {
    const winningConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    let winningCondition = null;
    for (let condition of winningConditions) {
        if (board[condition[0]] && board[condition[0]] === board[condition[1]] && board[condition[0]] === board[condition[2]]) {
            winningCondition = condition;
            break;
        }
    }

    if (winningCondition) {
        updateGameStatus(currentPlayer + translations[currentLang]["win-text"]);
        isGameActive = false;
        drawLine(winningCondition);

        if (currentPlayer === 'X') {
            scoreX++;
            if (scoreXEl) scoreXEl.textContent = scoreX;
        } else {
            scoreO++;
            if (scoreOEl) scoreOEl.textContent = scoreO;
        }
        return;
    }

    if (!board.includes('')) {
        updateGameStatus(translations[currentLang]["draw-text"]);
        if (gameStatus) gameStatus.style.color = '#333';
        isGameActive = false;
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateGameStatus(translations[currentLang]["turn-text"] + currentPlayer);
}

function startOnlineGame(code, myRole) {
    currentRoomCode = code;
    myOnlineRole = myRole;
    const roomKey = 'skoro_room_' + code;
    isGameActive = true;

    const initialRoom = JSON.parse(localStorage.getItem(roomKey));
    let localRestartCount = initialRoom ? (initialRoom.restartCount || 0) : 0;

    removeLine();
    if (restartInfo) restartInfo.classList.remove('hidden');

    let lastBoardState = "";

    function updateOnlineBoard() {
        const roomData = JSON.parse(localStorage.getItem(roomKey));
        
        if (!roomData) {
            clearInterval(pollInterval);
            alert("Інший гравець вийшов з кімнати (кімнату закрито).");
            modeModal.classList.add('hidden');
            removeLine();
            if (restartInfo) restartInfo.classList.add('hidden');
            currentRoomCode = null;
            isGameActive = false;
            return;
        }

        if (roomData.scoreX !== undefined) {
            scoreX = roomData.scoreX;
            if (scoreXEl) scoreXEl.textContent = scoreX;
        }
        if (roomData.scoreO !== undefined) {
            scoreO = roomData.scoreO;
            if (scoreOEl) scoreOEl.textContent = scoreO;
        }

        const currentRestartCount = roomData.restartCount || 0;
        if (currentRestartCount !== localRestartCount) {
            localRestartCount = currentRestartCount;
            board = roomData.board;
            currentPlayer = roomData.turn;
            isGameActive = true; 
            removeLine();
            if (roomTimerEl) {
                roomTimerEl.textContent = `Закриття кімнати через: 15с`;
            }
        }

        let votesCount = (roomData.votedX ? 1 : 0) + (roomData.votedO ? 1 : 0);
        
        if (roomData.winner && roomData.endTime && roomTimerEl) {
            const timeLeft = Math.max(0, Math.ceil((roomData.endTime - Date.now()) / 1000));
            roomTimerEl.textContent = `Закриття кімнати через: ${timeLeft}с`;

            if (timeLeft <= 0) {
                localStorage.removeItem(roomKey);
                modeModal.classList.add('hidden');
                removeLine();
                if (restartInfo) restartInfo.classList.add('hidden');
                alert("Час вийшов! Кімнату закрито.");
                return;
            }
        } else if (roomTimerEl && !roomData.winner) {
            roomTimerEl.textContent = `Закриття кімнати через: 15с`;
        }

        const currentState = JSON.stringify(roomData.board) + roomData.turn + roomData.winner + votesCount + currentRestartCount + roomData.endTime + roomData.scoreX + roomData.scoreO;
        if (currentState === lastBoardState) return;
        lastBoardState = currentState;

        board = roomData.board;
        currentPlayer = roomData.turn;

        cells.forEach((cell, index) => {
            if (cell.textContent !== board[index]) {
                cell.textContent = board[index];
                cell.style.color = board[index] === 'X' ? '#ff5722' : '#1976d2';
            }
        });

        if (restartVotesEl) {
            restartVotesEl.textContent = `Голосів за перезапуск: ${votesCount}/2`;
        }

        if (roomData.winner) {
            if (roomData.winner === 'draw') {
                updateGameStatus(translations[currentLang]["draw-text"]);
            } else {
                updateGameStatus(roomData.winner + translations[currentLang]["win-text"]);
                if (roomData.winningCondition) {
                    drawLine(roomData.winningCondition);
                }
            }
            isGameActive = false;
        } else {
            removeLine();
            const isMyTurn = (currentPlayer === myRole);
            const turnText = isMyTurn ? 
                (translations[currentLang]["turn-text"] + currentPlayer + " (Твій хід)") : 
                (translations[currentLang]["turn-text"] + currentPlayer + " (Хід друга...)");
            updateGameStatus(turnText);
        }
    }

    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            const index = cell.getAttribute('data-index');
            let roomData = JSON.parse(localStorage.getItem(roomKey));
            if (!roomData) return;

            if (!isGameActive || roomData.turn !== myRole || roomData.board[index] !== '' || roomData.winner) {
                return;
            }

            roomData.board[index] = myRole;
            roomData.turn = myRole === 'X' ? 'O' : 'X';

            playMoveSound(myRole);

            const winResult = checkOnlineWinner(roomData.board);
            if (winResult) {
                roomData.winner = winResult.winner;
                roomData.winningCondition = winResult.condition;
                if (winResult.winner === 'X') {
                    roomData.scoreX = (roomData.scoreX || 0) + 1;
                } else if (winResult.winner === 'O') {
                    roomData.scoreO = (roomData.scoreO || 0) + 1;
                }

                if (!roomData.endTime) {
                    roomData.endTime = Date.now() + 15000;
                }
            }

            localStorage.setItem(roomKey, JSON.stringify(roomData));
            updateOnlineBoard();
        });
    });

    const pollInterval = setInterval(() => {
        const currentRoom = JSON.parse(localStorage.getItem(roomKey));
        if (!currentRoom) {
            clearInterval(pollInterval);
            alert("Кімнату було закрито іншим гравцем!");
            modeModal.classList.add('hidden');
            removeLine();
            if (restartInfo) restartInfo.classList.add('hidden');
            currentRoomCode = null;
            isGameActive = false;
            return;
        }
        updateOnlineBoard();
    }, 200);

    updateOnlineBoard();
}

function handleOnlineRestart() {
    if (!currentRoomCode) return;
    const roomKey = 'skoro_room_' + currentRoomCode;
    let roomData = JSON.parse(localStorage.getItem(roomKey));

    if (roomData && myOnlineRole) {
        if (myOnlineRole === 'X') {
            roomData.votedX = true;
        } else if (myOnlineRole === 'O') {
            roomData.votedO = true;
        }

        if (roomData.votedX && roomData.votedO) {
            roomData.restartCount = (roomData.restartCount || 0) + 1;
            roomData.board = ['', '', '', '', '', '', '', '', ''];
            roomData.turn = 'X';
            roomData.winner = null;
            roomData.winningCondition = null;
            roomData.endTime = null;
            roomData.votedX = false;
            roomData.votedO = false;
        }

        localStorage.setItem(roomKey, JSON.stringify(roomData));
    }
}

function checkOnlineWinner(currentBoard) {
    const winningConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    for (let condition of winningConditions) {
        if (currentBoard[condition[0]] && currentBoard[condition[0]] === currentBoard[condition[1]] && currentBoard[condition[0]] === currentBoard[condition[2]]) {
            return { winner: currentBoard[condition[0]], condition: condition };
        }
    }

    if (!currentBoard.includes('')) {
        return { winner: 'draw', condition: null };
    }
    return null;
}


// --- ГРА ПІНГ-ПОНГ ---
function startPingPong() {
    clearPreviousGame();
    const t = translations[currentLang];

    gameContainer.innerHTML = `
        <div style="display: flex; justify-content: space-around; align-items: center; margin-bottom: 12px; background: #f8f9fa; padding: 10px; border-radius: 12px; border: 2px solid #e2e8f0; font-weight: bold;">
            <div style="background: white; padding: 6px 16px; border-radius: 8px; border: 1px solid #ddd; font-size: 1.1rem; color: #ff5722;">
                <span data-i18n="pong-score-p1">${t["pong-score-p1"]}</span> <span id="pong-score-o">0</span>
            </div>
            <div id="pong-status" style="font-size: 0.95rem; color: #333;" data-i18n="pong-status-serve1">${t["pong-status-serve1"]}</div>
            <div style="background: white; padding: 6px 16px; border-radius: 8px; border: 1px solid #ddd; font-size: 1.1rem; color: #1976d2;">
                <span data-i18n="pong-score-p2">${t["pong-score-p2"]}</span> <span id="pong-score-x">0</span>
            </div>
        </div>
        <div style="display: flex; justify-content: center;">
            <canvas id="pong-canvas" width="820" height="460" style="border-radius: 12px; box-shadow: 0 8px 20px rgba(0,0,0,0.15); display: block; max-width: 100%;"></canvas>
        </div>

        <!-- Сенсорні кнопки для 2 гравців під полем (виводяться тільки на телефонах) -->
        <div class="mobile-controls" style="display: flex; justify-content: space-between; align-items: center; max-width: 820px; margin: 12px auto 0 auto; padding: 0 10px;">
            <!-- Кнопки Гравця 1 (Зліва) -->
            <div style="display: flex; gap: 10px; align-items: center;">
                <button id="p1-up" style="width: 58px; height: 48px; font-size: 1.3rem; background: #ff5722; color: white; border: none; border-radius: 10px; cursor: pointer; user-select: none; touch-action: manipulation;">⬆️</button>
                <button id="p1-down" style="width: 58px; height: 48px; font-size: 1.3rem; background: #ff5722; color: white; border: none; border-radius: 10px; cursor: pointer; user-select: none; touch-action: manipulation;">⬇️</button>
            </div>

            <!-- Кнопки Гравця 2 (Справа) -->
            <div style="display: flex; gap: 10px; align-items: center;">
                <button id="p2-up" style="width: 58px; height: 48px; font-size: 1.3rem; background: #1976d2; color: white; border: none; border-radius: 10px; cursor: pointer; user-select: none; touch-action: manipulation;">⬆️</button>
                <button id="p2-down" style="width: 58px; height: 48px; font-size: 1.3rem; background: #1976d2; color: white; border: none; border-radius: 10px; cursor: pointer; user-select: none; touch-action: manipulation;">⬇️</button>
            </div>
        </div>

        <div style="text-align: center; margin-top: 10px; color: #666; font-size: 0.85rem;" data-i18n="pong-controls">
            ${t["pong-controls"]}
        </div>
    `;

    const canvas = document.getElementById('pong-canvas');
    const ctx = canvas.getContext('2d');
    const scoreOEl = document.getElementById('pong-score-o');
    const scoreXEl = document.getElementById('pong-score-x');
    const pongStatus = document.getElementById('pong-status');

    let score1 = 0; 
    let score2 = 0; 
    let servingPlayer = 1; 
    let roundActive = false;
    let isFirstRound = true;

    let ball = {
        x: canvas.width / 2,
        y: canvas.height / 2,
        radius: 10,
        baseRadius: 10,
        xVel: 0,
        yVel: 0,
        speed: 6
    };

    let p1 = { x: 35, y: canvas.height / 2 - 35, width: 45, height: 70, color: '#ff5722' };
    let p2 = { x: canvas.width - 80, y: canvas.height / 2 - 35, width: 45, height: 70, color: '#1976d2' };

    let keys = {};
    const handleKeyDown = (e) => { keys[e.key.toLowerCase()] = true; keys[e.code] = true; };
    const handleKeyUp = (e) => { keys[e.key.toLowerCase()] = false; keys[e.code] = false; };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    function bindTouchButton(btnId, keyName) {
        const btn = document.getElementById(btnId);
        if (!btn) return;

        const press = (e) => {
            e.preventDefault();
            keys[keyName] = true;
        };
        const release = (e) => {
            e.preventDefault();
            keys[keyName] = false;
        };

        btn.addEventListener('touchstart', press, { passive: false });
        btn.addEventListener('touchend', release, { passive: false });
        btn.addEventListener('touchcancel', release, { passive: false });
        btn.addEventListener('mousedown', press);
        btn.addEventListener('mouseup', release);
        btn.addEventListener('mouseleave', release);
    }

    bindTouchButton('p1-up', 'touch_p1_up');
    bindTouchButton('p1-down', 'touch_p1_down');
    bindTouchButton('p2-up', 'touch_p2_up');
    bindTouchButton('p2-down', 'touch_p2_down');

    function isDown(engChar, ukrChar, code) {
        return keys[engChar] || keys[ukrChar] || keys[code];
    }

    function startNewRound() {
        roundActive = false;
        ball.xVel = 0;
        ball.yVel = 0;
        ball.radius = ball.baseRadius;

        if (!isFirstRound) {
            servingPlayer = servingPlayer === 1 ? 2 : 1;
        }
        isFirstRound = false;

        const tr = translations[currentLang];

        if (servingPlayer === 1) {
            ball.x = p1.x + 60;
            ball.y = p1.y + p1.height / 2;
            pongStatus.textContent = tr["pong-status-serve1"];
            pongStatus.setAttribute('data-i18n', 'pong-status-serve1');
            
            setTimeout(() => {
                if (!document.getElementById('pong-canvas')) return;
                ball.xVel = 5;
                ball.yVel = 2;
                roundActive = true;
                pongStatus.textContent = tr["pong-status-play1"];
                pongStatus.setAttribute('data-i18n', 'pong-status-play1');
            }, 1200);
        } else {
            ball.x = p2.x - 20;
            ball.y = p2.y + p2.height / 2;
            pongStatus.textContent = tr["pong-status-serve2"];
            pongStatus.setAttribute('data-i18n', 'pong-status-serve2');
            
            setTimeout(() => {
                if (!document.getElementById('pong-canvas')) return;
                ball.xVel = -5;
                ball.yVel = 2;
                roundActive = true;
                pongStatus.textContent = tr["pong-status-play2"];
                pongStatus.setAttribute('data-i18n', 'pong-status-play2');
            }, 1200);
        }
    }

    function update() {
        if (isDown('w', 'ц', 'KeyW') || keys['touch_p1_up']) p1.y -= 7.5;
        if (isDown('s', 'і', 'KeyS') || keys['touch_p1_down']) p1.y += 7.5;
        if (keys['arrowup'] || keys['touch_p2_up']) p2.y -= 7.5;
        if (keys['arrowdown'] || keys['touch_p2_down']) p2.y += 7.5;

        if (p1.y < 0) p1.y = 0;
        if (p1.y > canvas.height - p1.height) p1.y = canvas.height - p1.height;
        if (p2.y < 0) p2.y = 0;
        if (p2.y > canvas.height - p2.height) p2.y = canvas.height - p2.height;

        if (!roundActive) {
            if (servingPlayer === 1) {
                ball.x = p1.x + 60;
                ball.y = p1.y + p1.height / 2;
            } else {
                ball.x = p2.x - 20;
                ball.y = p2.y + p2.height / 2;
            }
            return;
        }

        ball.x += ball.xVel;
        ball.y += ball.yVel;

        let distanceFromCenter = Math.abs(canvas.width / 2 - ball.x);
        let scaleFactor = 1 + (1 - distanceFromCenter / (canvas.width / 2)) * 0.45;
        ball.radius = ball.baseRadius * scaleFactor;

        if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvas.height) {
            ball.yVel = -ball.yVel;
        }

        if (
            ball.x - ball.radius < p1.x + p1.width &&
            ball.x + ball.radius > p1.x &&
            ball.y >= p1.y &&
            ball.y <= p1.y + p1.height
        ) {
            ball.xVel = -ball.xVel * 1.01;
            ball.x = p1.x + p1.width + ball.radius;
            playBounceSound();
        }

        if (
            ball.x + ball.radius > p2.x &&
            ball.x - ball.radius < p2.x + p2.width &&
            ball.y >= p2.y &&
            ball.y <= p2.y + p2.height
        ) {
            ball.xVel = -ball.xVel * 1.01;
            ball.x = p2.x - ball.radius;
            playBounceSound();
        }

        const tr = translations[currentLang];

        if (ball.x < 0) {
            score2++;
            scoreXEl.textContent = score2;
            roundActive = false;
            pongStatus.textContent = tr["pong-status-point2"];
            pongStatus.setAttribute('data-i18n', 'pong-status-point2');
            setTimeout(() => {
                if (document.getElementById('pong-canvas')) startNewRound();
            }, 2500);
        } else if (ball.x > canvas.width) {
            score1++;
            scoreOEl.textContent = score1;
            roundActive = false;
            pongStatus.textContent = tr["pong-status-point1"];
            pongStatus.setAttribute('data-i18n', 'pong-status-point1');
            setTimeout(() => {
                if (document.getElementById('pong-canvas')) startNewRound();
            }, 2500);
        }
    }

    function drawRacket(x, y, w, h, color) {
        ctx.save();
        ctx.lineWidth = 3;

        let isPlayer1 = (color === '#ff5722');

        let handleWidth = 40;
        let handleHeight = 12;
        let handleY = y + (h - handleHeight) / 2;
        let handleX = isPlayer1 ? x - handleWidth + 8 : x + w - 8;

        ctx.fillStyle = '#332211';
        ctx.fillRect(handleX, handleY, handleWidth, handleHeight);
        
        ctx.fillStyle = '#776655';
        ctx.fillRect(handleX + 4, handleY + 2, handleWidth - 8, handleHeight - 4);

        let headRadius = h / 1.3; 
        let headX = isPlayer1 ? x + w / 2 + 10 : x + w / 2 - 10;
        let headY = y + h / 2;

        ctx.beginPath();
        ctx.arc(headX, headY, headRadius, 0, Math.PI * 2);
        ctx.fillStyle = '#222';
        ctx.fill();
        ctx.strokeStyle = '#111';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(headX, headY, headRadius - 3, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(headX - 6, headY - 6, headRadius / 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.fill();

        ctx.restore();
    }

    function draw() {
        ctx.fillStyle = '#1b3b6f';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.setLineDash([12, 12]);
        ctx.beginPath();
        ctx.moveTo(canvas.width / 2, 0);
        ctx.lineTo(canvas.width / 2, canvas.height);
        ctx.stroke();
        ctx.setLineDash([]);

        drawRacket(p1.x, p1.y, p1.width, p1.height, p1.color);
        drawRacket(p2.x, p2.y, p2.width, p2.height, p2.color);

        ctx.fillStyle = '#ff9800';
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#e65100';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    function gameLoop() {
        if (!gameContainer.classList.contains('hidden') && document.getElementById('pong-canvas')) {
            update();
            draw();
            currentAnimationId = requestAnimationFrame(gameLoop);
        }
    }

    startNewRound();
    gameLoop();
}


// --- ГРА ЗМІЙКА ---
function startSnake() {
    clearPreviousGame();
    const t = translations[currentLang];
    let bestScore = parseInt(localStorage.getItem('skoro_snake_best')) || 0;

    gameContainer.innerHTML = `
        <div style="display: flex; justify-content: space-around; align-items: center; margin-bottom: 12px; background: #f8f9fa; padding: 10px; border-radius: 12px; border: 2px solid #e2e8f0; font-weight: bold; flex-wrap: wrap; gap: 6px;">
            <div style="background: white; padding: 6px 14px; border-radius: 8px; border: 1px solid #ddd; font-size: 1rem; color: #2e7d32;">
                <span data-i18n="snake-score">${t["snake-score"]}</span> <span id="snake-score">0</span>
            </div>
            <div style="background: white; padding: 6px 14px; border-radius: 8px; border: 1px solid #ddd; font-size: 1rem; color: #2e7d32;">
                <span data-i18n="snake-best">${t["snake-best"] || "Рекорд:"}</span> <span id="snake-best">${bestScore}</span>
            </div>
            <div id="snake-status" style="font-size: 0.95rem; color: #333;" data-i18n="snake-default-status">${t["snake-default-status"]}</div>
            <button id="snake-restart-btn" style="background: #ff5722; color: white; border: none; padding: 6px 16px; border-radius: 8px; cursor: pointer; font-weight: bold; font-size: 0.9rem;" data-i18n="snake-restart-btn">${t["snake-restart-btn"]}</button>
        </div>
        <div style="display: flex; justify-content: center;">
            <canvas id="snake-canvas" width="600" height="400" style="background-color: #8bc34a; border-radius: 12px; box-shadow: 0 8px 20px rgba(0,0,0,0.15); display: block; max-width: 100%;"></canvas>
        </div>
        
        <!-- Кнопки керування для телефону (виводяться тільки на телефонах) -->
        <div class="mobile-controls" style="display: flex; flex-direction: column; align-items: center; margin-top: 10px; gap: 5px;">
            <button id="snake-up" style="width: 55px; height: 42px; font-size: 1.2rem; background: #e2e8f0; border: none; border-radius: 8px; cursor: pointer;">⬆️</button>
            <div style="display: flex; gap: 50px;">
                <button id="snake-left" style="width: 55px; height: 42px; font-size: 1.2rem; background: #e2e8f0; border: none; border-radius: 8px; cursor: pointer;">⬅️</button>
                <button id="snake-right" style="width: 55px; height: 42px; font-size: 1.2rem; background: #e2e8f0; border: none; border-radius: 8px; cursor: pointer;">➡️</button>
            </div>
            <button id="snake-down" style="width: 55px; height: 42px; font-size: 1.2rem; background: #e2e8f0; border: none; border-radius: 8px; cursor: pointer;">⬇️</button>
        </div>

        <div style="text-align: center; margin-top: 10px; color: #666; font-size: 0.85rem;" data-i18n="snake-controls">
            ${t["snake-controls"]}
        </div>
    `;

    const canvas = document.getElementById('snake-canvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = document.getElementById('snake-score');
    const bestEl = document.getElementById('snake-best');
    const snakeStatus = document.getElementById('snake-status');
    const restartBtn = document.getElementById('snake-restart-btn');

    const gridSize = 20;
    let score = 0;
    let snake = [];
    let food = { x: 0, y: 0 };
    let dx = gridSize;
    let dy = 0;
    let changingDirection = false;
    let isGameOver = false;

    function initGame() {
        score = 0;
        scoreEl.textContent = score;
        snake = [
            { x: 160, y: 160 },
            { x: 140, y: 160 },
            { x: 120, y: 160 }
        ];
        dx = gridSize;
        dy = 0;
        isGameOver = false;
        snakeStatus.textContent = translations[currentLang]["snake-default-status"];
        snakeStatus.setAttribute('data-i18n', 'snake-default-status');
        spawnFood();
        if (currentGameTimeout) clearTimeout(currentGameTimeout);
        main();
    }

    restartBtn.addEventListener('click', initGame);

    document.getElementById('snake-up').addEventListener('click', () => {
        if (dy === 0 && !changingDirection) { dx = 0; dy = -gridSize; changingDirection = true; }
    });
    document.getElementById('snake-down').addEventListener('click', () => {
        if (dy === 0 && !changingDirection) { dx = 0; dy = gridSize; changingDirection = true; }
    });
    document.getElementById('snake-left').addEventListener('click', () => {
        if (dx === 0 && !changingDirection) { dx = -gridSize; dy = 0; changingDirection = true; }
    });
    document.getElementById('snake-right').addEventListener('click', () => {
        if (dx === 0 && !changingDirection) { dx = gridSize; dy = 0; changingDirection = true; }
    });

    spawnFood();
    const handleSnakeKeydown = (event) => {
    const key = event.key.toLowerCase();
    // Перезапуск на клавішу R
    if (key === 'r' || key === 'к' || event.code === 'KeyR') {
        event.preventDefault();
        initGame();
        return;
    }
    changeDirection(event);
};
    window.addEventListener('keydown', handleSnakeKeydown);

    function main() {
        if (hasGameEnded()) {
            isGameOver = true;
            snakeStatus.textContent = translations[currentLang]["snake-game-over"];
            snakeStatus.setAttribute('data-i18n', 'snake-game-over');
            return;
        }

        changingDirection = false;
        currentGameTimeout = setTimeout(() => {
            if (!document.getElementById('snake-canvas')) return;
            clearCanvas();
            drawFood();
            moveSnake();
            drawSnake();
            main();
        }, 125);
    }

    function clearCanvas() {
        const color1 = '#a2d149'; 
        const color2 = '#aad751'; 

        for (let r = 0; r < canvas.height / gridSize; r++) {
            for (let c = 0; c < canvas.width / gridSize; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? color1 : color2;
                ctx.fillRect(c * gridSize, r * gridSize, gridSize, gridSize);
            }
        }
    }

    function drawSnake() {
        snake.forEach((part, index) => {
            ctx.fillStyle = index === 0 ? '#2196f3' : '#64b5f6'; 
            ctx.strokeStyle = '#0d47a1'; 
            ctx.fillRect(part.x, part.y, gridSize, gridSize);
            ctx.strokeRect(part.x, part.y, gridSize, gridSize);
        });
    }

    function moveSnake() {
        const head = { x: snake[0].x + dx, y: snake[0].y + dy };
        snake.unshift(head);

       const hasEatenFood = snake[0].x === food.x && snake[0].y === food.y;
        if (hasEatenFood) {
            score += 1;
            scoreEl.textContent = score;
            if (score > bestScore) {
                bestScore = score;
                bestEl.textContent = bestScore;
                localStorage.setItem('skoro_snake_best', bestScore);
            }
            playEatSound(); 
            spawnFood();
        } else {
            snake.pop();
        }
    }

    function random(min, max) {
        return Math.round((Math.random() * (max - min) + min) / gridSize) * gridSize;
    }

    function spawnFood() {
        food.x = random(0, canvas.width - gridSize);
        food.y = random(0, canvas.height - gridSize);

        snake.forEach(part => {
            if (part.x === food.x && part.y === food.y) spawnFood();
        });
    }
    
    function drawFood() {
        ctx.fillStyle = '#ff5722';
        ctx.beginPath();
        
        let pulse = Math.abs(Math.sin(Date.now() / 350)) * 2.5; 
        let baseRadius = gridSize / 2 - 4; 
        let radius = baseRadius + pulse;
        
        ctx.arc(food.x + gridSize / 2, food.y + gridSize / 2, radius, 0, Math.PI * 2);
        ctx.fill();
    }

    function hasGameEnded() {
        for (let i = 4; i < snake.length; i++) {
            if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) return true;
        }

        return snake[0].x < 0 || snake[0].x >= canvas.width || snake[0].y < 0 || snake[0].y >= canvas.height;
    }

    function changeDirection(event) {
        if (isGameOver) return;
        if (changingDirection) return;

        const key = event.key.toLowerCase();
        const code = event.code;

        const goingUp = dy === -gridSize;
        const goingDown = dy === gridSize;
        const goingRight = dx === gridSize;
        const goingLeft = dx === -gridSize;

        const isLeft = key === 'arrowleft' || key === 'a' || key === 'ф' || code === 'KeyA';
        const isUp = key === 'arrowup' || key === 'w' || key === 'ц' || code === 'KeyW';
        const isRight = key === 'arrowright' || key === 'd' || key === 'в' || code === 'KeyD';
        const isDown = key === 'arrowdown' || key === 's' || key === 'і' || code === 'KeyS';

        if (isLeft && !goingRight) {
            dx = -gridSize;
            dy = 0;
            changingDirection = true;
        }
        if (isUp && !goingDown) {
            dx = 0;
            dy = -gridSize;
            changingDirection = true;
        }
        if (isRight && !goingLeft) {
            dx = gridSize;
            dy = 0;
            changingDirection = true;
        }
        if (isDown && !goingUp) {
            dx = 0;
            dy = gridSize;
            changingDirection = true;
        }
    }

    initGame();
}


// --- ГРА ТРАФІК (ПЕРЕГОНИ) ---
function startRacing() {
    clearPreviousGame();
    const t = translations[currentLang];

    gameContainer.innerHTML = `
        <div style="display: flex; justify-content: space-around; align-items: center; margin-bottom: 6px; background: #f8f9fa; padding: 6px 10px; border-radius: 10px; border: 2px solid #e2e8f0; font-weight: bold;">
            <div style="background: white; padding: 4px 12px; border-radius: 8px; border: 1px solid #ddd; font-size: 1rem; color: #1976d2;">
                <span data-i18n="racing-score">${t["racing-score"]}</span> <span id="racing-score">0</span>
            </div>
            <div id="racing-status" style="font-size: 0.9rem; color: #333;" data-i18n="racing-status">${t["racing-status"]}</div>
            <button id="racing-restart-btn" style="background: #ff5722; color: white; border: none; padding: 5px 12px; border-radius: 8px; cursor: pointer; font-weight: bold; font-size: 0.85rem;" data-i18n="snake-restart-btn">${t["snake-restart-btn"]}</button>
        </div>

        <div style="display: flex; justify-content: center;">
            <canvas id="racing-canvas" width="400" height="380" style="border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.15); display: block; max-width: 100%; background: #8ba858;"></canvas>
        </div>

        <div style="max-width: 400px; margin: 8px auto 2px auto; padding: 0 5px;">
            <input type="range" id="car-slider" min="0" max="100" value="50" style="width: 100%; height: 24px; cursor: grab; accent-color: #2196f3; touch-action: none;">
        </div>
        <div style="text-align: center; color: #666; font-size: 0.8rem;" data-i18n="racing-controls">
            ${t["racing-controls"]}
        </div>
    `;

    const canvas = document.getElementById('racing-canvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = document.getElementById('racing-score');
    const statusEl = document.getElementById('racing-status');
    const restartBtn = document.getElementById('racing-restart-btn');
    const slider = document.getElementById('car-slider');

    let lastHornTime = 0;
    const hornCooldown = 10000;
    let hornStatusTimeout = null;

    const roadMargin = 35;
    const roadWidth = canvas.width - roadMargin * 2;
    const laneCount = 5;
    const laneWidth = roadWidth / laneCount;

    const enemyColors = [
        { body: '#d32f2f', roof: '#ef5350', dark: '#9a0007' },
        { body: '#f5f5f5', roof: '#ffffff', dark: '#bdbdbd' },
        { body: '#bdbdbd', roof: '#e0e0e0', dark: '#8d8d8d' },
        { body: '#616161', roof: '#757575', dark: '#373737' },
        { body: '#212121', roof: '#424242', dark: '#000000' }
    ];

    const playerColor = { body: '#1976d2', roof: '#42a5f5', dark: '#0d47a1' };

    let score = 0;
    let isGameOver = false;
    let roadOffset = 0;
    let baseSpeed = 5.5; 
    let spawnTimer = 0;
    let scoreInterval = null;
    let enemies = [];

    const carWidth = 34;
    const carHeight = 62;
    const truckHeight = 115;

    let player = {
        x: canvas.width / 2 - carWidth / 2,
        y: canvas.height - carHeight - 60,
        targetX: canvas.width / 2 - carWidth / 2,
        width: carWidth,
        height: carHeight,
        tilt: 0,
        flashTimer: 0
    };

    function updateTargetFromSlider() {
        const minX = roadMargin + 6;
        const maxX = canvas.width - roadMargin - player.width - 6;
        const percent = parseFloat(slider.value) / 100;
        player.targetX = minX + percent * (maxX - minX);
    }

    // Повертаємо стандартну та надійну подію input, оскільки touch-action: none у стилях вже блокує зум і скрол сторінки
    slider.addEventListener('input', updateTargetFromSlider);

    // Захищений обробник пересування повзунка для мобільних та ПК
    function handleSliderMove(e) {
        e.preventDefault(); 
        
        let clientX;
        if (e.touches && e.touches.length > 0) {
            clientX = e.touches[0].clientX;
        } else if (e.clientX !== undefined) {
            clientX = e.clientX;
        } else {
            return;
        }

        const rect = slider.getBoundingClientRect();
        let offsetX = clientX - rect.left;
        let percent = offsetX / rect.width;
        percent = Math.max(0, Math.min(1, percent));
        
        slider.value = percent * 100;
        updateTargetFromSlider();
    }

    slider.addEventListener('input', updateTargetFromSlider);
    slider.addEventListener('touchstart', handleSliderMove, { passive: false });
    slider.addEventListener('touchmove', handleSliderMove, { passive: false });

    function tryUseHorn() {
        const tr = translations[currentLang];
        const now = Date.now();

        if (now - lastHornTime < hornCooldown) {
            let timeLeft = Math.ceil((hornCooldown - (now - lastHornTime)) / 1000);
            statusEl.textContent = tr["racing-horn-recharging"] + timeLeft + (currentLang === 'uk' ? 'с' : 's');
            statusEl.style.color = '#e65100';
            return;
        }

        let closestEnemy = null;
        let minDistance = Infinity;

        enemies.forEach(e => {
            if (e.y < player.y && Math.abs(e.targetX - player.x) < laneWidth / 2) {
                let dist = player.y - e.y;
                if (dist < minDistance) {
                    minDistance = dist;
                    closestEnemy = e;
                }
            }
        });

        if (hornStatusTimeout) clearTimeout(hornStatusTimeout);

        if (closestEnemy && minDistance < 250) {
            playHornSound();
            lastHornTime = now;
            player.flashTimer = 15;

            let currentLane = Math.round((closestEnemy.targetX - roadMargin) / laneWidth);
            let targetLane = currentLane;

            let possibleLanes = [];
            if (currentLane > 0) possibleLanes.push(currentLane - 1);
            if (currentLane < laneCount - 1) possibleLanes.push(currentLane + 1);
            possibleLanes.sort(() => Math.random() - 0.5);

            let shifted = false;
            for (let l of possibleLanes) {
                let testX = roadMargin + l * laneWidth + (laneWidth - carWidth) / 2;
                let isLaneFree = !enemies.some(other => other !== closestEnemy && Math.abs(other.targetX - testX) < laneWidth / 2 && Math.abs(other.y - closestEnemy.y) < closestEnemy.height * 1.5);
                
                if (isLaneFree) {
                    targetLane = l;
                    shifted = true;
                    break;
                }
            }

            if (shifted) {
                closestEnemy.targetX = roadMargin + targetLane * laneWidth + (laneWidth - carWidth) / 2;
                statusEl.textContent = tr["racing-horn-cleared"];
            } else {
                closestEnemy.speed = closestEnemy.originalSpeed + 4.5;
                closestEnemy.isBoosted = true;
                closestEnemy.boostEndTime = now + 5000;
                statusEl.textContent = tr["racing-horn-boosted"];
            }
            statusEl.style.color = '#2e7d32';

            hornStatusTimeout = setTimeout(() => {
                if (!isGameOver) {
                    statusEl.textContent = translations[currentLang]["racing-status"];
                    statusEl.style.color = '#333';
                }
            }, 2000);
        } else {
            statusEl.textContent = tr["racing-horn-none"];
            statusEl.style.color = '#666';

            hornStatusTimeout = setTimeout(() => {
                if (!isGameOver) {
                    statusEl.textContent = translations[currentLang]["racing-status"];
                    statusEl.style.color = '#333';
                }
            }, 2000);
        }
    }

    const handleRacingKey = (e) => {
        if (isGameOver) return;
        const key = e.key.toLowerCase();
        const code = e.code;
        let val = parseFloat(slider.value);

        if (key === 'arrowleft' || key === 'a' || key === 'ф') {
            slider.value = Math.max(0, val - 6);
            updateTargetFromSlider();
        } else if (key === 'arrowright' || key === 'd' || key === 'в') {
            slider.value = Math.min(100, val + 6);
            updateTargetFromSlider();
        } else if (key === 'h' || code === 'KeyH' || code === 'Space') {
            if (code === 'Space') e.preventDefault();
            tryUseHorn();
        }
    };
    window.addEventListener('keydown', handleRacingKey);

    function initGame() {
        isGameOver = false;
        score = 0;
        baseSpeed = 5.5;
        enemies = [];
        spawnTimer = 0;
        slider.value = 50;
        lastHornTime = 0;
        player.flashTimer = 0;
        if (hornStatusTimeout) clearTimeout(hornStatusTimeout);
        player.x = canvas.width / 2 - carWidth / 2;
        player.targetX = player.x;
        player.tilt = 0;

        scoreEl.textContent = score;
        statusEl.textContent = translations[currentLang]["racing-status"];
        statusEl.style.color = '#333';

        if (scoreInterval) clearInterval(scoreInterval);
        scoreInterval = setInterval(() => {
            if (!document.getElementById('racing-canvas')) {
                clearInterval(scoreInterval);
                return;
            }
            if (!isGameOver) {
                score += 1;
                scoreEl.textContent = score;
                if (baseSpeed < 8) {
                    baseSpeed += 0.01;
                }
            }
        }, 1000);

        if (currentAnimationId) cancelAnimationFrame(currentAnimationId);
        gameLoop();
    }

    restartBtn.addEventListener('click', initGame);

    function spawnEnemy() {
        let lanes = [0, 1, 2, 3, 4];
        lanes.sort(() => Math.random() - 0.5);

        let count = Math.random() < 0.6 ? 2 : (Math.random() < 0.8 ? 3 : 1);

        for (let i = 0; i < count; i++) {
            let lane = lanes[i];
            const laneCenterX = roadMargin + lane * laneWidth + laneWidth / 2;
            const x = laneCenterX - carWidth / 2;

            let isTooClose = enemies.some(e => Math.abs(e.targetX - x) < 10 && e.y < 140);
            if (isTooClose) continue;

            const color = enemyColors[Math.floor(Math.random() * enemyColors.length)];
            let isTruck = Math.random() < 0.3;
            let currentHeight = isTruck ? truckHeight : carHeight;
            let baseEnemySpeed = isTruck ? (1.5 + Math.random() * 1.0) : (2.5 + Math.random() * 1.5);

            enemies.push({
                x: x,
                targetX: x,
                y: -currentHeight - 20,
                width: carWidth,
                height: currentHeight,
                color: color,
                speed: baseEnemySpeed,
                originalSpeed: baseEnemySpeed,
                isBoosted: false,
                boostEndTime: 0,
                isTruck: isTruck
            });
        }
    }

    function drawCar(x, y, w, h, colors, tilt = 0, isTruck = false, isPlayer = false) {
        ctx.save();
        ctx.translate(x + w / 2, y + h / 2);
        ctx.rotate(tilt);

        ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
        ctx.fillRect(-w / 2 + 3, -h / 2 + 4, w, h);

        if (isTruck) {
            ctx.fillStyle = '#111';
            ctx.fillRect(-w / 2 - 2, -h / 2 + 10, 3, 12);
            ctx.fillRect(w / 2 - 1, -h / 2 + 10, 3, 12);
            ctx.fillRect(-w / 2 - 2, 0, 3, 14);
            ctx.fillRect(w / 2 - 1, 0, 3, 14);
            ctx.fillRect(-w / 2 - 2, h / 2 - 18, 3, 12);
            ctx.fillRect(w / 2 - 1, h / 2 - 18, 3, 12);

            ctx.fillStyle = '#e0e0e0';
            ctx.fillRect(-w / 2 + 2, -h / 2 + 26, w - 4, h - 30);
            ctx.strokeStyle = '#9e9e9e';
            ctx.lineWidth = 1;
            ctx.strokeRect(-w / 2 + 2, -h / 2 + 26, w - 4, h - 30);

            ctx.fillStyle = '#cfd8dc';
            for (let py = -h / 2 + 36; py < h / 2 - 10; py += 14) {
                ctx.fillRect(-w / 2 + 4, py, w - 8, 2);
            }

            ctx.fillStyle = colors.body;
            ctx.fillRect(-w / 2, -h / 2, w, 28);
            ctx.strokeStyle = colors.dark;
            ctx.lineWidth = 2;
            ctx.strokeRect(-w / 2, -h / 2, w, 28);

            ctx.fillStyle = '#263238';
            ctx.fillRect(-w / 2 + 4, -h / 2 + 8, w - 8, 10);
            ctx.fillStyle = colors.roof;
            ctx.fillRect(-w / 2 + 5, -h / 2 + 3, w - 10, 6);

            ctx.fillStyle = '#fff59d';
            ctx.fillRect(-w / 2 + 3, -h / 2, 5, 3);
            ctx.fillRect(w / 2 - 8, -h / 2, 5, 3);

            ctx.fillStyle = '#ff1744';
            ctx.fillRect(-w / 2 + 4, h / 2 - 2, 5, 2);
            ctx.fillRect(w / 2 - 9, h / 2 - 2, 5, 2);

        } else {
            ctx.fillStyle = '#111';
            ctx.fillRect(-w / 2 - 2, -h / 2 + 8, 3, 12);
            ctx.fillRect(w / 2 - 1, -h / 2 + 8, 3, 12);
            ctx.fillRect(-w / 2 - 2, h / 2 - 20, 3, 12);
            ctx.fillRect(w / 2 - 1, h / 2 - 20, 3, 12);

            ctx.fillStyle = colors.body;
            ctx.beginPath();
            ctx.roundRect(-w / 2, -h / 2, w, h, 6);
            ctx.fill();
            ctx.strokeStyle = colors.dark;
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.fillStyle = '#263238';
            ctx.fillRect(-w / 2 + 4, -h / 2 + 13, w - 8, 11);
            ctx.fillRect(-w / 2 + 5, h / 2 - 14, w - 10, 7);

            ctx.fillStyle = colors.roof;
            ctx.fillRect(-w / 2 + 5, -h / 2 + 25, w - 10, 20);

            if (isPlayer && player.flashTimer > 0) {
                ctx.fillStyle = '#ffff00';
                ctx.fillRect(-w / 2 + 2, -h / 2 - 2, 8, 4);
                ctx.fillRect(w / 2 - 10, -h / 2 - 2, 8, 4);

                ctx.fillStyle = 'rgba(255, 255, 150, 0.35)';
                ctx.beginPath();
                ctx.moveTo(-w / 2, -h / 2);
                ctx.lineTo(-w / 2 - 15, -h / 2 - 35);
                ctx.lineTo(w / 2 + 15, -h / 2 - 35);
                ctx.lineTo(w / 2, -h / 2);
                ctx.fill();
            } else {
                ctx.fillStyle = '#fff59d';
                ctx.fillRect(-w / 2 + 4, -h / 2 + 1, 6, 3);
                ctx.fillRect(w / 2 - 10, -h / 2 + 1, 6, 3);
            }

            ctx.fillStyle = '#ff1744';
            ctx.fillRect(-w / 2 + 4, h / 2 - 3, 6, 3);
            ctx.fillRect(w / 2 - 10, h / 2 - 3, 6, 3);
        }

        ctx.restore();
    }

    function drawRoad() {
        ctx.fillStyle = '#8ba858';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#cfd8dc';
        ctx.fillRect(roadMargin - 5, 0, 5, canvas.height);
        ctx.fillRect(canvas.width - roadMargin, 0, 5, canvas.height);

        ctx.fillStyle = '#9e9e9e';
        ctx.fillRect(roadMargin, 0, roadWidth, canvas.height);

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.setLineDash([22, 22]);
        ctx.lineDashOffset = -roadOffset;

        for (let i = 1; i < laneCount; i++) {
            const lineX = roadMargin + i * laneWidth;
            ctx.beginPath();
            ctx.moveTo(lineX, 0);
            ctx.lineTo(lineX, canvas.height);
            ctx.stroke();
        }
        ctx.setLineDash([]);
    }

    function update() {
        if (isGameOver) return;

        if (player.flashTimer > 0) {
            player.flashTimer--;
        }

        const tr = translations[currentLang];
        const now = Date.now();
        if (statusEl.textContent.includes(tr["racing-horn-recharging"].slice(0, 5))) {
            if (now - lastHornTime >= hornCooldown) {
                statusEl.textContent = tr["racing-status"];
                statusEl.style.color = '#333';
            } else {
                let timeLeft = Math.ceil((hornCooldown - (now - lastHornTime)) / 1000);
                statusEl.textContent = tr["racing-horn-recharging"] + timeLeft + (currentLang === 'uk' ? 'с' : 's');
            }
        }

        roadOffset = (roadOffset + baseSpeed) % 44;

        const diff = player.targetX - player.x;
        player.x += diff * 0.25;
        player.tilt = Math.max(-0.22, Math.min(0.22, diff * 0.015));

        spawnTimer++;
        if (spawnTimer >= 38) {
            spawnEnemy();
            spawnTimer = 0;
        }

        for (let i = enemies.length - 1; i >= 0; i--) {
            let e = enemies[i];

            if (e.isBoosted && now >= e.boostEndTime) {
                e.speed = e.originalSpeed;
                e.isBoosted = false;
            }

            let xDiff = e.targetX - e.x;
            e.x += xDiff * 0.08;

            let currentMoveSpeed = baseSpeed - e.speed;

            for (let j = 0; j < enemies.length; j++) {
                if (i === j) continue;
                let other = enemies[j];

                if (Math.abs(e.targetX - other.targetX) < 10 && other.y > e.y) {
                    let distance = other.y - (e.y + e.height);
                    if (distance < 25) {
                        currentMoveSpeed = Math.min(currentMoveSpeed, baseSpeed - other.speed);
                        if (distance < 12) {
                            e.y = other.y - e.height - 12;
                        }
                    }
                }
            }

            e.y += currentMoveSpeed;

            if (
                player.x + 5 < e.x + e.width - 5 &&
                player.x + player.width - 5 > e.x + 5 &&
                player.y + 5 < e.y + e.height - 5 &&
                player.y + player.height - 5 > e.y + 5
            ) {
                isGameOver = true;
                if (hornStatusTimeout) clearTimeout(hornStatusTimeout);
                clearInterval(scoreInterval);
                statusEl.textContent = tr["racing-game-over"] + score + "с!";
                statusEl.style.color = '#d32f2f';
            }

            if (e.y > canvas.height + 30) {
                enemies.splice(i, 1);
            }
        }
    }

    function draw() {
        drawRoad();
        enemies.forEach(e => drawCar(e.x, e.y, e.width, e.height, e.color, 0, e.isTruck, false));
        drawCar(player.x, player.y, player.width, player.height, playerColor, player.tilt, false, true);
    }

    function gameLoop() {
        if (!gameContainer.classList.contains('hidden') && document.getElementById('racing-canvas')) {
            update();
            draw();
            if (!isGameOver) {
                currentAnimationId = requestAnimationFrame(gameLoop);
            }
        } else {
            clearInterval(scoreInterval);
        }
    }

    initGame();
}
// --- ГРА ДИНОЗАВРИК (DINO RUN) ---
function startDino() {
    clearPreviousGame();
    const t = translations[currentLang];
    let bestScore = parseInt(localStorage.getItem('skoro_dino_best')) || 0;

    gameContainer.innerHTML = `
        <div style="display: flex; justify-content: space-around; align-items: center; margin-bottom: 10px; background: #f8f9fa; padding: 10px; border-radius: 12px; border: 2px solid #e2e8f0; font-weight: bold; flex-wrap: wrap; gap: 6px;">
            <div style="background: white; padding: 6px 14px; border-radius: 8px; border: 1px solid #ddd; font-size: 1rem; color: #333;">
                <span data-i18n="dino-score">${t["dino-score"] || "Рахунок:"}</span> <span id="dino-score">0</span>
            </div>
            <div style="background: white; padding: 6px 14px; border-radius: 8px; border: 1px solid #ddd; font-size: 1rem; color: #333;">
                <span data-i18n="dino-best">${t["dino-best"] || "Рекорд:"}</span> <span id="dino-best">${bestScore}</span>
            </div>
            <div id="dino-status" style="font-size: 0.95rem; color: #333;" data-i18n="dino-status">${t["dino-status"] || "Натисни Пробіл або стрілку Вгору для стрибка!"}</div>
            <button id="dino-restart-btn" style="background: #ff5722; color: white; border: none; padding: 6px 16px; border-radius: 8px; cursor: pointer; font-weight: bold; font-size: 0.9rem;" data-i18n="snake-restart-btn">${t["snake-restart-btn"]}</button>
        </div>

        <div style="display: flex; justify-content: center;">
            <canvas id="dino-canvas" width="600" height="200" style="border-radius: 12px; box-shadow: 0 8px 20px rgba(0,0,0,0.15); display: block; max-width: 100%; background: #f7f7f7;"></canvas>
        </div>

        <div style="text-align: center; margin-top: 10px; color: #666; font-size: 0.85rem;" data-i18n="dino-controls">
            ${t["dino-controls"] || "Керування: Пробіл, Стрілка Вгору або клік мишкою по екрану"}
        </div>
    `;

    const canvas = document.getElementById('dino-canvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = document.getElementById('dino-score');
    const bestEl = document.getElementById('dino-best');
    const statusEl = document.getElementById('dino-status');
    const restartBtn = document.getElementById('dino-restart-btn');

    let score = 0;
    let isGameOver = false;
    let gameSpeed = 5.5;
    let obstacles = [];
    let clouds = [];
    let spawnTimer = 0;
    let nightTransition = 0;
    let lastTargetNight = 0;

    let dino = {
        x: 50,
        y: 122,
        width: 44,
        height: 52,
        vy: 0,
        gravity: 0.8,
        jumpPower: -12.5,
        isGrounded: true
    };

    function playJumpSound() {
        const soundElement = document.getElementById('sound-jump');
        if (soundElement) {
            soundElement.volume = typeof gameVolume !== 'undefined' ? gameVolume / 100 : 1;
            soundElement.currentTime = 0;
            soundElement.play().catch(error => {
                console.log("Автозапуск звуку заблоковано браузером:", error);
            });
        }
    }

    function playNightSound() {
        const soundElement = document.getElementById('sound-night');
        if (soundElement) {
            soundElement.volume = typeof gameVolume !== 'undefined' ? gameVolume / 100 : 1;
            soundElement.currentTime = 0;
            soundElement.play().catch(error => {
                console.log("Автозапуск звуку заблоковано браузером:", error);
            });
        }
    }

    function jump() {
        if (isGameOver) {
            initGame();
            return;
        }
        if (dino.isGrounded) {
            dino.vy = dino.jumpPower;
            dino.isGrounded = false;
            playJumpSound();
        }
    }

    const handleKey = (e) => {
    const key = e.key.toLowerCase();
    if (key === 'r' || key === 'к' || e.code === 'KeyR') {
        e.preventDefault();
        initGame();
        return;
    }
    if (e.code === 'Space' || e.code === 'ArrowUp' || key === 'w' || key === 'ц') {
        e.preventDefault();
        jump();
    }
};
    window.addEventListener('keydown', handleKey);
    canvas.addEventListener('click', jump);

    function initGame() {
        score = 0;
        isGameOver = false;
        gameSpeed = 5.5;
        obstacles = [];
        spawnTimer = 0;
        nightTransition = 0;
        lastTargetNight = 0;
        dino.y = 122;
        dino.vy = 0;
        dino.isGrounded = true;

        clouds = [
            { x: 150, y: 40, speed: 1.2, width: 46 },
            { x: 400, y: 70, speed: 1.0, width: 60 },
            { x: 580, y: 30, speed: 0.8, width: 38 }
        ];

        scoreEl.textContent = score;
        statusEl.textContent = t["dino-status"] || "Плигай!";
        statusEl.style.color = '#333';

        if (currentAnimationId) cancelAnimationFrame(currentAnimationId);
        gameLoop();
    }

    restartBtn.addEventListener('click', initGame);

    function spawnObstacle() {
        let type = Math.random() < 0.5 ? 'single' : 'double';
        let width = type === 'single' ? 18 : 30;
        let height = 35 + Math.random() * 20;

        obstacles.push({
            x: canvas.width,
            y: 174 - height,
            width: width,
            height: height,
            type: type,
            passed: false
        });
    }

    function interpolateColor(color1, color2, factor) {
        let c1 = parseInt(color1.slice(1), 16);
        let c2 = parseInt(color2.slice(1), 16);

        let r1 = (c1 >> 16) & 255, g1 = (c1 >> 8) & 255, b1 = c1 & 255;
        let r2 = (c2 >> 16) & 255, g2 = (c2 >> 8) & 255, b2 = c2 & 255;

        let r = Math.round(r1 + factor * (r2 - r1));
        let g = Math.round(g1 + factor * (g2 - g1));
        let b = Math.round(b1 + factor * (b2 - b1));

        return `rgb(${r}, ${g}, ${b})`;
    }

    function update() {
        if (isGameOver) return;

        dino.vy += dino.gravity;
        dino.y += dino.vy;

        if (dino.y >= 122) {
            dino.y = 122;
            dino.vy = 0;
            dino.isGrounded = true;
        }

        let targetNight = (Math.floor(score / 25) % 2 === 1) ? 1 : 0;
        
        if (targetNight !== lastTargetNight) {
            lastTargetNight = targetNight;
            playNightSound();
        }

        if (nightTransition < targetNight) {
            nightTransition += 0.02;
            if (nightTransition > targetNight) nightTransition = targetNight;
        } else if (nightTransition > targetNight) {
            nightTransition -= 0.02;
            if (nightTransition < targetNight) nightTransition = targetNight;
        }

        clouds.forEach(cloud => {
            cloud.x -= cloud.speed;
            if (cloud.x + cloud.width < 0) {
                cloud.x = canvas.width + 20;
                cloud.y = 20 + Math.random() * 60;
                cloud.speed = 0.8 + Math.random() * 0.5;
            }
        });

        spawnTimer++;
        if (spawnTimer > Math.floor(100 / (gameSpeed / 5))) {
            spawnObstacle();
            spawnTimer = 0;
        }

        for (let i = obstacles.length - 1; i >= 0; i--) {
            let obs = obstacles[i];
            obs.x -= gameSpeed;

            if (!obs.passed && obs.x + obs.width < dino.x) {
                score += 1;
                scoreEl.textContent = score;
                if (score > bestScore) {
                    bestScore = score;
                    bestEl.textContent = bestScore;
                    localStorage.setItem('skoro_dino_best', bestScore);
                }
                obs.passed = true;
                if (gameSpeed < 9.5) gameSpeed += 0.05;
            }

            if (
                dino.x + 8 < obs.x + obs.width - 4 &&
                dino.x + dino.width - 8 > obs.x + 4 &&
                dino.y + 6 < obs.y + obs.height &&
                dino.y + dino.height > obs.y + 6
            ) {
                isGameOver = true;
                statusEl.textContent = (t["dino-game-over"] || "Гра закінчена! Твій рахунок: ") + score;
                statusEl.style.color = '#d32f2f';
            }

            if (obs.x + obs.width < 0) {
                obstacles.splice(i, 1);
            }
        }
    }

    function draw() {
        let bgColor = interpolateColor('#f7f7f7', '#202124', nightTransition);
        let mainColor = interpolateColor('#535353', '#ffffff', nightTransition);
        let cloudColor = interpolateColor('#e0e0e0', '#5f6368', nightTransition);

        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = cloudColor;
        clouds.forEach(cloud => {
            let cx = cloud.x;
            let cy = cloud.y;
            ctx.fillRect(cx, cy + 6, cloud.width, 8);
            ctx.fillRect(cx + 8, cy, cloud.width - 16, 8);
            ctx.fillRect(cx + 6, cy + 3, cloud.width - 12, 8);
        });

        ctx.strokeStyle = mainColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 174);
        ctx.lineTo(canvas.width, 174);
        ctx.stroke();

        ctx.fillStyle = mainColor;
        
        ctx.fillRect(dino.x, dino.y + 16, 10, 10);
        ctx.fillRect(dino.x + 4, dino.y + 22, 8, 6);

        ctx.fillRect(dino.x + 10, dino.y + 14, 20, 20);

        ctx.fillRect(dino.x + 24, dino.y, 16, 16);
        ctx.fillRect(dino.x + 36, dino.y + 4, 6, 8);

        ctx.fillStyle = bgColor;
        ctx.fillRect(dino.x + 32, dino.y + 3, 3, 3);

        ctx.fillStyle = mainColor;
        ctx.fillRect(dino.x + 26, dino.y + 18, 10, 4);

        if (dino.isGrounded) {
            let frame = Math.floor(Date.now() / 120) % 2;
            if (frame === 0) {
                ctx.fillRect(dino.x + 12, dino.y + 34, 5, 10);
                ctx.fillRect(dino.x + 21, dino.y + 34, 5, 7);
            } else {
                ctx.fillRect(dino.x + 12, dino.y + 34, 5, 7);
                ctx.fillRect(dino.x + 21, dino.y + 34, 5, 10);
            }
        } else {
            ctx.fillRect(dino.x + 12, dino.y + 32, 5, 8);
            ctx.fillRect(dino.x + 21, dino.y + 32, 5, 8);
        }

        ctx.fillStyle = mainColor;
        obstacles.forEach(obs => {
            if (obs.type === 'single') {
                ctx.fillRect(obs.x + 4, obs.y, 10, obs.height);
                ctx.fillRect(obs.x, obs.y + 12, 5, 4);
                ctx.fillRect(obs.x, obs.y + 8, 4, 6);
                ctx.fillRect(obs.x + 13, obs.y + 18, 5, 4);
                ctx.fillRect(obs.x + 14, obs.y + 14, 4, 6);
            } else {
                ctx.fillRect(obs.x + 2, obs.y + 5, 8, obs.height - 5);
                ctx.fillRect(obs.x + 18, obs.y, 8, obs.height);
                ctx.fillRect(obs.x + 10, obs.y + 15, 8, 5);
                ctx.fillRect(obs.x - 2, obs.y + 15, 5, 4);
                ctx.fillRect(obs.x + 26, obs.y + 10, 5, 4);
            }
        });
    }

    function gameLoop() {
        if (!gameContainer.classList.contains('hidden') && document.getElementById('dino-canvas')) {
            update();
            draw();
            if (!isGameOver) {
                currentAnimationId = requestAnimationFrame(gameLoop);
            }
        }
    }

    initGame();
}





// --- ГРА САПЕР ---
function startMinesweeper() {
    clearPreviousGame();
    const t = translations[currentLang];

    gameContainer.innerHTML = `
        <div style="display: flex; justify-content: space-around; align-items: center; margin-bottom: 10px; background: #f8f9fa; padding: 10px; border-radius: 12px; border: 2px solid #e2e8f0; font-weight: bold;">
            <div style="background: white; padding: 6px 14px; border-radius: 8px; border: 1px solid #ddd; font-size: 0.95rem; color: #d32f2f;">
                <span data-i18n="sweeper-flags">${t["sweeper-flags"] || "Прапорці:"}</span> <span id="sweeper-flags-count">50</span> / 50
            </div>
            <div id="sweeper-status" style="font-size: 0.95rem; color: #333;" data-i18n="sweeper-status">${t["sweeper-status"] || "Гра триває"}</div>
            <button id="sweeper-restart-btn" style="background: #ff5722; color: white; border: none; padding: 6px 16px; border-radius: 8px; cursor: pointer; font-weight: bold; font-size: 0.9rem;" data-i18n="sweeper-restart">${t["sweeper-restart"] || "Заново"}</button>
        </div>

        <div style="display: flex; justify-content: center; overflow-x: auto; max-width: 100%;">
            <div id="sweeper-board" style="display: grid; grid-template-columns: repeat(15, 22px); grid-template-rows: repeat(15, 22px); gap: 2px; background: #90a4ae; padding: 6px; border-radius: 8px; touch-action: manipulation;"></div>
        </div>

        <div style="text-align: center; color: #666; font-size: 0.85rem; margin-top: 10px;" data-i18n="sweeper-controls">
            ${t["sweeper-controls"] || "Клік — відкрити клітинку, правий клік / довгий тап — поставити прапорець."}
        </div>
    `;

    const boardEl = document.getElementById('sweeper-board');
    const statusEl = document.getElementById('sweeper-status');
    const flagsCountEl = document.getElementById('sweeper-flags-count');
    const restartBtn = document.getElementById('sweeper-restart-btn');

    const rows = 15;
    const cols = 15;
    const totalMines = 50;

    let board = [];
    let gameOver = false;
    let flagsCount = 0;
    let revealedCount = 0;
    let firstClick = true;

    function initBoard() {
        board = [];
        gameOver = false;
        flagsCount = 0;
        revealedCount = 0;
        firstClick = true;
        statusEl.textContent = t["sweeper-status"] || "Гра триває";
        statusEl.style.color = '#333';
        flagsCountEl.textContent = totalMines;
        boardEl.innerHTML = '';

        for (let r = 0; r < rows; r++) {
            let row = [];
            for (let c = 0; c < cols; c++) {
                let cell = {
                    r: r,
                    c: c,
                    isMine: false,
                    revealed: false,
                    flagged: false,
                    neighborMines: 0,
                    element: null
                };

                const cellDiv = document.createElement('div');
                cellDiv.style.width = '22px';
                cellDiv.style.height = '22px';
                // Висококонтрастний вигляд закритих клітинок (опуклі, сірі)
                cellDiv.style.backgroundColor = '#b0bec5';
                cellDiv.style.borderRadius = '3px';
                cellDiv.style.display = 'flex';
                cellDiv.style.alignItems = 'center';
                cellDiv.style.justifyContent = 'center';
                cellDiv.style.fontSize = '12px';
                cellDiv.style.fontWeight = 'bold';
                cellDiv.style.cursor = 'pointer';
                cellDiv.style.userSelect = 'none';
                cellDiv.style.boxShadow = 'inset 0 2px 0 rgba(255,255,255,0.8), inset 0 -2px 0 rgba(0,0,0,0.3)';

                cellDiv.addEventListener('click', () => handleCellClick(cell));
                cellDiv.addEventListener('contextmenu', (e) => {
                    e.preventDefault();
                    handleCellRightClick(cell);
                });

                let pressTimer = null;
                cellDiv.addEventListener('touchstart', (e) => {
                    pressTimer = setTimeout(() => {
                        e.preventDefault();
                        handleCellRightClick(cell);
                    }, 400);
                });
                cellDiv.addEventListener('touchend', () => {
                    clearTimeout(pressTimer);
                });

                boardEl.appendChild(cellDiv);
                cell.element = cellDiv;
                row.push(cell);
            }
            board.push(row);
        }
    }

    const handleMinesweeperKey = (e) => {
    const key = e.key.toLowerCase();
    if ((key === 'r' || key === 'к' || e.code === 'KeyR') && !gameContainer.classList.contains('hidden')) {
        e.preventDefault();
        initBoard();
    }
};
window.addEventListener('keydown', handleMinesweeperKey);

    function placeMines(avoidR, avoidC) {
        let placed = 0;
        while (placed < totalMines) {
            let rr = Math.floor(Math.random() * rows);
            let cc = Math.floor(Math.random() * cols);

            if (Math.abs(rr - avoidR) <= 1 && Math.abs(cc - avoidC) <= 1) continue;

            if (!board[rr][cc].isMine) {
                board[rr][cc].isMine = true;
                placed++;
            }
        }

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (board[r][c].isMine) continue;
                let mines = 0;
                for (let dr = -1; dr <= 1; dr++) {
                    for (let dc = -1; dc <= 1; dc++) {
                        let nr = r + dr;
                        let nc = c + dc;
                        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && board[nr][nc].isMine) {
                            mines++;
                        }
                    }
                }
                board[r][c].neighborMines = mines;
            }
        }
    }

    function handleCellClick(cell) {
        if (gameOver || cell.revealed || cell.flagged) return;

        if (firstClick) {
            placeMines(cell.r, cell.c);
            firstClick = false;
        }

        if (cell.isMine) {
            cell.revealed = true;
            cell.element.style.backgroundColor = '#f44336';
            cell.element.style.boxShadow = 'none';
            cell.element.textContent = '💣';
            endGame(false);
            return;
        }

        revealCell(cell);
        checkWin();
    }

    // Повноцінна рекурсивна функція для каскадного розчищення порожніх ділянок до цифр
    function revealCell(cell) {
        if (cell.revealed || cell.flagged) return;
        cell.revealed = true;
        revealedCount++;

        // Висококонтрастний стиль відкритих клітинок
        cell.element.style.backgroundColor = '#eceff1';
        cell.element.style.boxShadow = 'inset 0 1px 2px rgba(0,0,0,0.15)';

        if (cell.neighborMines > 0) {
            cell.element.textContent = cell.neighborMines;
            // Яскраві кольори для цифр (як у класичному Сапері)
            const colors = ['', '#206fe7', '#33a73a', '#d62323', '#4f2780', '#e65100', '#006064', '#212121', '#616161'];
            cell.element.style.color = colors[cell.neighborMines] || '#333';
        } else {
            cell.element.textContent = '';
            // Рекурсивно відкриваємо сусідів, якщо навколо 0 мін
            for (let dr = -1; dr <= 1; dr++) {
                for (let dc = -1; dc <= 1; dc++) {
                    let nr = cell.r + dr;
                    let nc = cell.c + dc;
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                        let neighbor = board[nr][nc];
                        if (!neighbor.revealed && !neighbor.flagged) {
                            revealCell(neighbor);
                        }
                    }
                }
            }
        }
    }

    function handleCellRightClick(cell) {
        if (gameOver || cell.revealed) return;

        cell.flagged = !cell.flagged;
        if (cell.flagged) {
            flagsCount++;
            cell.element.textContent = '🚩';
        } else {
            flagsCount--;
            cell.element.textContent = '';
        }

        flagsCountEl.textContent = totalMines - flagsCount;
    }

    function endGame(isWin) {
        gameOver = true;
        if (isWin) {
            statusEl.textContent = t["sweeper-win"] || "Перемога! 🏆";
            statusEl.style.color = '#2e7d32';
        } else {
            statusEl.textContent = t["sweeper-game-over"] || "Вибух! Гра закінчена 💥";
            statusEl.style.color = '#d32f2f';
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    if (board[r][c].isMine) {
                        board[r][c].element.style.backgroundColor = '#ffcdd2';
                        board[r][c].element.style.boxShadow = 'none';
                        board[r][c].element.textContent = '💣';
                    }
                }
            }
        }
    }

    function checkWin() {
        if (revealedCount === (rows * cols - totalMines)) {
            endGame(true);
        }
    }

    restartBtn.addEventListener('click', initBoard);
    initBoard();
}





// --- ГРА ПОТУЖНОЛІТ (FLAPPY BIRD) ---
function startFlappy() {
    clearPreviousGame();
    const t = translations[currentLang];
    let bestScore = parseInt(localStorage.getItem('skoro_flappy_best')) || 0;

    gameContainer.innerHTML = `
        <div style="display: flex; justify-content: space-around; align-items: center; margin-bottom: 8px; background: #f8f9fa; padding: 8px 10px; border-radius: 12px; border: 2px solid #e2e8f0; font-weight: bold; flex-wrap: wrap; gap: 6px;">
            <div style="background: white; padding: 4px 12px; border-radius: 8px; border: 1px solid #ddd; font-size: 1rem; color: #1976d2;">
                <span data-i18n="flappy-score">${t["flappy-score"] || "Рахунок:"}</span> <span id="flappy-score">0</span>
            </div>
            <div style="background: white; padding: 4px 12px; border-radius: 8px; border: 1px solid #ddd; font-size: 1rem; color: #f7dd48;">
                <span data-i18n="flappy-best">${t["flappy-best"] || "Рекорд:"}</span> <span id="flappy-best">${bestScore}</span>
            </div>
            <div id="flappy-status" style="font-size: 0.9rem; color: #333;" data-i18n="flappy-status">${t["flappy-status"] || "Тисни Пробіл або клікай для зльоту!"}</div>
            <button id="flappy-restart-btn" style="background: #ff5722; color: white; border: none; padding: 5px 14px; border-radius: 8px; cursor: pointer; font-weight: bold; font-size: 0.85rem;" data-i18n="snake-restart-btn">${t["snake-restart-btn"] || "Заново"}</button>
        </div>

        <div style="display: flex; justify-content: center;">
            <canvas id="flappy-canvas" width="400" height="420" style="border-radius: 12px; box-shadow: 0 8px 20px rgba(0,0,0,0.15); display: block; max-width: 100%; background: #70c5ce; cursor: pointer; touch-action: manipulation;"></canvas>
        </div>

        <div style="text-align: center; margin-top: 8px; color: #666; font-size: 0.8rem;" data-i18n="flappy-controls">
            ${t["flappy-controls"] || "Керування: Клік мишкою, тап по екрану або Пробіл"}
        </div>
    `;

    const canvas = document.getElementById('flappy-canvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = document.getElementById('flappy-score');
    const bestEl = document.getElementById('flappy-best');
    const statusEl = document.getElementById('flappy-status');
    const restartBtn = document.getElementById('flappy-restart-btn');

    let score = 0;
    let isGameOver = false;
    let pipes = [];
    let clouds = [
        { x: 60, y: 100 },
        { x: 230, y: 60 },
        { x: 360, y: 130 }
    ];
    let spawnTimer = 0;

    let bird = {
        x: 80,
        y: 170,
        width: 60,
        height: 38,
        gravity: 0.42,
        lift: -7.5,
        velocity: 0
    };

    function flap() {
        if (isGameOver) {
            initGame();
            return;
        }
        bird.velocity = bird.lift;
        playJumpSound();
    }

    const handleKey = (e) => {
    const key = e.key.toLowerCase();
    if (key === 'r' || key === 'к' || e.code === 'KeyR') {
        e.preventDefault();
        initGame();
        return;
    }
    if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        flap();
    }
};
    window.addEventListener('keydown', handleKey);
    canvas.addEventListener('click', flap);
    canvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        flap();
    }, { passive: false });

    function initGame() {
        score = 0;
        isGameOver = false;
        pipes = [];
        spawnTimer = 0;
        bird.y = 170;
        bird.velocity = 0;

        scoreEl.textContent = score;
        statusEl.textContent = t["flappy-status"] || "Злітаємо!";
        statusEl.style.color = '#333';

        if (currentAnimationId) cancelAnimationFrame(currentAnimationId);
        gameLoop();
    }

    restartBtn.addEventListener('click', initGame);

    function spawnPipe() {
        const gapHeight = 135;
        const minHeight = 40;
        const maxHeight = canvas.height - gapHeight - 80;
        const topHeight = Math.floor(Math.random() * (maxHeight - minHeight + 1)) + minHeight;

        pipes.push({
            x: canvas.width,
            top: topHeight,
            bottom: canvas.height - topHeight - gapHeight,
            width: 55,
            passed: false
        });
    }

    function update() {
        if (isGameOver) return;

        bird.velocity += bird.gravity;
        bird.y += bird.velocity;

        if (bird.y + bird.height >= canvas.height - 30) {
            bird.y = canvas.height - 30 - bird.height;
            triggerGameOver();
        }
        if (bird.y <= 0) {
            bird.y = 0;
            bird.velocity = 0;
        }

        clouds.forEach(c => {
            c.x -= 1;
            if (c.x < -60) {
                c.x = canvas.width + 50;
                c.y = 30 + Math.random() * 100;
            }
        });

        spawnTimer++;
        if (spawnTimer > 100) {
            spawnPipe();
            spawnTimer = 0;
        }

        for (let i = pipes.length - 1; i >= 0; i--) {
            let p = pipes[i];
            p.x -= 3;

            if (!p.passed && p.x + p.width < bird.x) {
                score++;
                scoreEl.textContent = score;
                if (score > bestScore) {
                    bestScore = score;
                    bestEl.textContent = bestScore;
                    localStorage.setItem('skoro_flappy_best', bestScore);
                }
                p.passed = true;
            }

            if (
                bird.x + 6 < p.x + p.width &&
                bird.x + bird.width - 6 > p.x &&
                (bird.y + 4 < p.top || bird.y + bird.height - 4 > canvas.height - p.bottom)
            ) {
                triggerGameOver();
            }

            if (p.x + p.width < 0) {
                pipes.splice(i, 1);
            }
        }
    }

    function triggerGameOver() {
        isGameOver = true;
        statusEl.textContent = (t["flappy-game-over"] || "Аварія! Твій рахунок: ") + score;
        statusEl.style.color = '#d32f2f';
    }

    function draw() {
        // Небо
        ctx.fillStyle = '#70c5ce';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Хмари
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        clouds.forEach(c => {
            ctx.beginPath();
            ctx.arc(c.x, c.y + 6, 18, 0, Math.PI * 2);
            ctx.arc(c.x + 16, c.y, 22, 0, Math.PI * 2);
            ctx.arc(c.x + 35, c.y + 6, 16, 0, Math.PI * 2);
            ctx.fill();
        });

        // Труби
        pipes.forEach(p => {
            ctx.fillStyle = '#73bf2e';
            ctx.strokeStyle = '#558022';
            ctx.lineWidth = 3;

            ctx.fillRect(p.x, 0, p.width, p.top);
            ctx.strokeRect(p.x, 0, p.width, p.top);

            ctx.fillRect(p.x, canvas.height - p.bottom, p.width, p.bottom);
            ctx.strokeRect(p.x, canvas.height - p.bottom, p.width, p.bottom);
        });

        // Земля
        ctx.fillStyle = '#ded895';
        ctx.fillRect(0, canvas.height - 30, canvas.width, 30);
        ctx.fillStyle = '#558022';
        ctx.fillRect(0, canvas.height - 30, canvas.width, 8);

        // --- МАЛЮЄМО ПОТУЖНОЛІТ ---
        ctx.save();
        ctx.translate(bird.x + bird.width / 2, bird.y + bird.height / 2);
        
        let rotation = Math.min(Math.PI / 4, Math.max(-Math.PI / 4, bird.velocity * 0.04));
        ctx.rotate(rotation);

        // 1. Зелена кофта пілота (на задньому плані)
        ctx.fillStyle = '#2e7d32';
        ctx.fillRect(-14, -bird.height / 2 - 2, 14, 16);

        // 2. Голова пілота (на задньому плані)
        ctx.fillStyle = '#d7ccc8';
        ctx.beginPath();
        ctx.arc(-7, -bird.height / 2 - 6, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#4e342e';
        ctx.beginPath();
        ctx.arc(-7, -bird.height / 2 - 8, 7, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(-11, -bird.height / 2 - 6, 5, 6);

        // 3. Корпус-бочка (синій верх, жовтий низ)
        ctx.fillStyle = '#1976d2';
        ctx.fillRect(-bird.width / 2, -bird.height / 2 + 4, bird.width - 10, 16);
        ctx.fillStyle = '#fbc02d';
        ctx.fillRect(-bird.width / 2, -bird.height / 2 + 20, bird.width - 10, 12);

        // 4. Коричневі крила та стійки
        ctx.fillStyle = '#5d4037';
        ctx.fillRect(bird.width / 2 - 32, -bird.height / 2 - 2, 18, 4);
        ctx.fillRect(bird.width / 2 - 22, -bird.height / 2 + 2, 4, 18);

        // 5. Пропелер (спереду посередині корпусу бочки, стаціонарний)
        ctx.fillStyle = '#212121';
        ctx.fillRect(bird.width / 2 - 10, -bird.height / 2 + 2, 4, 32);
        ctx.fillStyle = '#5d4037';
        ctx.fillRect(bird.width / 2 - 6, -bird.height / 2 + 15, 4, 6);

        ctx.restore();
    }

    function gameLoop() {
        if (!gameContainer.classList.contains('hidden') && document.getElementById('flappy-canvas')) {
            update();
            draw();
            if (!isGameOver) {
                currentAnimationId = requestAnimationFrame(gameLoop);
            }
        }
    }

    initGame();
}





// --- ГРА МІНІ-БІЛЬЯРД ---
function startBilliards() {
    clearPreviousGame();
    const t = translations[currentLang];

    gameContainer.innerHTML = `
        <div style="display: flex; justify-content: space-around; align-items: center; margin-bottom: 8px; background: #f8f9fa; padding: 8px 10px; border-radius: 12px; border: 2px solid #e2e8f0; font-weight: bold; flex-wrap: wrap; gap: 6px;">
            <div style="background: white; padding: 4px 10px; border-radius: 8px; border: 1px solid #ddd; font-size: 0.9rem; color: #2e7d32;">
                <span data-i18n="billiards-potted">${t["billiards-potted"] || "Забито: "}</span><span id="billiards-score">0</span> / 6
            </div>
            <div style="background: white; padding: 4px 10px; border-radius: 8px; border: 1px solid #ddd; font-size: 0.9rem; color: #d32f2f;">
                <span data-i18n="billiards-strokes">${t["billiards-strokes"] || "Рахунок: "}</span><span id="billiards-strokes">0</span>
            </div>
            <button id="billiards-restart-btn" style="background: #ff5722; color: white; border: none; padding: 5px 14px; border-radius: 8px; cursor: pointer; font-weight: bold; font-size: 0.85rem;" data-i18n="billiards-restart">${t["billiards-restart"] || "Заново"}</button>
        </div>
        
        <div id="billiards-status" style="text-align: center; margin-bottom: 6px; font-size: 0.9rem; font-weight: bold; color: #333;" data-i18n="billiards-status">${t["billiards-status"] || "Цілись і тягни кий для удару!"}</div>

        <div style="display: flex; justify-content: center;">
            <canvas id="billiards-canvas" width="440" height="300" style="border-radius: 12px; box-shadow: 0 8px 20px rgba(0,0,0,0.15); display: block; max-width: 100%; background: #1b5e20; cursor: pointer; touch-action: none; border: 6px solid #3e2723;"></canvas>
        </div>

        <div style="text-align: center; margin-top: 8px; color: #666; font-size: 0.8rem;" data-i18n="billiards-controls">
            ${t["billiards-controls"] || "Керування: Затисни на білій кулі, відтягни назад і відпусти для удару."}
        </div>
    `;

    const canvas = document.getElementById('billiards-canvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = document.getElementById('billiards-score');
    const strokesEl = document.getElementById('billiards-strokes');
    const statusEl = document.getElementById('billiards-status');
    const restartBtn = document.getElementById('billiards-restart-btn');

    const table = {
        x: 20,
        y: 20,
        w: 400,
        h: 260
    };

    const pockets = [
        { x: table.x, y: table.y, r: 16 },
        { x: table.x + table.w / 2, y: table.y - 4, r: 15 },
        { x: table.x + table.w, y: table.y, r: 16 },
        { x: table.x, y: table.y + table.h, r: 16 },
        { x: table.x + table.w / 2, y: table.y + table.h + 4, r: 15 },
        { x: table.x + table.w, y: table.y + table.h, r: 16 }
    ];

    let balls = [];
    let pottedCount = 0;
    let strokesCount = 0;
    let isMoving = false;

    let isAiming = false;
    let aimEnd = { x: 0, y: 0 };

    function initGame() {
        pottedCount = 0;
        strokesCount = 0;
        scoreEl.textContent = pottedCount;
        strokesEl.textContent = strokesCount;
        statusEl.textContent = translations[currentLang]["billiards-status"] || "Цілись і тягни кий для удару!";
        statusEl.style.color = '#333';

        balls = [
            { x: 120, y: 150, vx: 0, vy: 0, r: 10, color: '#ffffff', isCue: true, active: true },
            { x: 280, y: 150, vx: 0, vy: 0, r: 10, color: '#fbc02d', active: true },
            { x: 297, y: 140, vx: 0, vy: 0, r: 10, color: '#d32f2f', active: true },
            { x: 297, y: 160, vx: 0, vy: 0, r: 10, color: '#1976d2', active: true },
            { x: 314, y: 130, vx: 0, vy: 0, r: 10, color: '#7b1fa2', active: true },
            { x: 314, y: 150, vx: 0, vy: 0, r: 10, color: '#ff9800', active: true },
            { x: 314, y: 170, vx: 0, vy: 0, r: 10, color: '#00bcd4', active: true }
        ];

        isMoving = false;
        isAiming = false;
        if (currentAnimationId) cancelAnimationFrame(currentAnimationId);
        gameLoop();
    }

    restartBtn.addEventListener('click', initGame);

    function getPos(e) {
        const rect = canvas.getBoundingClientRect();
        let clientX = e.clientX;
        let clientY = e.clientY;
        if (e.touches && e.touches.length > 0) {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        } else if (e.changedTouches && e.changedTouches.length > 0) {
            clientX = e.changedTouches[0].clientX;
            clientY = e.changedTouches[0].clientY;
        }
        
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;

        return {
            x: (clientX - rect.left) * scaleX,
            y: (clientY - rect.top) * scaleY
        };
    }

    canvas.addEventListener('mousedown', (e) => startDrag(getPos(e)));
    canvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        startDrag(getPos(e));
    }, { passive: false });

    window.addEventListener('mousemove', (e) => {
        if (isAiming) dragMove(getPos(e));
    });
    canvas.addEventListener('touchmove', (e) => {
        if (isAiming) {
            e.preventDefault();
            dragMove(getPos(e));
        }
    }, { passive: false });

    window.addEventListener('mouseup', () => endDrag());
    canvas.addEventListener('touchend', () => endDrag());

    function startDrag(pos) {
        if (pottedCount === 6) return; // Не даємо рухати кий після перемоги
        const cueBall = balls[0];
        if (!cueBall.active) return;

        const dist = Math.hypot(pos.x - cueBall.x, pos.y - cueBall.y);
        if (dist <= 50) {
            isAiming = true;
            aimEnd = pos;
        }
    }

    function dragMove(pos) {
        if (!isAiming) return;
        aimEnd = pos;
    }

    function endDrag() {
        if (!isAiming) return;
        isAiming = false;

        const cueBall = balls[0];
        const dx = cueBall.x - aimEnd.x;
        const dy = cueBall.y - aimEnd.y;
        const power = Math.min(Math.hypot(dx, dy), 140);

        if (power > 3) {
            const angle = Math.atan2(dy, dx);
            cueBall.vx = Math.cos(angle) * (power * 0.18);
            cueBall.vy = Math.sin(angle) * (power * 0.18);
            isMoving = true;

            // ВІДТВОРЮЄМО ЗВУК УДАРУ КИЄМ
            playBilliardsSound();

            strokesCount++;
            strokesEx();
        }
    }

    function strokesEx() {
        strokesEl.textContent = strokesCount;
    }

    function update() {
        let movingAny = false;

        balls.forEach(b => {
            if (!b.active) return;

            b.x += b.vx;
            b.y += b.vy;

            b.vx *= 0.98;
            b.vy *= 0.98;

            if (Math.abs(b.vx) < 0.05) b.vx = 0;
            if (Math.abs(b.vy) < 0.05) b.vy = 0;

            if (b.vx !== 0 || b.vy !== 0) movingAny = true;

            // Борти
            if (b.x - b.r < table.x) {
                b.x = table.x + b.r;
                b.vx *= -1;
            }
            if (b.x + b.r > table.x + table.w) {
                b.x = table.x + table.w - b.r;
                b.vx *= -1;
            }
            if (b.y - b.r < table.y) {
                b.y = table.y + b.r;
                b.vy *= -1;
            }
            if (b.y + b.r > table.y + table.h) {
                b.y = table.y + table.h - b.r;
                b.vy *= -1;
            }

            // Лузи
            pockets.forEach(p => {
                const dist = Math.hypot(b.x - p.x, b.y - p.y);
                if (dist < p.r + 2) {
                    if (b.isCue) {
                        // Якщо вже перемога, ігноруємо потрапляння білої кулі в лузу
                        if (pottedCount === 6) return;

                        b.x = 120;
                        b.y = 150;
                        b.vx = 0;
                        b.vy = 0;
                        strokesCount += 2;
                        strokesEx();
                        statusEl.textContent = translations[currentLang]["billiards-penalty"] || "Біла куля в лузі! Штраф +2 очки.";
                        statusEl.style.color = '#d32f2f';
                    } else if (b.active) {
                        b.active = false;
                        b.vx = 0;
                        b.vy = 0;
                        pottedCount++;
                        scoreEl.textContent = pottedCount;
                        if (pottedCount === 6) {
                            statusEl.textContent = (translations[currentLang]["billiards-win"] || "Перемога! Твій рахунок: ") + strokesCount + ". 🏆";
                            statusEl.style.color = '#2e7d32';
                        }
                    }
                }
            });
        });

        // Зіткнення куль
        for (let i = 0; i < balls.length; i++) {
            for (let j = i + 1; j < balls.length; j++) {
                let b1 = balls[i];
                let b2 = balls[j];
                if (!b1.active || !b2.active) continue;

                let dx = b2.x - b1.x;
                let dy = b2.y - b1.y;
                let dist = Math.hypot(dx, dy);

                if (dist < b1.r + b2.r) {
                    let nx = dx / dist;
                    let ny = dy / dist;
                    let kx = b1.vx - b2.vx;
                    let ky = b1.vy - b2.vy;
                    let p = 2 * (nx * kx + ny * ky) / 2;

                    b1.vx -= p * nx * 0.9;
                    b1.vy -= p * ny * 0.9;
                    b2.vx += p * nx * 0.9;
                    b2.vy += p * ny * 0.9;

                    let overlap = (b1.r + b2.r - dist) / 2;
                    b1.x -= overlap * nx;
                    b1.y -= overlap * ny;
                    b2.x += overlap * nx;
                    b2.y += overlap * ny;

                    movingAny = true;
                }
            }
        }

        isMoving = movingAny;
    }

    function draw() {
        ctx.fillStyle = '#3e2723';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#2e7d32';
        ctx.fillRect(table.x, table.y, table.w, table.h);

        ctx.strokeStyle = '#1b5e20';
        ctx.lineWidth = 4;
        ctx.strokeRect(table.x, table.y, table.w, table.h);

        pockets.forEach(p => {
            ctx.fillStyle = '#111111';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#222';
            ctx.lineWidth = 2;
            ctx.stroke();
        });

        balls.forEach(b => {
            if (!b.active) return;
            ctx.save();
            ctx.translate(b.x, b.y);

            ctx.fillStyle = 'rgba(0,0,0,0.3)';
            ctx.beginPath();
            ctx.arc(2, 3, b.r, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = b.color;
            ctx.beginPath();
            ctx.arc(0, 0, b.r, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = 'rgba(255,255,255,0.4)';
            ctx.beginPath();
            ctx.arc(-3, -3, 3, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        });

        if (isAiming && balls[0].active && pottedCount < 6) {
            const cueBall = balls[0];
            const dx = aimEnd.x - cueBall.x;
            const dy = aimEnd.y - cueBall.y;
            const angle = Math.atan2(dy, dx);

            ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
            ctx.lineWidth = 2;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(cueBall.x, cueBall.y);
            ctx.lineTo(cueBall.x - dx * 2, cueBall.y - dy * 2);
            ctx.stroke();
            ctx.setLineDash([]);

            ctx.save();
            ctx.translate(cueBall.x, cueBall.y);
            ctx.rotate(angle);

            const pullDist = Math.min(Math.hypot(dx, dy), 140);
            ctx.fillStyle = '#8d6e63';
            ctx.fillRect(15 + pullDist, -3, 130, 6);
            ctx.fillStyle = '#d7ccc8';
            ctx.fillRect(15 + pullDist, -3, 6, 6);

            ctx.restore();
        }
    }

    function gameLoop() {
        if (!gameContainer.classList.contains('hidden') && document.getElementById('billiards-canvas')) {
            update();
            draw();
            currentAnimationId = requestAnimationFrame(gameLoop);
        }
    }

    initGame();
}




// --- ГРА ШАХИ ---
function startChess() {
    clearPreviousGame();
    
    const lang = (typeof currentLang !== 'undefined' && translations[currentLang]) ? currentLang : 'ua';
    const t = translations[lang] || translations['ua'];

    gameContainer.innerHTML = `
        <!-- Верхня панель -->
        <div style="background: #f8f9fa; padding: 10px 14px; border-radius: 12px; border: 2px solid #e2e8f0; margin-bottom: 10px; max-width: 400px; margin-left: auto; margin-right: auto; box-sizing: border-box;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <div id="chess-status" style="font-size: 0.95rem; font-weight: bold; color: #2c3e50;">${t["chess-turn-white"]}</div>
                <button id="chess-restart-btn" style="background: #e74c3c; color: white; border: none; padding: 5px 12px; border-radius: 8px; cursor: pointer; font-weight: bold; font-size: 0.8rem;">${t["chess-restart"]}</button>
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #e2e8f0; padding-top: 6px; gap: 8px;">
                <div style="display: flex; align-items: center; gap: 4px; flex-wrap: wrap; min-height: 24px;">
                    <span style="font-weight: bold; color: #555; font-size: 0.75rem;">${t["chess-captured-white"]}</span>
                    <div id="captured-by-black" style="display: flex; flex-wrap: wrap; gap: 1px; font-size: 1.1rem; line-height: 1;"></div>
                    <span id="black-advantage" style="color: #27ae60; font-weight: bold; font-size: 0.8rem;"></span>
                </div>
                <div id="black-timer" style="font-family: monospace; font-size: 1rem; font-weight: bold; background: #ecf0f1; color: #2c3e50; border: 1px solid #cbd5e1; padding: 2px 8px; border-radius: 6px; flex-shrink: 0;">10:00</div>
            </div>
        </div>
        
        <!-- Шахова дошка у повному класичному розмірі -->
        <div style="display: flex; justify-content: center; align-items: center; position: relative;">
            <div id="chess-board-wrapper" style="position: relative; display: inline-block; border: 4px solid #2c3e50; border-radius: 6px; box-shadow: 0 8px 20px rgba(0,0,0,0.2); background: #deb887;">
                <div id="chess-board" style="display: grid; grid-template-columns: repeat(8, 50px); grid-template-rows: repeat(8, 50px); width: 400px; height: 400px;"></div>
            </div>

            <!-- Модальне вікно пішака -->
            <div id="promotion-modal" style="display: none; position: absolute; background: rgba(0,0,0,0.75); width: 100%; height: 100%; justify-content: center; align-items: center; border-radius: 4px; z-index: 20;">
                <div style="background: white; padding: 15px 20px; border-radius: 10px; text-align: center; box-shadow: 0 4px 15px rgba(0,0,0,0.3);">
                    <div style="font-weight: bold; margin-bottom: 10px; font-size: 0.95rem; color: #2c3e50;">${t["chess-promo-title"]}</div>
                    <div id="promotion-choices" style="display: flex; gap: 12px; justify-content: center; font-size: 2.2rem; cursor: pointer;"></div>
                </div>
            </div>
        </div>

        <!-- Нижня панель -->
        <div style="background: #f8f9fa; padding: 10px 14px; border-radius: 12px; border: 2px solid #e2e8f0; margin-top: 10px; max-width: 400px; margin-left: auto; margin-right: auto; box-sizing: border-box;">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                <div style="display: flex; align-items: center; gap: 4px; flex-wrap: wrap; min-height: 24px;">
                    <span style="font-weight: bold; color: #555; font-size: 0.75rem;">${t["chess-captured-black"]}</span>
                    <div id="captured-by-white" style="display: flex; flex-wrap: wrap; gap: 1px; font-size: 1.1rem; line-height: 1;"></div>
                    <span id="white-advantage" style="color: #27ae60; font-weight: bold; font-size: 0.8rem;"></span>
                </div>
                <div id="white-timer" style="font-family: monospace; font-size: 1rem; font-weight: bold; background: #2c3e50; color: white; border: 1px solid #2c3e50; padding: 2px 8px; border-radius: 6px; flex-shrink: 0;">10:00</div>
            </div>
        </div>

        <div style="text-align: center; margin-top: 8px; color: #666; font-size: 0.8rem;">
            ${t["chess-hint"]}
        </div>
    `;

    const boardEl = document.getElementById('chess-board');
    const statusEl = document.getElementById('chess-status');
    const restartBtn = document.getElementById('chess-restart-btn');
    const capWhiteEl = document.getElementById('captured-by-white');
    const capBlackEl = document.getElementById('captured-by-black');
    const advWhiteEl = document.getElementById('white-advantage');
    const advBlackEl = document.getElementById('black-advantage');
    const whiteTimerEl = document.getElementById('white-timer');
    const blackTimerEl = document.getElementById('black-timer');
    const promoModal = document.getElementById('promotion-modal');
    const promoChoices = document.getElementById('promotion-choices');

    const pieceSymbols = {
        'P': '♙', 'R': '♖', 'N': '♘', 'B': '♗', 'Q': '♕', 'K': '♔',
        'p': '♟', 'r': '♜', 'n': '♞', 'b': '♝', 'q': '♛', 'k': '♚'
    };

    const pieceValues = {
        'q': 9, 'r': 5, 'b': 3, 'n': 3, 'p': 1, 'k': 0
    };

    let board = [];
    let turn = 'w';
    let selectedCell = null; 
    let validMoves = []; 
    let lastMove = null; 
    let gameOver = false;
    let capturedByWhite = []; 
    let capturedByBlack = []; 

    let whiteTime = 600;
    let blackTime = 600;
    let timerInterval = null;

    function formatTime(seconds) {
        let m = Math.floor(seconds / 60);
        let s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    }

    function startTimer() {
        if (timerInterval) clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            if (gameOver) {
                clearInterval(timerInterval);
                return;
            }

            if (turn === 'w') {
                whiteTime--;
                whiteTimerEl.textContent = formatTime(whiteTime);
                whiteTimerEl.style.background = '#2c3e50';
                whiteTimerEl.style.color = 'white';
                blackTimerEl.style.background = '#ecf0f1';
                blackTimerEl.style.color = '#2c3e50';

                if (whiteTime <= 0) {
                    whiteTime = 0;
                    gameOver = true;
                    clearInterval(timerInterval);
                    statusEl.innerHTML = t["chess-time-white"];
                    statusEl.style.color = "#d32f2f";
                }
            } else {
                blackTime--;
                blackTimerEl.textContent = formatTime(blackTime);
                blackTimerEl.style.background = '#2c3e50';
                blackTimerEl.style.color = 'white';
                whiteTimerEl.style.background = '#ecf0f1';
                whiteTimerEl.style.color = '#2c3e50';

                if (blackTime <= 0) {
                    blackTime = 0;
                    gameOver = true;
                    clearInterval(timerInterval);
                    statusEl.innerHTML = t["chess-time-black"];
                    statusEl.style.color = "#d32f2f";
                }
            }
        }, 1000);
    }

    function initGame() {
        if (timerInterval) clearInterval(timerInterval);
        board = [
            ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
            ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
            ['', '', '', '', '', '', '', ''],
            ['', '', '', '', '', '', '', ''],
            ['', '', '', '', '', '', '', ''],
            ['', '', '', '', '', '', '', ''],
            ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
            ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']
        ];
        turn = 'w';
        selectedCell = null;
        validMoves = [];
        lastMove = null;
        gameOver = false;
        capturedByWhite = [];
        capturedByBlack = [];
        whiteTime = 600;
        blackTime = 600;
        whiteTimerEl.textContent = "10:00";
        blackTimerEl.textContent = "10:00";
        whiteTimerEl.style.background = '#2c3e50';
        whiteTimerEl.style.color = 'white';
        blackTimerEl.style.background = '#ecf0f1';
        blackTimerEl.style.color = '#2c3e50';
        promoModal.style.display = 'none';

        updateStatus();
        renderCaptured();
        renderBoard();
        startTimer();
    }

    restartBtn.addEventListener('click', initGame);

    function updateStatus(extraText = "") {
        if (gameOver) return;
        if (turn === 'w') {
            statusEl.innerHTML = t["chess-turn-white"] + " " + extraText;
            statusEl.style.color = "#2c3e50";
        } else {
            statusEl.innerHTML = t["chess-turn-black"] + " " + extraText;
            statusEl.style.color = "#7f8c8d";
        }
    }

    function renderCaptured() {
        const sortByValue = (a, b) => pieceValues[b.toLowerCase()] - pieceValues[a.toLowerCase()];
        capturedByWhite.sort(sortByValue);
        capturedByBlack.sort(sortByValue);

        capWhiteEl.innerHTML = capturedByWhite.map(p => 
            `<span style="color: #111; text-shadow: 0 1px 1px rgba(0,0,0,0.2);" title="Збита фігура">${pieceSymbols[p]}</span>`
        ).join('');

        capBlackEl.innerHTML = capturedByBlack.map(p => 
            `<span style="color: #fff; text-shadow: 0 0 2px #000, 0 1px 2px #000;" title="Збита фігура">${pieceSymbols[p]}</span>`
        ).join('');

        let whiteScore = capturedByWhite.reduce((sum, p) => sum + pieceValues[p.toLowerCase()], 0);
        let blackScore = capturedByBlack.reduce((sum, p) => sum + pieceValues[p.toLowerCase()], 0);

        if (whiteScore > blackScore) {
            advWhiteEl.textContent = `+${whiteScore - blackScore}`;
            advBlackEl.textContent = '';
        } else if (blackScore > whiteScore) {
            advBlackEl.textContent = `+${blackScore - whiteScore}`;
            advWhiteEl.textContent = '';
        } else {
            advWhiteEl.textContent = '';
            advBlackEl.textContent = '';
        }
    }

    function getPseudoMoves(r, c, currentBoard) {
        let piece = currentBoard[r][c];
        if (!piece) return [];
        let moves = [];
        let isWhite = piece === piece.toUpperCase();
        let type = piece.toLowerCase();

        if (type === 'p') {
            let dir = isWhite ? -1 : 1;
            let startRow = isWhite ? 6 : 1;
            let nr = r + dir;
            if (nr >= 0 && nr < 8 && currentBoard[nr][c] === '') {
                moves.push({r: nr, c: c});
                let nnr = r + dir * 2;
                if (r === startRow && currentBoard[nnr][c] === '') {
                    moves.push({r: nnr, c: c});
                }
            }
            for (let dc of [-1, 1]) {
                let nc = c + dc;
                let nr = r + dir;
                if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
                    let target = currentBoard[nr][nc];
                    if (target !== '' && (target === target.toUpperCase()) !== isWhite) {
                        moves.push({r: nr, c: nc});
                    }
                }
            }
        }

        if (type === 'n') {
            let knightMoves = [
                [-2, -1], [-2, 1], [-1, -2], [-1, 2],
                [1, -2], [1, 2], [2, -1], [2, 1]
            ];
            knightMoves.forEach(m => {
                let nr = r + m[0], nc = c + m[1];
                if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
                    let target = currentBoard[nr][nc];
                    if (target === '' || (target === target.toUpperCase()) !== isWhite) {
                        moves.push({r: nr, c: nc});
                    }
                }
            });
        }

        if (type === 'k') {
            let kingMoves = [
                [-1, -1], [-1, 0], [-1, 1],
                [0, -1], [0, 1],
                [1, -1], [1, 0], [1, 1]
            ];
            kingMoves.forEach(m => {
                let nr = r + m[0], nc = c + m[1];
                if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
                    let target = currentBoard[nr][nc];
                    if (target === '' || (target === target.toUpperCase()) !== isWhite) {
                        moves.push({r: nr, c: nc});
                    }
                }
            });
        }

        if (type === 'r' || type === 'q') {
            let dirs = [[-1,0], [1,0], [0,-1], [0,1]];
            dirs.forEach(d => {
                let nr = r + d[0], nc = c + d[1];
                while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
                    let target = currentBoard[nr][nc];
                    if (target === '') {
                        moves.push({r: nr, c: nc});
                    } else {
                        if ((target === target.toUpperCase()) !== isWhite) {
                            moves.push({r: nr, c: nc});
                        }
                        break;
                    }
                    nr += d[0];
                    nc += d[1];
                }
            });
        }

        if (type === 'b' || type === 'q') {
            let dirs = [[-1,-1], [-1,1], [1,-1], [1,1]];
            dirs.forEach(d => {
                let nr = r + d[0], nc = c + d[1];
                while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
                    let target = currentBoard[nr][nc];
                    if (target === '') {
                        moves.push({r: nr, c: nc});
                    } else {
                        if ((target === target.toUpperCase()) !== isWhite) {
                            moves.push({r: nr, c: nc});
                        }
                        break;
                    }
                    nr += d[0];
                    nc += d[1];
                }
            });
        }

        return moves;
    }

    function isSquareAttacked(r, c, byColor, currentBoard) {
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                let p = currentBoard[row][col];
                if (p !== '') {
                    let pIsWhite = p === p.toUpperCase();
                    let pColor = pIsWhite ? 'w' : 'b';
                    if (pColor === byColor) {
                        let pseudo = getPseudoMoves(row, col, currentBoard);
                        if (pseudo.some(m => m.r === r && m.c === c)) {
                            return true;
                        }
                    }
                }
            }
        }
        return false;
    }

    function findKing(color, currentBoard) {
        let kingChar = color === 'w' ? 'K' : 'k';
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                if (currentBoard[r][c] === kingChar) {
                    return {r, c};
                }
            }
        }
        return null;
    }

    function isKingInCheck(color, currentBoard) {
        let kingPos = findKing(color, currentBoard);
        if (!kingPos) return false;
        let enemyColor = color === 'w' ? 'b' : 'w';
        return isSquareAttacked(kingPos.r, kingPos.c, enemyColor, currentBoard);
    }

    function getLegalMoves(r, c) {
        let piece = board[r][c];
        if (!piece) return [];
        let isWhite = piece === piece.toUpperCase();
        let color = isWhite ? 'w' : 'b';
        if (color !== turn) return [];

        let pseudoMoves = getPseudoMoves(r, c, board);
        let legal = [];

        pseudoMoves.forEach(m => {
            let tempBoard = board.map(row => [...row]);
            tempBoard[m.r][m.c] = tempBoard[r][c];
            tempBoard[r][c] = '';

            if (!isKingInCheck(color, tempBoard)) {
                legal.push(m);
            }
        });

        return legal;
    }

    function hasAnyLegalMoves(color) {
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                let p = board[r][c];
                if (p !== '') {
                    let pIsWhite = p === p.toUpperCase();
                    let pColor = pIsWhite ? 'w' : 'b';
                    if (pColor === color) {
                        let pseudo = getPseudoMoves(r, c, board);
                        for (let m of pseudo) {
                            let tempBoard = board.map(row => [...row]);
                            tempBoard[m.r][m.c] = tempBoard[r][c];
                            tempBoard[r][c] = '';
                            if (!isKingInCheck(color, tempBoard)) {
                                return true;
                            }
                        }
                    }
                }
            }
        }
        return false;
    }

    function renderBoard() {
        boardEl.innerHTML = '';
        const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
        const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];

        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const cell = document.createElement('div');
                let isLight = (r + c) % 2 === 0;
                let bg = isLight ? '#f0d9b5' : '#b58863';

                if (lastMove && ((lastMove.from.r === r && lastMove.from.c === c) || (lastMove.to.r === r && lastMove.to.c === c))) {
                    bg = isLight ? '#f5f682' : '#bbc03b';
                }

                if (selectedCell && selectedCell.r === r && selectedCell.c === c) {
                    bg = '#a9dfbf';
                }

                let piece = board[r][c];
                if (!gameOver && piece !== '' && piece.toLowerCase() === 'k') {
                    let pColor = piece === piece.toUpperCase() ? 'w' : 'b';
                    if (pColor === turn && isKingInCheck(pColor, board)) {
                        bg = '#ff6b6b';
                    }
                }

                cell.style.cssText = `
                    background-color: ${bg};
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 2.2rem;
                    cursor: pointer;
                    position: relative;
                    user-select: none;
                `;

                let isValid = validMoves.some(m => m.r === r && m.c === c);
                if (isValid) {
                    const dot = document.createElement('div');
                    dot.style.cssText = `
                        position: absolute;
                        width: 16px;
                        height: 16px;
                        background-color: rgba(46, 204, 113, 0.7);
                        border-radius: 50%;
                    `;
                    cell.appendChild(dot);
                }

                if (piece) {
                    const span = document.createElement('span');
                    span.textContent = pieceSymbols[piece] || piece;
                    span.style.color = piece === piece.toUpperCase() ? '#fff' : '#111';
                    span.style.textShadow = piece === piece.toUpperCase() ? '0 1px 2px rgba(0,0,0,0.6)' : '0 1px 2px rgba(255,255,255,0.3)';
                    cell.appendChild(span);
                }

                if (c === 0) {
                    const rankLabel = document.createElement('span');
                    rankLabel.textContent = ranks[r];
                    rankLabel.style.cssText = 'position: absolute; top: 2px; left: 3px; font-size: 0.65rem; color: rgba(0,0,0,0.4); font-weight: bold; pointer-events: none;';
                    cell.appendChild(rankLabel);
                }
                if (r === 7) {
                    const fileLabel = document.createElement('span');
                    fileLabel.textContent = files[c];
                    fileLabel.style.cssText = 'position: absolute; bottom: 2px; right: 4px; font-size: 0.65rem; color: rgba(0,0,0,0.4); font-weight: bold; pointer-events: none;';
                    cell.appendChild(fileLabel);
                }

                cell.addEventListener('click', () => handleCellClick(r, c));
                boardEl.appendChild(cell);
            }
        }
    }

    function handleCellClick(r, c) {
        if (gameOver) return;

        let clickedPiece = board[r][c];
        let isWhitePiece = clickedPiece !== '' && clickedPiece === clickedPiece.toUpperCase();

        let moveIndex = validMoves.findIndex(m => m.r === r && m.c === c);
        if (selectedCell && moveIndex !== -1) {
            let fromR = selectedCell.r;
            let fromC = selectedCell.c;
            let movingPiece = board[fromR][fromC];
            let targetPiece = board[r][c];

            if (targetPiece !== '') {
                if (turn === 'w') {
                    capturedByWhite.push(targetPiece);
                } else {
                    capturedByBlack.push(targetPiece);
                }
                renderCaptured();
            }
            
            board[r][c] = movingPiece;
            board[fromR][fromC] = '';

            lastMove = { from: {r: fromR, c: fromC}, to: {r, c} };
            selectedCell = null;
            validMoves = [];

            playChessMoveSound();

            let isWhitePawnPromo = (movingPiece === 'P' && r === 0);
            let isBlackPawnPromo = (movingPiece === 'p' && r === 7);

            if (isWhitePawnPromo || isBlackPawnPromo) {
                let isWhitePromo = isWhitePawnPromo;
                let promoPieces = isWhitePromo ? ['Q', 'R', 'B', 'N'] : ['q', 'r', 'b', 'n'];
                
                promoChoices.innerHTML = promoPieces.map(p => 
                    `<span data-piece="${p}" style="padding: 5px 12px; border: 2px solid #ccc; border-radius: 8px; background: #f8f9fa;">${pieceSymbols[p]}</span>`
                ).join('');

                promoModal.style.display = 'flex';

                const choices = promoChoices.querySelectorAll('span');
                choices.forEach(span => {
                    span.onclick = (e) => {
                        let chosen = e.currentTarget.getAttribute('data-piece');
                        board[r][c] = chosen;
                        promoModal.style.display = 'none';
                        finishTurnAfterMove();
                    };
                });
                return;
            }

            finishTurnAfterMove();
            return;
        }

        if (clickedPiece !== '' && ((turn === 'w' && isWhitePiece) || (turn === 'b' && !isWhitePiece))) {
            selectedCell = {r, c};
            validMoves = getLegalMoves(r, c);
            renderBoard();
            return;
        }

        selectedCell = null;
        validMoves = [];
        renderBoard();
    }

    function finishTurnAfterMove() {
        turn = turn === 'w' ? 'b' : 'w';
        
        let nextColor = turn;
        let inCheck = isKingInCheck(nextColor, board);
        let hasMoves = hasAnyLegalMoves(nextColor);

        if (inCheck && !hasMoves) {
            gameOver = true;
            if (timerInterval) clearInterval(timerInterval);
            let winnerText = nextColor === 'w' ? t["chess-mate-black"] : t["chess-mate-white"];
            statusEl.innerHTML = winnerText;
            statusEl.style.color = "#d32f2f";
        } else if (!hasMoves) {
            gameOver = true;
            if (timerInterval) clearInterval(timerInterval);
            statusEl.innerHTML = t["chess-stalemate"];
            statusEl.style.color = "#333";
        } else if (inCheck) {
            updateStatus(t["chess-check"]);
        } else {
            updateStatus();
        }

        renderBoard();
    }

    initGame();
}


// --- КАСТОМНІ ПЛАВНІ СПАДНІ СПИСКИ ---
function initCustomSelects() {
    document.querySelectorAll('select').forEach(select => {
        if (select.dataset.customized) return;
        select.dataset.customized = 'true';

        // Ховаємо стандартний тег, але залишаємо його активним для логіки JS
        select.style.display = 'none';

        const wrapper = document.createElement('div');
        wrapper.className = 'custom-select-wrapper';

        const trigger = document.createElement('div');
        trigger.className = 'custom-select-trigger';

        const triggerText = document.createElement('span');
        triggerText.textContent = select.options[select.selectedIndex]?.textContent || '';

        const arrow = document.createElement('div');
        arrow.className = 'custom-arrow';

        trigger.appendChild(triggerText);
        trigger.appendChild(arrow);

        const optionsList = document.createElement('div');
        optionsList.className = 'custom-options';

        function buildOptions() {
            optionsList.innerHTML = '';
            Array.from(select.options).forEach((option, index) => {
                const item = document.createElement('div');
                item.className = 'custom-option';
                if (index === select.selectedIndex) {
                    item.classList.add('selected');
                    triggerText.textContent = option.textContent;
                }
                item.textContent = option.textContent;

                item.addEventListener('click', (e) => {
                    e.stopPropagation();
                    select.selectedIndex = index;
                    triggerText.textContent = option.textContent;

                    optionsList.querySelectorAll('.custom-option').forEach(el => el.classList.remove('selected'));
                    item.classList.add('selected');

                    wrapper.classList.remove('open');
                    // Викликаємо стандартну подію change, щоб спрацювала фільтрація ігор або зміна мови
                    select.dispatchEvent(new Event('change'));
                });

                optionsList.appendChild(item);
            });
        }

        buildOptions();
        select._rebuildCustomOptions = buildOptions;

        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            // Закриваємо інші відкриті списки перед відкриттям поточного
            document.querySelectorAll('.custom-select-wrapper.open').forEach(openEl => {
                if (openEl !== wrapper) openEl.classList.remove('open');
            });
            wrapper.classList.toggle('open');
        });

        wrapper.appendChild(trigger);
        wrapper.appendChild(optionsList);
        select.parentNode.insertBefore(wrapper, select.nextSibling);
    });
}

// Закриття спадних списків при кліку поза ними
document.addEventListener('click', () => {
    document.querySelectorAll('.custom-select-wrapper.open').forEach(el => {
        el.classList.remove('open');
    });
});

// Оновлюємо тексти всередині кастомних списків при перемиканні мови (uk / en)
const originalChangeLanguage = changeLanguage;
changeLanguage = function(lang) {
    originalChangeLanguage(lang);
    document.querySelectorAll('select').forEach(select => {
        if (select._rebuildCustomOptions) {
            select._rebuildCustomOptions();
        }
    });
};

// Запускаємо після завантаження сторінки
window.addEventListener('DOMContentLoaded', initCustomSelects);





// --- ГРА 2048 З ПЛАВНИМИ АНІМАЦІЯМИ ПЕРЕСУВАННЯ ТА ЗЛИВТЯ ---
function start2048() {
    clearPreviousGame();
    const t = translations[currentLang];

    let bestScore = localStorage.getItem('skoro_2048_best') || 0;

    gameContainer.innerHTML = `
        <div style="display: flex; justify-content: space-around; align-items: center; margin-bottom: 8px; background: #f8f9fa; padding: 8px 10px; border-radius: 12px; border: 2px solid #e2e8f0; font-weight: bold; flex-wrap: wrap; gap: 6px;">
            <div style="background: white; padding: 4px 10px; border-radius: 8px; border: 1px solid #ddd; font-size: 0.9rem; color: #776e65;">
                <span data-i18n="2048-score">${t["2048-score"] || "Рахунок:"}</span> <span id="2048-score">0</span>
            </div>
            <div style="background: white; padding: 4px 10px; border-radius: 8px; border: 1px solid #ddd; font-size: 0.9rem; color: #776e65;">
                <span data-i18n="2048-best">${t["2048-best"] || "Рекорд:"}</span> <span id="2048-best">${bestScore}</span>
            </div>
            <button id="2048-restart-btn" style="background: #e74c3c; color: white; border: none; padding: 5px 14px; border-radius: 8px; cursor: pointer; font-weight: bold; font-size: 0.85rem;" data-i18n="snake-restart-btn">${t["snake-restart-btn"] || "Заново"}</button>
        </div>
        
        <div id="2048-status" style="text-align: center; margin-bottom: 6px; font-size: 0.9rem; font-weight: bold; color: #776e65;" data-i18n="2048-status">${t["2048-status"] || "З'єднуй однакові числа!"}</div>

        <div class="game-2048-board" id="game-2048-board" style="position: relative;"></div>

        <div style="text-align: center; margin-top: 8px; color: #666; font-size: 0.8rem;" data-i18n="2048-controls">
            ${t["2048-controls"] || "Керування: Стрілки, W/A/S/D або свайпи"}
        </div>
    `;

    const boardEl = document.getElementById('game-2048-board');
    const scoreEl = document.getElementById('2048-score');
    const bestEl = document.getElementById('2048-best');
    const statusEl = document.getElementById('2048-status');
    const restartBtn = document.getElementById('2048-restart-btn');

    let tiles = []; // Масив об'єктів плиток для анімацій id, r, c, value
    let score = 0;
    let gameOver = false;
    let won = false;
    let nextId = 1;

    function initGame() {
        tiles = [];
        score = 0;
        gameOver = false;
        won = false;
        scoreEl.textContent = score;
        statusEl.textContent = t["2048-status"] || "З'єднуй однакові числа!";
        statusEl.style.color = '#776e65';
        
        addNewTile();
        addNewTile();
        render();
    }

    restartBtn.addEventListener('click', initGame);

    function addNewTile() {
        let occupied = new Set(tiles.map(tile => `${tile.r},${tile.c}`));
        let emptyCells = [];
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                if (!occupied.has(`${r},${c}`)) {
                    emptyCells.push({r, c});
                }
            }
        }
        if (emptyCells.length > 0) {
            let randCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            tiles.push({
                id: nextId++,
                r: randCell.r,
                c: randCell.c,
                value: Math.random() < 0.9 ? 2 : 4,
                isNew: true,
                mergedInto: null
            });
        }
    }

    function render() {
        boardEl.innerHTML = '';

        const isMobile = window.innerWidth <= 480;
        const tileSize = isMobile ? 62 : 75;
        const step = isMobile ? 68 : 83;
        const padding = isMobile ? 10 : 12; // Має збігатися з padding у CSS!
        
        // Малюємо фонову сітку (пусті комірки)
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                const bgTile = document.createElement('div');
                bgTile.className = 'tile-2048 tile-0';
                bgTile.style.position = 'absolute';
                bgTile.style.width = tileSize + 'px';
                bgTile.style.height = tileSize + 'px';
                bgTile.style.left = (c * step + padding) + 'px';
                bgTile.style.top = (r * step + padding) + 'px';
                boardEl.appendChild(bgTile);
            }
        }

        // Малюємо активні плитки
        tiles.forEach(tile => {
            const el = document.createElement('div');
            let valClass = tile.value === 2048 ? 'tile-val-2048' : `tile-${tile.value}`;
            el.className = `tile-2048 ${valClass}`;
            if (tile.isNew) el.classList.add('tile-new');
            if (tile.mergedInto) el.classList.add('tile-merged');

            el.textContent = tile.value;
            el.style.position = 'absolute';
            el.style.width = tileSize + 'px';
            el.style.height = tileSize + 'px';
            el.style.left = (tile.c * step + padding) + 'px';
            el.style.top = (tile.r * step + padding) + 'px';
            el.style.zIndex = tile.mergedInto ? 10 : 2;

            boardEl.appendChild(el);
        });

        scoreEl.textContent = score;
        if (score > bestScore) {
            bestScore = score;
            bestEl.textContent = bestScore;
            localStorage.setItem('skoro_2048_best', bestScore);
        }
    }

    // Логіка переміщення рядків/стовпців із відстеженням злиттів
    function slideVector(group) {
        // group містить об'єкти плиток у правильному порядку лінії
        let filtered = group.filter(t => t !== null);
        let output = [];
        let skipped = false;

        for (let i = 0; i < filtered.length; i++) {
            if (skipped) {
                skipped = false;
                continue;
            }
            if (i + 1 < filtered.length && filtered[i].value === filtered[i + 1].value) {
                // Злиття!
                let t1 = filtered[i];
                let t2 = filtered[i + 1];
                
                t1.value *= 2;
                score += t1.value;
                t2.mergedInto = t1.id;

                if (t1.value === 2048 && !won) {
                    won = true;
                    statusEl.textContent = t["2048-win"] || "Перемога! 2048 зібрано! 🏆";
                    statusEl.style.color = '#2e7d32';
                }
                output.push(t1);
                skipped = true;
            } else {
                output.push(filtered[i]);
            }
        }
        return output;
    }

    function move(direction) {
        if (gameOver) return false;
        
        // Очищаємо прапорці попередніх анімацій
        tiles.forEach(t => {
            t.isNew = false;
            t.mergedInto = null;
        });

        let moved = false;

        // Розбиваємо на лінії залежно від напрямку
        for (let i = 0; i < 4; i++) {
            let lineTiles = [];
            for (let j = 0; j < 4; j++) {
                let r = (direction === 'left' || direction === 'right') ? i : j;
                let c = (direction === 'left' || direction === 'right') ? j : i;
                if (direction === 'right' || direction === 'down') {
                    r = (direction === 'right') ? i : 3 - j;
                    c = (direction === 'right') ? 3 - j : i;
                }
                let found = tiles.find(t => t.r === r && t.c === c);
                lineTiles.push(found || null);
            }

            // Запам'ятовуємо старі позиції для перевірки чи був рух
            let oldPositions = lineTiles.map(t => t ? `${t.r},${t.c},${t.value}` : 'empty');
            let processed = slideVector(lineTiles);

            // Розставляємо нові координати
            processed.forEach((tile, index) => {
                let newR = (direction === 'left' || direction === 'right') ? i : index;
                let newC = (direction === 'left' || direction === 'right') ? index : i;
                if (direction === 'right' || direction === 'down') {
                    newR = (direction === 'right') ? i : 3 - index;
                    newC = (direction === 'right') ? 3 - index : i;
                }

                if (tile.r !== newR || tile.c !== newC) {
                    moved = true;
                }
                tile.r = newR;
                tile.c = newC;
            });
        }

        // Видаляємо плитки, які злилися (вони передали значення іншій)
        tiles = tiles.filter(t => t.mergedInto === null);

        return moved;
    }

    function checkGameOver() {
        if (tiles.length < 16) return false;
        // Перевіряємо чи є ще можливі ходи для злиття
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                let current = tiles.find(t => t.r === r && t.c === c);
                if (!current) return false;
                let right = tiles.find(t => t.r === r && t.c === c + 1);
                let down = tiles.find(t => t.r === r + 1 && t.c === c);
                if (right && right.value === current.value) return false;
                if (down && down.value === current.value) return false;
            }
        }
        return true;
    }

    function handleInput(dir) {
        if (gameOver) return;
        let didMove = move(dir);
        if (didMove) {
            addNewTile();
            render();
            if (checkGameOver()) {
                gameOver = true;
                statusEl.textContent = (t["2048-game-over"] || "Гра закінчена! Рахунок: ") + score;
                statusEl.style.color = '#d32f2f';
            }
        }
    }

    const handleKey = (e) => {
        if (gameContainer.classList.contains('hidden')) return;
        const key = e.key.toLowerCase();
        if (key === 'arrowleft' || key === 'a' || key === 'ф') { e.preventDefault(); handleInput('left'); }
        else if (key === 'arrowright' || key === 'd' || key === 'в') { e.preventDefault(); handleInput('right'); }
        else if (key === 'arrowup' || key === 'w' || key === 'ц') { e.preventDefault(); handleInput('up'); }
        else if (key === 'arrowdown' || key === 's' || key === 'і') { e.preventDefault(); handleInput('down'); }
        else if (key === 'r' || key === 'к' || e.code === 'KeyR') { e.preventDefault(); initGame(); }
    };

    window.addEventListener('keydown', handleKey);

    // Свайпи для мобільних
    let touchStartX = 0;
    let touchStartY = 0;

    boardEl.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    }, {passive: true});

    boardEl.addEventListener('touchend', (e) => {
        if (!touchStartX || !touchStartY) return;
        let diffX = e.changedTouches[0].clientX - touchStartX;
        let diffY = e.changedTouches[0].clientY - touchStartY;

        if (Math.abs(diffX) > Math.abs(diffY)) {
            if (diffX > 30) handleInput('right');
            else if (diffX < -30) handleInput('left');
        } else {
            if (diffY > 30) handleInput('down');
            else if (diffY < -30) handleInput('up');
        }
        touchStartX = 0;
        touchStartY = 0;
    }, {passive: true});

    initGame();
}
