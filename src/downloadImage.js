const axios = require('axios');
const fs = require('fs');

module.exports = async function downloadImage(url, dest) {
    const res = await axios({
        url,
        responseType: 'stream',
        timeout: 10000
    });

    return new Promise((resolve, reject) => {
        const stream = fs.createWriteStream(dest);
        res.data.pipe(stream);
        stream.on('finish', resolve);
        stream.on('error', reject);
    });
};
