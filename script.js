class AppleGame {
    constructor() {
        this.boardSize = 8;
        this.totalApples = this.boardSize * this.boardSize;
        this.selectedApples = [];
        this.score = 0;
        this.targetSum = 10;
        this.pointsPerMatch = 2;
        
        this.init();
    }
    
    init() {
        this.createBoard();
        this.updateScore();
    }
    
    // 게임 보드 생성
    createBoard() {
        const gameBoard = document.getElementById('gameBoard');
        gameBoard.innerHTML = '';
        
        for (let i = 0; i < this.totalApples; i++) {
            const apple = this.createApple();
            gameBoard.appendChild(apple);
        }
    }
    
    // 개별 사과 생성
    createApple() {
        const apple = document.createElement('div');
        apple.className = 'apple';
        
        // 1~9 사이의 랜덤 숫자
        const number = Math.floor(Math.random() * 9) + 1;
        apple.dataset.number = number;
        
        const numberSpan = document.createElement('span');
        numberSpan.className = 'apple-number';
        numberSpan.textContent = number;
        apple.appendChild(numberSpan);
        
        apple.addEventListener('click', () => this.handleAppleClick(apple));
        
        return apple;
    }
    
    // 사과 클릭 처리
    handleAppleClick(apple) {
        // 이미 선택된 사과이거나 사라진 사과는 무시
        if (apple.classList.contains('selected') || apple.classList.contains('matched')) {
            return;
        }
        
        // 두 개 이상 선택하려고 하면 첫 번째 선택 해제
        if (this.selectedApples.length >= 2) {
            this.clearSelection();
        }
        
        // 사과 선택
        apple.classList.add('selected');
        this.selectedApples.push(apple);
        
        this.updateSelectedInfo();
        
        // 두 개가 선택되었으면 검사
        if (this.selectedApples.length === 2) {
            setTimeout(() => this.checkMatch(), 300);
        }
    }
    
    // 선택 정보 업데이트
    updateSelectedInfo() {
        const selectedInfo = document.getElementById('selectedInfo');
        
        if (this.selectedApples.length === 0) {
            selectedInfo.textContent = '';
            return;
        }
        
        const numbers = this.selectedApples.map(apple => parseInt(apple.dataset.number));
        const sum = numbers.reduce((a, b) => a + b, 0);
        
        if (this.selectedApples.length === 1) {
            selectedInfo.textContent = `선택된 숫자: ${numbers[0]}`;
        } else {
            selectedInfo.textContent = `선택된 숫자: ${numbers[0]} + ${numbers[1]} = ${sum}`;
        }
    }
    
    // 매칭 확인
    checkMatch() {
        if (this.selectedApples.length !== 2) return;
        
        const numbers = this.selectedApples.map(apple => parseInt(apple.dataset.number));
        const sum = numbers.reduce((a, b) => a + b, 0);
        
        if (sum === this.targetSum) {
            // 매칭 성공!
            this.handleMatch();
        } else {
            // 매칭 실패
            this.clearSelection();
        }
    }
    
    // 매칭 성공 처리
    handleMatch() {
        // 점수 추가
        this.score += this.pointsPerMatch;
        this.updateScore();
        
        // 선택된 사과들을 비활성화
        this.selectedApples.forEach(apple => {
            apple.classList.remove('selected');
            apple.classList.add('matched');
            // 클릭 이벤트 제거하여 완전히 비활성화
            apple.style.pointerEvents = 'none';
        });
        
        // 선택 초기화
        setTimeout(() => {
            this.selectedApples = [];
            this.updateSelectedInfo();
        }, 300);
    }
    
    // 선택 해제
    clearSelection() {
        this.selectedApples.forEach(apple => {
            apple.classList.remove('selected');
        });
        this.selectedApples = [];
        this.updateSelectedInfo();
    }
    
    // 점수 업데이트
    updateScore() {
        const scoreElement = document.getElementById('score');
        scoreElement.textContent = this.score;
        scoreElement.classList.add('updated');
        
        setTimeout(() => {
            scoreElement.classList.remove('updated');
        }, 500);
    }
    
    // 게임 종료
    endGame() {
        // 모달에 최종 점수 표시
        const modalScore = document.getElementById('modalScore');
        modalScore.textContent = this.score;
        
        // 모달 표시
        const modalOverlay = document.getElementById('modalOverlay');
        modalOverlay.classList.add('show');
        
        // 게임 보드 비활성화
        const gameBoard = document.getElementById('gameBoard');
        gameBoard.style.pointerEvents = 'none';
        gameBoard.style.opacity = '0.5';
        
        // 종료 버튼 비활성화
        const endGameBtn = document.getElementById('endGameBtn');
        endGameBtn.disabled = true;
        endGameBtn.style.opacity = '0.5';
        endGameBtn.style.cursor = 'not-allowed';
    }
    
    // 게임 다시 시작
    restartGame() {
        // 점수 초기화
        this.score = 0;
        this.selectedApples = [];
        
        // 게임 보드 초기화
        const gameBoard = document.getElementById('gameBoard');
        gameBoard.style.pointerEvents = '';
        gameBoard.style.opacity = '1';
        this.createBoard();
        
        // 점수 업데이트
        this.updateScore();
        
        // 선택 정보 초기화
        const selectedInfo = document.getElementById('selectedInfo');
        selectedInfo.textContent = '';
        
        // 종료 버튼 활성화
        const endGameBtn = document.getElementById('endGameBtn');
        endGameBtn.disabled = false;
        endGameBtn.style.opacity = '1';
        endGameBtn.style.cursor = 'pointer';
        
        // 모달 닫기
        const modalOverlay = document.getElementById('modalOverlay');
        modalOverlay.classList.remove('show');
    }
}

// 게임 시작
window.addEventListener('DOMContentLoaded', () => {
    const game = new AppleGame();
    
    // 게임 종료 버튼 이벤트
    const endGameBtn = document.getElementById('endGameBtn');
    endGameBtn.addEventListener('click', () => {
        game.endGame();
    });
    
    // 모달 닫기 버튼 이벤트
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalOverlay = document.getElementById('modalOverlay');
    
    modalCloseBtn.addEventListener('click', () => {
        modalOverlay.classList.remove('show');
    });
    
    // 다시 시작 버튼 이벤트
    const modalRestartBtn = document.getElementById('modalRestartBtn');
    modalRestartBtn.addEventListener('click', () => {
        game.restartGame();
    });
    
    // 모달 배경 클릭 시 닫기
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('show');
        }
    });
});
