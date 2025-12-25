const { exec } = require('child_process');

module.exports = function setWallpaper(path) {
    const script = `
    tell application "System Events"
      set picture of every desktop to POSIX file "${path}"
    end tell
  `;
    exec(`osascript -e '${script}'`);
};
