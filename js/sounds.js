// Sound System for Fun City Games
// Uses Web Audio API

const SoundSystem = {
    audioContext: null,
    
    // Initialize audio context
    init() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        // Resume if suspended (browser policy)
        if (this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
    },
    
    // Helper function to create a simple tone
    playTone(frequency, duration, type = 'sine', volume = 0.3) {
        if (!this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    },
    
    // Play a sound effect with multiple tones
    playNotes(notes, type = 'sine', volume = 0.3) {
        if (!this.audioContext) return;
        
        notes.forEach((note, index) => {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.type = type;
            oscillator.frequency.setValueAtTime(note.frequency, this.audioContext.currentTime + note.start);
            
            gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime + note.start);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + note.start + note.duration);
            
            oscillator.start(this.audioContext.currentTime + note.start);
            oscillator.stop(this.audioContext.currentTime + note.start + note.duration);
        });
    },
    
    // GAME SOUND EFFECTS
    
    // Click sound
    click() {
        this.playTone(800, 0.1, 'square', 0.1);
    },
    
    // Button hover sound
    hover() {
        this.playTone(600, 0.05, 'sine', 0.05);
    },
    
    // Success sound (correct guess, win round, match pair)
    success() {
        this.playNotes([
            { frequency: 523, start: 0, duration: 0.15 },    // C5
            { frequency: 659, start: 0.15, duration: 0.15 },  // E5
            { frequency: 784, start: 0.3, duration: 0.3 }     // G5
        ], 'sine', 0.2);
    },
    
    // Error sound (wrong guess, lose round)
    error() {
        this.playNotes([
            { frequency: 300, start: 0, duration: 0.2 },
            { frequency: 200, start: 0.2, duration: 0.3 }
        ], 'sawtooth', 0.1);
    },
    
    // Tie sound (RPS draw)
    tie() {
        this.playTone(440, 0.3, 'triangle', 0.15);
    },
    
    // Game over / Victory sound
    victory() {
        this.playNotes([
            { frequency: 523, start: 0, duration: 0.15 },
            { frequency: 659, start: 0.15, duration: 0.15 },
            { frequency: 784, start: 0.3, duration: 0.15 },
            { frequency: 1047, start: 0.45, duration: 0.4 }
        ], 'sine', 0.25);
    },
    
    // Card flip sound (Memory game)
    cardFlip() {
        this.playTone(500, 0.08, 'sine', 0.1);
        setTimeout(() => this.playTone(700, 0.08, 'sine', 0.08), 50);
    },
    
    // Card match sound
    cardMatch() {
        this.playNotes([
            { frequency: 600, start: 0, duration: 0.1 },
            { frequency: 800, start: 0.1, duration: 0.2 }
        ], 'sine', 0.15);
    },
    
    // Card mismatch sound
    cardMismatch() {
        this.playTone(250, 0.2, 'triangle', 0.1);
    },
    
    // Number input sound
    numberInput() {
        this.playTone(400, 0.05, 'sine', 0.05);
    },
    
    // Reset game sound
    reset() {
        this.playTone(300, 0.3, 'sine', 0.1);
    },
    
    // Score up sound
    scoreUp() {
        this.playTone(880, 0.15, 'sine', 0.15);
    },
    
    // Countdown tick
    tick() {
        this.playTone(1000, 0.05, 'square', 0.05);
    }
};

// Initialize sound on first user interaction
document.addEventListener('click', function initSound() {
    SoundSystem.init();
    document.removeEventListener('click', initSound);
});