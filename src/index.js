const fs = require('fs-extra');
const config = require('./config');
const { getRandomCategory, getRandomImage } = require('./githubApi');
const downloadImage = require('./downloadImage');
const setWallpaper = require('./setWallpaper');

async function updateWallpaper() {
    try {
        const category = await getRandomCategory(
            config.OWNER,
            config.REPO,
            config.GITHUB_TOKEN
        );

        console.log('Selected category:', category);

        const image = await getRandomImage(
            config.OWNER,
            config.REPO,
            category,
            config.GITHUB_TOKEN
        );

        const timestamp = Date.now();
        const finalPath = `/tmp/mac-wallpaper-${timestamp}.jpg`;
        const tempNew = `${finalPath}.new`;

        await downloadImage(image.download_url, tempNew);
        await fs.move(tempNew, finalPath);

        setWallpaper(finalPath);

        if (config.IMAGE_PATH && await fs.pathExists(config.IMAGE_PATH)) {
            await fs.remove(config.IMAGE_PATH);
        }

        config.IMAGE_PATH = finalPath;

        await fs.writeJson(config.META_PATH, {
            category,
            image: image.path,
            updatedAt: new Date().toISOString()
        });

        console.log(`Wallpaper updated → ${category}/${image.name}`);
    } catch (err) {
        console.log('Failed / offline → keeping current wallpaper');
    }
}

(async () => {
    if (await fs.pathExists(config.IMAGE_PATH)) {
        setWallpaper(config.IMAGE_PATH);
    }

    updateWallpaper();
    setInterval(updateWallpaper, config.INTERVAL);
})();
