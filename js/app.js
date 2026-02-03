/* ========================================
   FLASHCARD APP - MAIN APPLICATION LOGIC
   Isomérisation Learning Tool
   ======================================== */

class FlashcardApp {
    constructor() {
        // State
        this.cards = [];
        this.filteredCards = [];
        this.currentIndex = 0;
        this.currentCategory = 'all';
        this.currentMode = 'study';
        this.isFlipped = false;
        
        // Progress tracking (stored in localStorage)
        this.progress = this.loadProgress();
        
        // DOM Elements
        this.flashcard = document.getElementById('flashcard');
        this.cardTitle = document.getElementById('cardTitle');
        this.cardVisual = document.getElementById('cardVisual');
        this.cardCategory = document.getElementById('cardCategory');
        this.cardCategoryBack = document.getElementById('cardCategoryBack');
        this.cardDefinition = document.getElementById('cardDefinition');
        this.cardDetails = document.getElementById('cardDetails');
        this.cardExample = document.getElementById('cardExample');
        this.cardMnemonic = document.getElementById('cardMnemonic');
        this.progressFill = document.getElementById('progressFill');
        this.progressText = document.getElementById('progressText');
        this.quizOverlay = document.getElementById('quizOverlay');
        
        // Stats elements
        this.statMastered = document.getElementById('statMastered');
        this.statReview = document.getElementById('statReview');
        this.statTotal = document.getElementById('statTotal');
        
        // Initialize
        this.init();
    }
    
    init() {
        // Load flashcard data
        this.cards = flashcardData;
        this.filteredCards = [...this.cards];
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Display first card
        this.displayCard();
        this.updateProgress();
        this.updateStats();
    }
    
    setupEventListeners() {
        // Card flip
        this.flashcard.addEventListener('click', () => this.flipCard());
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
        
        // Navigation buttons
        document.getElementById('prevBtn').addEventListener('click', () => this.prevCard());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextCard());
        document.getElementById('shuffleBtn').addEventListener('click', () => this.shuffleCards());
        
        // Assessment buttons
        document.getElementById('gotItBtn').addEventListener('click', () => this.markCard('mastered'));
        document.getElementById('reviewBtn').addEventListener('click', () => this.markCard('review'));
        
