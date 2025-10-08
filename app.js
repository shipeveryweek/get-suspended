// View management
function showView(viewId) {
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    document.getElementById(viewId).classList.add('active');
}

// Suspension reasons (for variety)
const suspensionReasons = [
    "Posting",
    "Attempting to follow someone",
    "Existing on the platform",
    "Suspicious account activity (being new)",
    "Violating terms we won't specify",
    "Making Elon feel insecure",
    "Typing words",
    "Having an opinion",
    "Breathing while logged in",
    "Not being verified with $8/month"
];

function getRandomReason() {
    return suspensionReasons[Math.floor(Math.random() * suspensionReasons.length)];
}

function suspend(reason) {
    document.getElementById('suspension-reason').textContent = reason;
    showView('suspended-view');
}

// Auto-generate email from username
document.getElementById('username').addEventListener('input', (e) => {
    const username = e.target.value;
    const emailField = document.getElementById('email');
    if (username) {
        emailField.value = `${username}@thisdoesntmatter.com`;
    } else {
        emailField.value = '';
    }
});

// Sign up handler
document.getElementById('signup-btn').addEventListener('click', () => {
    const username = document.getElementById('username').value;

    if (!username) {
        alert('Please enter a username');
        return;
    }

    // Set username in feed view and banned feed view
    document.getElementById('display-username').textContent = `@${username}`;
    document.getElementById('banned-display-username').textContent = `@${username}`;

    // Show feed view
    showView('feed-view');
});

// Post button handler
document.getElementById('post-btn').addEventListener('click', () => {
    const postText = document.getElementById('post-text').value;

    if (!postText.trim()) {
        // Even trying to post nothing gets you suspended
        suspend("Attempting to post (content irrelevant)");
    } else {
        suspend("Posting");
    }
});

// Follow buttons handler
document.querySelectorAll('.btn-follow').forEach(button => {
    button.addEventListener('click', (e) => {
        const username = e.target.getAttribute('data-user');
        if (username === 'shipeveryweek') {
            // Actually link to follow on X
            window.open('https://x.com/shipeveryweek', '_blank');
        } else {
            suspend(`Attempting to follow @${username}`);
        }
    });
});

// Appeal button (does literally nothing)
document.getElementById('appeal-btn').addEventListener('click', () => {
    // Nothing happens
});

// Try Again button - shows banned feed view
document.getElementById('restart-btn').addEventListener('click', () => {
    showView('banned-feed-view');
});

// Allow Enter key to submit signup
document.getElementById('password').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('signup-btn').click();
    }
});

// Allow Ctrl+Enter to post
document.getElementById('post-text').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        document.getElementById('post-btn').click();
    }
});

// Banned feed interactions
document.getElementById('banned-post-btn').addEventListener('click', () => {
    alert('Unable to post. Your account is suspended.');
});

document.querySelectorAll('.btn-follow-banned').forEach(button => {
    button.addEventListener('click', (e) => {
        const username = e.target.getAttribute('data-user');
        if (username === 'shipeveryweek') {
            // Actually link to follow on X
            window.open('https://x.com/shipeveryweek', '_blank');
        } else {
            alert(`Unable to follow @${username}. Your account is suspended.`);
        }
    });
});
