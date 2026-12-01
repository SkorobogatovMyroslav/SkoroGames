// --- СЛОВНИК ПЕРЕКЛАДІВ ---
const translations = {
    uk: {
        "site-title": "SkoroGames",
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
        "dino-status": "Плигай!",
        "dino-game-over": "Гра закінчена! Твій рахунок: ",
        "dino-controls": "Керування: Пробіл, Стрілка Вгору або клік мишкою"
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
        "dino-status": "Jump!",
        "dino-game-over": "Game over! Your score: ",
        "dino-controls": "Controls: Space, Up Arrow or mouse click"
    }
};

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
        if (selected === 'all' || selected === players) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

settingsBtn.addEventListener('click', () => {
    settingsModal.classList.remove('hidden');
});

closeSettings.addEventListener('click', () => {
    settingsModal.classList.add('hidden');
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
            alert(gameName + translations[currentLang]["dev-msg"]);
            modeModal.classList.add('hidden');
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
    });
});

closeMode.addEventListener('click', () => {
    if (currentRoomCode) {
        localStorage.removeItem('skoro_room_' + currentRoomCode);
    }
    clearPreviousGame();
    removeLine();
    modeModal.classList.add('hidden');
    isGameActive = false;
    currentRoomCode = null;
    myOnlineRole = null;
    if (restartInfo) restartInfo.classList.add('hidden');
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

    gameContainer.innerHTML = `
        <div style="display: flex; justify-content: space-around; align-items: center; margin-bottom: 12px; background: #f8f9fa; padding: 10px; border-radius: 12px; border: 2px solid #e2e8f0; font-weight: bold;">
            <div style="background: white; padding: 6px 16px; border-radius: 8px; border: 1px solid #ddd; font-size: 1.1rem; color: #2e7d32;">
                <span data-i18n="snake-score">${t["snake-score"]}</span> <span id="snake-score">0</span>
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
    const handleSnakeKeydown = (event) => changeDirection(event);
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
        <div style="display: flex; justify-content: space-around; align-items: center; margin-bottom: 10px; background: #f8f9fa; padding: 10px; border-radius: 12px; border: 2px solid #e2e8f0; font-weight: bold;">
            <div style="background: white; padding: 6px 16px; border-radius: 8px; border: 1px solid #ddd; font-size: 1.1rem; color: #1976d2;">
                <span data-i18n="racing-score">${t["racing-score"]}</span> <span id="racing-score">0</span>
            </div>
            <div id="racing-status" style="font-size: 0.95rem; color: #333;" data-i18n="racing-status">${t["racing-status"]}</div>
            <button id="racing-restart-btn" style="background: #ff5722; color: white; border: none; padding: 6px 16px; border-radius: 8px; cursor: pointer; font-weight: bold; font-size: 0.9rem;" data-i18n="snake-restart-btn">${t["snake-restart-btn"]}</button>
        </div>

        <div style="display: flex; justify-content: center;">
            <canvas id="racing-canvas" width="420" height="440" style="border-radius: 12px; box-shadow: 0 8px 20px rgba(0,0,0,0.15); display: block; max-width: 100%; background: #8ba858;"></canvas>
        </div>

        <!-- Повзунок керування знизу -->
        <div style="max-width: 420px; margin: 14px auto 4px auto; padding: 0 10px;">
            <input type="range" id="car-slider" min="0" max="100" value="50" style="width: 100%; height: 28px; cursor: grab; accent-color: #2196f3; touch-action: none;">
        </div>
        <div style="text-align: center; color: #666; font-size: 0.85rem;" data-i18n="racing-controls">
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

    gameContainer.innerHTML = `
        <div style="display: flex; justify-content: space-around; align-items: center; margin-bottom: 10px; background: #f8f9fa; padding: 10px; border-radius: 12px; border: 2px solid #e2e8f0; font-weight: bold;">
            <div style="background: white; padding: 6px 16px; border-radius: 8px; border: 1px solid #ddd; font-size: 1.1rem; color: #333;">
                <span data-i18n="dino-score">${t["dino-score"] || "Рахунок:"}</span> <span id="dino-score">0</span>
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
        if (e.code === 'Space' || e.code === 'ArrowUp' || e.key === 'w' || e.key === 'ц') {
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
