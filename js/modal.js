const CustomModal = {
    
    // Show a simple alert
    showAlert(message, type = 'info', callback = null) {
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        
        const titles = {
            success: 'Success!',
            error: 'Oops!',
            warning: 'Warning!',
            info: 'Notice'
        };
        
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        
        overlay.innerHTML = `
            <div class="custom-modal ${type}">
                <div class="modal-icon">${icons[type]}</div>
                <div class="modal-title">${titles[type]}</div>
                <div class="modal-message">${message}</div>
                <div class="modal-buttons">
                    <button class="modal-btn modal-btn-primary" id="modal-ok-btn">OK</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(overlay);
        
        // Add sound effect
        if (typeof SoundSystem !== 'undefined') {
            SoundSystem.init();
            if (type === 'success') {
                SoundSystem.success();
            } else if (type === 'error') {
                SoundSystem.error();
            } else {
                SoundSystem.click();
            }
        }
        
        // Close handler
        const closeModal = () => {
            overlay.style.opacity = '0';
            overlay.style.transition = 'opacity 0.3s ease';
            setTimeout(() => {
                if (overlay.parentNode) {
                    document.body.removeChild(overlay);
                }
                if (callback) callback();
            }, 300);
        };
        
        // Click button to close
        document.getElementById('modal-ok-btn').addEventListener('click', closeModal);
        
        // Click overlay to close
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                closeModal();
            }
        });
        
        // Press Escape to close
        const escHandler = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escHandler);
            }
        };
        document.addEventListener('keydown', escHandler);
    },
    
    // Show confirmation dialog
    showConfirm(message, onConfirm, onCancel = null) {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        
        overlay.innerHTML = `
            <div class="custom-modal warning">
                <div class="modal-icon">⚠️</div>
                <div class="modal-title">Are you sure?</div>
                <div class="modal-message">${message}</div>
                <div class="modal-buttons">
                    <button class="modal-btn modal-btn-secondary" id="modal-cancel-btn">Cancel</button>
                    <button class="modal-btn modal-btn-primary" id="modal-confirm-btn">Confirm</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(overlay);
        
        if (typeof SoundSystem !== 'undefined') {
            SoundSystem.init();
            SoundSystem.click();
        }
        
        const closeModal = () => {
            overlay.style.opacity = '0';
            overlay.style.transition = 'opacity 0.3s ease';
            setTimeout(() => {
                if (overlay.parentNode) {
                    document.body.removeChild(overlay);
                }
            }, 300);
        };
        
        document.getElementById('modal-confirm-btn').addEventListener('click', () => {
            closeModal();
            if (onConfirm) onConfirm();
        });
        
        document.getElementById('modal-cancel-btn').addEventListener('click', () => {
            closeModal();
            if (onCancel) onCancel();
        });
        
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                closeModal();
                if (onCancel) onCancel();
            }
        });
        
        const escHandler = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                if (onCancel) onCancel();
                document.removeEventListener('keydown', escHandler);
            }
        };
        document.addEventListener('keydown', escHandler);
    },
    
    // Show victory modal with confetti
    showVictory(title, message, callback = null) {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        
        overlay.innerHTML = `
            <div class="custom-modal success">
                <div class="modal-icon">🏆</div>
                <div class="modal-title">${title}</div>
                <div class="modal-message">${message}</div>
                <div class="modal-buttons">
                    <button class="modal-btn modal-btn-primary" id="modal-ok-btn">Awesome!</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(overlay);
        
        // Add confetti effect
        this.createConfetti();
        
        if (typeof SoundSystem !== 'undefined') {
            SoundSystem.init();
            SoundSystem.victory();
        }
        
        const closeModal = () => {
            overlay.style.opacity = '0';
            overlay.style.transition = 'opacity 0.3s ease';
            setTimeout(() => {
                if (overlay.parentNode) {
                    document.body.removeChild(overlay);
                }
                if (callback) callback();
            }, 300);
        };
        
        document.getElementById('modal-ok-btn').addEventListener('click', closeModal);
        
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                closeModal();
            }
        });
        
        const escHandler = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escHandler);
            }
        };
        document.addEventListener('keydown', escHandler);
    },
    
    // Create confetti animation
    createConfetti() {
        const container = document.createElement('div');
        container.className = 'confetti-container';
        document.body.appendChild(container);
        
        const colors = ['#00ffcc', '#ff00cc', '#ffaa00', '#00b3ff', '#ff4444', '#44ff44', '#ffff00', '#ff8800'];
        
        for (let i = 0; i < 100; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.left = Math.random() * 100 + '%';
            piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            piece.style.animationDelay = Math.random() * 2 + 's';
            piece.style.animationDuration = (Math.random() * 2 + 2) + 's';
            container.appendChild(piece);
        }
        
        // Remove confetti after animation
        setTimeout(() => {
            if (container.parentNode) {
                document.body.removeChild(container);
            }
        }, 4000);
    },
    
    // Show game over modal
    showGameOver(gameName, score, moves, time, callback = null) {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        
        let statsHtml = '';
        if (moves !== undefined) {
            statsHtml += `<div style="margin: 5px 0;">🎯 Moves: <span class="highlight">${moves}</span></div>`;
        }
        if (time !== undefined) {
            statsHtml += `<div style="margin: 5px 0;">⏱️ Time: <span class="highlight">${time}s</span></div>`;
        }
        
        overlay.innerHTML = `
            <div class="custom-modal success">
                <div class="modal-icon">🎉</div>
                <div class="modal-title">${gameName} Complete!</div>
                <div class="modal-message">
                    <div style="font-size: 20px; margin-bottom: 10px;">Your Score: <span class="highlight" style="font-size: 28px;">${score}</span></div>
                    ${statsHtml}
                </div>
                <div class="modal-buttons">
                    <button class="modal-btn modal-btn-secondary" id="modal-replay-btn">🔄 Play Again</button>
                    <button class="modal-btn modal-btn-primary" id="modal-ok-btn">👍 OK</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(overlay);
        
        if (typeof SoundSystem !== 'undefined') {
            SoundSystem.init();
            SoundSystem.victory();
        }
        
        const closeModal = (replay = false) => {
            overlay.style.opacity = '0';
            overlay.style.transition = 'opacity 0.3s ease';
            setTimeout(() => {
                if (overlay.parentNode) {
                    document.body.removeChild(overlay);
                }
                if (callback) callback(replay);
            }, 300);
        };
        
        document.getElementById('modal-ok-btn').addEventListener('click', () => closeModal(false));
        document.getElementById('modal-replay-btn').addEventListener('click', () => closeModal(true));
        
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                closeModal(false);
            }
        });
        
        const escHandler = (e) => {
            if (e.key === 'Escape') {
                closeModal(false);
                document.removeEventListener('keydown', escHandler);
            }
        };
        document.addEventListener('keydown', escHandler);
    }
};

const originalAlert = window.alert;
window.alert = function(message) {
    CustomModal.showAlert(message, 'info');
};