        // Category filter buttons
        document.querySelectorAll('.cat-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.filterByCategory(e.target.closest('.cat-btn').dataset.category));
        });
        
        // Mode toggle
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchMode(e.target.dataset.mode));
        });
        
        // Reset button
        document.getElementById('resetBtn').addEventListener('click', () => this.resetProgress());
    }
    
    handleKeyboard(e) {
        switch(e.key) {
            case ' ':
            case 'Enter':
                e.preventDefault();
                this.flipCard();
                break;
            case 'ArrowLeft':
                this.prevCard();
                break;
            case 'ArrowRight':
                this.nextCard();
                break;
            case 'ArrowUp':
                this.markCard('mastered');
                break;
            case 'ArrowDown':
                this.markCard('review');
                break;
            case 's':
            case 'S':
                this.shuffleCards();
                break;
        }
    }
    
    flipCard() {
        if (this.currentMode === 'quiz' && !this.quizAnswered) return;
        
        this.isFlipped = !this.isFlipped;
        this.flashcard.classList.toggle('flipped', this.isFlipped);
    }
    
    displayCard() {
        if (this.filteredCards.length === 0) {
            this.showEmptyState();
            return;
        }
        
        const card = this.filteredCards[this.currentIndex];
        
        // Reset flip state
        this.isFlipped = false;
        this.flashcard.classList.remove('flipped');
        
        // Front of card
        this.cardTitle.textContent = card.front.title;
        this.cardVisual.innerHTML = card.front.visual;
        
        // Category badge
        const categoryText = this.getCategoryName(card.category);
        this.cardCategory.textContent = categoryText;
        this.cardCategory.className = `card-category ${card.category}`;
        this.cardCategoryBack.textContent = categoryText;
        this.cardCategoryBack.className = `card-category ${card.category}`;
        
        // Back of card
        this.cardDefinition.textContent = card.back.definition;
        
        // Details list
        if (card.back.details) {
            this.cardDetails.innerHTML = `
                <ul>
                    ${card.back.details.map(d => `<li>${d}</li>`).join('')}
                </ul>
            `;
        }
        
        // Example
        if (card.back.example) {
            this.cardExample.innerHTML = `
                <h4>📝 ${card.back.example.title}</h4>
                <p>${card.back.example.text}</p>
            `;
            this.cardExample.style.display = 'block';
        } else {
            this.cardExample.style.display = 'none';
        }
        
        // Mnemonic
        if (card.back.mnemonic) {
            this.cardMnemonic.innerHTML = `
                <h4>${card.back.mnemonic.title}</h4>
                <p>${card.back.mnemonic.text}</p>
            `;
            this.cardMnemonic.style.display = 'block';
        } else {
            this.cardMnemonic.style.display = 'none';
        }
        
        // Handle quiz mode
        if (this.currentMode === 'quiz') {
            this.setupQuiz(card);
        } else {
            this.quizOverlay.style.display = 'none';
        }
        
        // Update navigation buttons
        document.getElementById('prevBtn').disabled = this.currentIndex === 0;
        document.getElementById('nextBtn').disabled = this.currentIndex === this.filteredCards.length - 1;
        
        // Highlight mastered/review cards
        this.updateCardStatus(card.id);
        
        // Animation
        this.flashcard.style.animation = 'none';
        setTimeout(() => {
            this.flashcard.style.animation = 'cardEntrance 0.5s ease-out';
        }, 10);
    }
    
    showEmptyState() {
        this.cardTitle.textContent = 'Aucune carte';
        this.cardVisual.innerHTML = `
            <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">
                <text x="100" y="75" text-anchor="middle" fill="#64748b" font-size="40">📭</text>
                <text x="100" y="110" text-anchor="middle" fill="#64748b" font-size="12">Aucune carte dans cette catégorie</text>
            </svg>
        `;
    }
    
    getCategoryName(category) {
        const names = {
            'enantiomerie': 'Énantiomérie',
            'tautomerie': 'Tautomérie',
            'epimerie': 'Épimérie',
            'diastereoisomerie': 'Diastéréoisomérie',
            'anomerie': 'Anomérie',
            'all': 'Tous'
        };
        return names[category] || category;
    }
    
    nextCard() {
        if (this.currentIndex < this.filteredCards.length - 1) {
            this.currentIndex++;
            this.displayCard();
            this.updateProgress();
        }
    }
    
    prevCard() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.displayCard();
            this.updateProgress();
        }
    }
    
    shuffleCards() {
        // Fisher-Yates shuffle
        for (let i = this.filteredCards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.filteredCards[i], this.filteredCards[j]] = [this.filteredCards[j], this.filteredCards[i]];
        }
        this.currentIndex = 0;
        this.displayCard();
        this.updateProgress();
        
        // Visual feedback
        document.getElementById('shuffleBtn').classList.add('bounce');
        setTimeout(() => {
            document.getElementById('shuffleBtn').classList.remove('bounce');
        }, 300);
    }
    
    filterByCategory(category) {
        this.currentCategory = category;
        
        // Update active button
        document.querySelectorAll('.cat-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === category);
        });
        
        // Filter cards
        if (category === 'all') {
            this.filteredCards = [...this.cards];
        } else {
            this.filteredCards = this.cards.filter(card => 
                card.category === category || card.category === 'all'
            );
        }
        
        this.currentIndex = 0;
        this.displayCard();
        this.updateProgress();
    }
    
    switchMode(mode) {
        this.currentMode = mode;
        
        // Update active button
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.mode === mode);
        });
        
        // Show/hide quiz overlay
        if (mode === 'quiz') {
            this.setupQuiz(this.filteredCards[this.currentIndex]);
        } else {
            this.quizOverlay.style.display = 'none';
        }
        
        this.displayCard();
    }
    
    setupQuiz(card) {
        this.quizAnswered = false;
        this.quizOverlay.style.display = 'block';
        
        const quizQuestion = document.getElementById('quizQuestion');
        const quizOptions = document.getElementById('quizOptions');
        const quizFeedback = document.getElementById('quizFeedback');
        
        // Generate quiz question based on card
        quizQuestion.textContent = `Quel type d'isomérie est "${card.front.title.replace(/🎯|📋|🔀/g, '').trim()}"?`;
        
        // Options
        const options = [
            { text: '🪞 Énantiomérie', value: 'enantiomerie' },
            { text: '🔄 Tautomérie', value: 'tautomerie' },
            { text: '⭐ Épimérie', value: 'epimerie' },
            { text: '🎯 Diastéréoisomérie', value: 'diastereoisomerie' },
            { text: '🍬 Anomérie', value: 'anomerie' }
        ];
        
        // Shuffle options
        options.sort(() => Math.random() - 0.5);
        
        quizOptions.innerHTML = options.map(opt => `
            <button class="quiz-option" data-value="${opt.value}">${opt.text}</button>
        `).join('');
        
        quizFeedback.className = 'quiz-feedback';
        quizFeedback.style.display = 'none';
        
        // Add click handlers
        quizOptions.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', (e) => this.checkQuizAnswer(e, card.category));
        });
    }
    
    checkQuizAnswer(e, correctAnswer) {
        if (this.quizAnswered) return;
        this.quizAnswered = true;
        
        const selectedValue = e.target.dataset.value;
        const quizFeedback = document.getElementById('quizFeedback');
        
        // Mark all buttons
        document.querySelectorAll('.quiz-option').forEach(btn => {
            if (btn.dataset.value === correctAnswer) {
                btn.classList.add('correct');
            } else if (btn.dataset.value === selectedValue && selectedValue !== correctAnswer) {
                btn.classList.add('incorrect');
            }
        });
        
        // Show feedback
        if (selectedValue === correctAnswer || correctAnswer === 'all') {
            quizFeedback.textContent = '✅ Correct! Cliquez pour voir les détails.';
            quizFeedback.className = 'quiz-feedback show correct';
            this.markCard('mastered');
        } else {
            quizFeedback.textContent = `❌ La bonne réponse était: ${this.getCategoryName(correctAnswer)}`;
            quizFeedback.className = 'quiz-feedback show incorrect';
            this.markCard('review');
        }
    }
    
    markCard(status) {
        const card = this.filteredCards[this.currentIndex];
        if (!card) return;
        
        this.progress[card.id] = status;
        this.saveProgress();
        this.updateStats();
        this.updateCardStatus(card.id);
        
        // Visual feedback
        const btn = status === 'mastered' ? document.getElementById('gotItBtn') : document.getElementById('reviewBtn');
        btn.classList.add('bounce');
        setTimeout(() => btn.classList.remove('bounce'), 300);
        
        // Auto-advance after short delay in study mode
        if (this.currentMode === 'study') {
            setTimeout(() => this.nextCard(), 500);
        }
    }
    
    updateCardStatus(cardId) {
        const status = this.progress[cardId];
        this.flashcard.classList.remove('mastered', 'review');
        if (status) {
            this.flashcard.classList.add(status);
        }
    }
    
    updateProgress() {
        const current = this.currentIndex + 1;
        const total = this.filteredCards.length;
        const percentage = total > 0 ? (current / total) * 100 : 0;
        
        this.progressFill.style.width = `${percentage}%`;
        this.progressText.textContent = `${current} / ${total}`;
    }
    
    updateStats() {
        let mastered = 0;
        let review = 0;
        
        this.cards.forEach(card => {
            if (this.progress[card.id] === 'mastered') mastered++;
            else if (this.progress[card.id] === 'review') review++;
        });
        
        this.statMastered.textContent = mastered;
        this.statReview.textContent = review;
        this.statTotal.textContent = this.cards.length;
    }
    
    loadProgress() {
        const saved = localStorage.getItem('isomerisation-progress');
        return saved ? JSON.parse(saved) : {};
    }
    
    saveProgress() {
        localStorage.setItem('isomerisation-progress', JSON.stringify(this.progress));
    }
    
    resetProgress() {
        if (confirm('Voulez-vous vraiment réinitialiser votre progression? Toutes les cartes marquées seront effacées.')) {
            this.progress = {};
            this.saveProgress();
            this.updateStats();
            this.displayCard();
        }
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.flashcardApp = new FlashcardApp();
});

// Service Worker registration for offline support (optional enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker can be added later for offline support
        console.log('Flashcard App loaded successfully!');
    });
}
