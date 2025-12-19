// 1. Inject the HTML for the overlay
const overlay = document.createElement('div');
overlay.id = 'souls-overlay';
overlay.innerHTML = `
    <div id="souls-text-container">
        <div id="souls-banner"></div>
        <h1 id="souls-text">EMAIL SENT</h1>
    </div>
`;
document.body.appendChild(overlay);

const banner = document.getElementById('souls-banner');
const text = document.getElementById('souls-text');

// 2. Setup Audio (Must match the filename in your folder)
const victorySound = new Audio(chrome.runtime.getURL("victory.mp3"));

function triggerVictory() {
    // RESET: Remove animation classes first
    banner.classList.remove('souls-animate-banner');
    text.classList.remove('souls-animate-text');
    
    // REFLOW: This line forces the browser to realize the classes are gone
    void banner.offsetWidth; 
    
    // PLAY: Add classes back to start animation
    overlay.style.opacity = '1';
    banner.classList.add('souls-animate-banner');
    text.classList.add('souls-animate-text');

    // AUDIO: Play the sound
    victorySound.currentTime = 0; // Reset sound to start
    victorySound.play().catch(e => console.log("Audio blocked:", e));

    // CLEANUP: Hide overlay after animation (4 seconds)
    setTimeout(() => {
        overlay.style.opacity = '0';
    }, 4000);
}

// 3. Listen for clicks on the "Send" button
document.addEventListener('click', (e) => {
    // Look for any button that might be a Send button
    const target = e.target.closest('[role="button"], button');
    
    if (target) {
        // Check if the button text contains "Send"
        // OR if the tooltip (aria-label/title) contains "Send"
        const label = target.innerText || target.getAttribute('aria-label') || "";
        
        // Gmail's main send button usually has "Send" text or aria-label
        if (label.includes('Send') && !label.includes('Schedule')) {
            triggerVictory();
        }
    }
});

// 4. Listen for Ctrl+Enter / Cmd+Enter shortcut
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        // Check if we are inside a compose box
        if (document.activeElement.getAttribute('role') === 'textbox') {
            triggerVictory();
        }
    }
});