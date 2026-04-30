// Global State
let currentUser = localStorage.getItem('currentUser');

document.addEventListener('DOMContentLoaded', () => {
    updateUI();
    setActiveLink();
    setupMobileMenu();
});

function updateUI() {
    const triggerText = document.getElementById('trigger-text');
    const dropdown = document.getElementById('dropdown');
    if (!dropdown) return;

    if (currentUser) {
        triggerText.textContent = currentUser;
        dropdown.innerHTML = `
            <a href="profile.html">👤 My Profile</a>
            <a href="#" onclick="logout()">🚪 Logout</a>
        `;
    } else {
        triggerText.textContent = 'Account';
        dropdown.innerHTML = `
            <a href="login.html">🔑 Login</a>
            <a href="login.html" onclick="localStorage.setItem('tab',1)">📝 Register</a>
        `;
    }
    
    refreshLeaderboardIfNeeded();
}

function toggleDropdown() {
    document.getElementById('dropdown').classList.toggle('show');
}

// Mobile Menu Functions
function setupMobileMenu() {
    const header = document.querySelector('header');
    if (!header) return;
    
    const headerLeft = header.querySelector('.header-left');
    if (!headerLeft) return;
    
    if (!document.querySelector('.mobile-menu-toggle')) {
        const menuToggle = document.createElement('button');
        menuToggle.className = 'mobile-menu-toggle';
        menuToggle.innerHTML = '☰';
        menuToggle.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleSidebar();
        };
        headerLeft.insertBefore(menuToggle, headerLeft.firstChild);
    }

    const container = document.querySelector('.container');
    if (container && !document.querySelector('.sidebar-overlay')) {
        const overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        overlay.onclick = closeSidebar;
        container.appendChild(overlay);
    }
}

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    
    if (!sidebar) return;
    
    sidebar.classList.toggle('active');
    
    if (overlay) {
        overlay.classList.toggle('active');
    }
    
    if (menuToggle) {
        menuToggle.innerHTML = sidebar.classList.contains('active') ? '✕' : '☰';
    }
}

function closeSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    
    if (sidebar) {
        sidebar.classList.remove('active');
    }
    
    if (overlay) {
        overlay.classList.remove('active');
    }
    
    if (menuToggle) {
        menuToggle.innerHTML = '☰';
    }
}

document.addEventListener('click', function(e) {
    if (e.target.closest('.sidebar a')) {
        setTimeout(closeSidebar, 200);
    }
});

window.onclick = (e) => {
    if (!e.target.closest('.profile-trigger')) {
        const d = document.getElementById('dropdown');
        if (d) d.classList.remove('show');
    }
};

let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (window.innerWidth > 768) {
            closeSidebar();
        }
    }, 250);
});

// Auth Functions
function showTab(idx) {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const lTab = document.getElementById('l-tab');
    const sTab = document.getElementById('s-tab');
    
    if (loginForm) loginForm.style.display = idx === 0 ? 'block' : 'none';
    if (signupForm) signupForm.style.display = idx === 1 ? 'block' : 'none';
    if (lTab) lTab.classList.toggle('active', idx === 0);
    if (sTab) sTab.classList.toggle('active', idx === 1);
}

function performSignup() {
    const u = document.getElementById('signup-username').value.trim();
    const p = document.getElementById('signup-password').value;
    if (!u || !p) {
        if (typeof CustomModal !== 'undefined') {
            CustomModal.showAlert('All fields are required! Please fill in <span class="highlight">both</span> username and password.', 'warning');
        } else {
            alert("Fields cannot be empty!");
        }
        return;
    }

    let users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.some(user => user.username === u)) {
        if (typeof CustomModal !== 'undefined') {
            CustomModal.showAlert('Username <span class="highlight">' + u + '</span> already exists! Please choose a different username.', 'error');
        } else {
            alert("Username exists!");
        }
        return;
    }

    users.push({ username: u, password: p, scores: { rps: 0, memory: 0, guess: 0 }, history: [] });
    localStorage.setItem('users', JSON.stringify(users));
    
    if (typeof CustomModal !== 'undefined') {
        CustomModal.showAlert('🎉 Account created successfully!<br>Welcome to Fun City, <span class="highlight">' + u + '</span>!<br>You can now login and start playing.', 'success', function() {
            showTab(0);
        });
    } else {
        alert("Account Created!");
        showTab(0);
    }
}

function performLogin() {
    const u = document.getElementById('login-username').value.trim();
    const p = document.getElementById('login-password').value;
    let users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(user => user.username === u && user.password === p);

    if (user) {
        localStorage.setItem('currentUser', u);
        window.location.href = 'index.html';
    } else {
        if (typeof CustomModal !== 'undefined') {
            CustomModal.showAlert('Invalid username or password! Please <span class="highlight-pink">try again</span>.', 'error');
        } else {
            alert("Invalid Credentials!");
        }
    }
}

function logout() {
    // Check if CustomModal is available
    if (typeof CustomModal !== 'undefined') {
        CustomModal.showConfirm(
            'Are you sure you want to <span class="highlight-pink">logout</span>?<br>Your game progress will be saved.',
            function() {
                // User confirmed logout
                localStorage.removeItem('currentUser');
                window.location.href = 'index.html';
            },
            function() {
                // User cancelled - do nothing
            }
        );
    } else {
        // Fallback to native confirm if CustomModal is not loaded
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('currentUser');
            window.location.href = 'index.html';
        }
    }
}

// Scoring Logic
function saveScore(game, score) {
    if (!currentUser) return;
    let users = JSON.parse(localStorage.getItem('users')) || [];
    const idx = users.findIndex(u => u.username === currentUser);
    
    if (idx !== -1) {
        if (score > (users[idx].scores[game] || 0)) {
            users[idx].scores[game] = score;
        }
        users[idx].history.push({ game, score, date: new Date().toLocaleDateString() });
        localStorage.setItem('users', JSON.stringify(users));
    }
}

function refreshLeaderboardIfNeeded() {
    if (window.location.pathname.includes('leaderboard.html')) {
        if (typeof showLeaderboard === 'function') {
            showLeaderboard();
        }
    }
}

function setActiveLink() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll('.sidebar a').forEach(a => {
        if (a.getAttribute('href') === path) a.classList.add('active');
    });
}