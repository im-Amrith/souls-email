# Dark Souls Gmail Extension

This is a Chrome Extension that brings the satisfaction of a Dark Souls victory to your inbox. Whenever you send an email on Gmail, it displays a "EMAIL SENT" victory screen overlay accompanied by a sound effect.

## Features

- **Victory Overlay**: Displays a "EMAIL SENT" message in the style of the "VICTORY ACHIEVED" / "YOU DEFEATED" screen from Dark Souls.
- **Sound Effect**: Plays a victory sound (`victory.mp3`) upon sending.
- **Non-intrusive**: The overlay fades out automatically after 4 seconds.

## Installation

1. **Clone or Download** this repository to a folder on your computer.
2. **Add the Audio File**:
   - Ensure you have a file named `victory.mp3` in the root of the folder. (This file is required for the sound effect but might not be included in the source code if it's copyrighted).
3. **Open Chrome Extensions**:
   - Navigate to `chrome://extensions/` in your Chrome browser.
4. **Enable Developer Mode**:
   - Toggle the switch in the top right corner to "ON".
5. **Load Unpacked**:
   - Click the "Load unpacked" button in the top left.
   - Select the folder containing these files (`manifest.json`, `content.js`, etc.).

## Usage

1. Open [Gmail](https://mail.google.com/).
2. Compose a new email.
3. Click the **Send** button.
4. Enjoy your victory!

## File Structure

- `manifest.json`: The extension configuration file (Manifest V3).
- `content.js`: The script that runs on Gmail pages. It handles the click detection, HTML injection, and audio playback.
- `styles.css`: Contains the CSS for the Dark Souls-style overlay, banner, and text animations.
- `victory.mp3`: (Required) The audio file played when an email is sent.

## Permissions

- `https://mail.google.com/*`: The extension only runs on Gmail.
