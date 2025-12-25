require('dotenv/config');

module.exports = {
    OWNER: 'SleepyCatHey',
    REPO: 'CozyPixels',

    INTERVAL: 10000,

    IMAGE_PATH: '/tmp/mac-wallpaper.jpg',
    META_PATH: '/tmp/mac-wallpaper.json',

    GITHUB_TOKEN: process.env.GITHUB_TOKEN || null
};
