const fs = require('fs-extra');
const config = require('./config');
const { getRandomImage } = require('./githubApi');
const downloadImage = require('./downloadImage');
// const setWallpaper = require('./setWallpaper'); // ❌ not needed for test

(async () => {
    try {
        console.log('🔍 Testing GitHub image fetch...\n');

        const image = await getRandomImage(
            config.OWNER,
            config.REPO,
            config.CATEGORY,
            config.GITHUB_TOKEN
        );

        // ✅ Log image info returned from GitHub
        console.log('✅ Image fetched successfully from GitHub');
        console.log('📂 Image path:', image.path);
        console.log('🌐 Download URL:', image.download_url);
        console.log('📄 File name:', image.name);

        // OPTIONAL: download to verify URL works
        const testPath = '/tmp/github-test-image.jpg';
        await downloadImage(image.download_url, testPath);
        console.log('⬇️ Image downloaded at:', testPath);

        console.log('\n🎉 TEST PASSED — exiting program');
        process.exit(0);

    } catch (err) {
        console.error('\n❌ TEST FAILED');
        console.error(err.message);
        process.exit(1);
    }
})();
