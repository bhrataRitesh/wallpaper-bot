const axios = require('axios');
const BASE_URL = 'https://api.github.com';

async function githubRequest(url, token) {
    const headers = token
        ? { Authorization: `token ${token}` }
        : {};
    const res = await axios.get(url, { headers });
    return res.data;
}

// Pick random category (top-level folder)
async function getRandomCategory(owner, repo, token) {
    const url = `${BASE_URL}/repos/${owner}/${repo}/contents`;
    const contents = await githubRequest(url, token);
    const folders = contents.filter(item => item.type === 'dir');
    if (!folders.length) throw new Error('No categories found');
    return folders[Math.floor(Math.random() * folders.length)].name;
}

// Pick random image (nested inside subfolder)
async function getRandomImage(owner, repo, category, token) {
    const encodedCategory = encodeURIComponent(category);
    const categoryContents = await githubRequest(
        `${BASE_URL}/repos/${owner}/${repo}/contents/${encodedCategory}`,
        token
    );

    // Filter subfolders inside category
    const subfolders = categoryContents.filter(f => f.type === 'dir');
    if (!subfolders.length) throw new Error(`No subfolders in ${category}`);

    // Pick random subfolder
    const subfolder = subfolders[Math.floor(Math.random() * subfolders.length)];

    // List files in subfolder
    const encodedSubfolder = encodeURIComponent(subfolder.path);
    const subfolderContents = await githubRequest(
        `${BASE_URL}/repos/${owner}/${repo}/contents/${encodedSubfolder}`,
        token
    );

    // Filter images
    const images = subfolderContents.filter(f =>
        f.type === 'file' && /\.(png|jpg|jpeg|webp)$/i.test(f.name)
    );
    if (!images.length) throw new Error(`No images in ${subfolder.path}`);

    // Pick random image
    return images[Math.floor(Math.random() * images.length)];
}

module.exports = { getRandomCategory, getRandomImage };
