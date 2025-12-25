const axios = require('axios');

module.exports = async function fetchRandomImage(owner, repo, category, token) {
    const url = `https://api.github.com/repos/${owner}/${repo}/contents/${category}`;

    const res = await axios.get(url, {
        timeout: 5000,
        headers: {
            'User-Agent': 'mac-wallpaper-bot',
            ...(token && { Authorization: `token ${token}` })
        }
    });

    const images = res.data.filter(f =>
        /\.(jpg|jpeg|png)$/i.test(f.name)
    );

    if (!images.length) {
        throw new Error('No images found');
    }

    return images[Math.floor(Math.random() * images.length)];
};
