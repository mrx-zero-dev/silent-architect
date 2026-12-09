const https = require('https');
const fs = require('fs');
const path = require('path');

const prompt = process.argv[2] || 'modern minimalist website hero background';
const outputPath = process.argv[3] || 'generated-image.jpg';

const dir = path.dirname(outputPath);
if (dir && dir !== '.' && !fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

const encodedPrompt = encodeURIComponent(prompt);
const baseUrl = 'https://image.pollinations.ai' + '/prompt/';
const url = baseUrl + encodedPrompt + '?width=1024&height=768&nologo=true';

function downloadImage(imageUrl) {
  https.get(imageUrl, (res) => {
    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
      return downloadImage(res.headers.location);
    }
    const fileStream = fs.createWriteStream(outputPath);
    res.pipe(fileStream);
    fileStream.on('finish', () => {
      fileStream.close();
      console.log(`✅ AI Image saved successfully to: ${outputPath}`);
    });
  }).on('error', (err) => {
    console.error('❌ Error generating image:', err.message);
  });
}

console.log(`🎨 Generating free AI image for: "${prompt}"...`);
downloadImage(url);
