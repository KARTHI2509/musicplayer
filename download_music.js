import https from 'https';
import fs from 'fs';
import path from 'path';

const files = [
  {
    url: 'https://raw.githubusercontent.com/btahir/open-lofi/main/music/chillhop/1.mp3',
    dest: 'public/song-1.mp3'
  },
  {
    url: 'https://raw.githubusercontent.com/btahir/open-lofi/main/music/chillhop/2.mp3',
    dest: 'public/song-2.mp3'
  },
  {
    url: 'https://raw.githubusercontent.com/btahir/open-lofi/main/music/chillhop/3.mp3',
    dest: 'public/song-3.mp3'
  },
  {
    url: 'https://raw.githubusercontent.com/btahir/open-lofi/main/music/chillhop/4.mp3',
    dest: 'public/song-4.mp3'
  }
];

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    // Set proper user agent to prevent blocks
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    };

    https.get(url, options, (res) => {
      if (res.statusCode === 302 || res.statusCode === 301) {
        // Handle redirect
        download(res.headers.location, dest).then(resolve).catch(reject);
        return;
      }

      if (res.statusCode !== 200) {
        reject(new Error(`Failed to get '${url}' (${res.statusCode})`));
        return;
      }

      const file = fs.createWriteStream(dest);
      res.pipe(file);

      file.on('finish', () => {
        file.close();
        console.log(`Downloaded ${dest} successfully.`);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {}); // delete partial file on error
      reject(err);
    });
  });
};

const run = async () => {
  // Ensure public directory exists
  if (!fs.existsSync('public')) {
    fs.mkdirSync('public');
  }

  for (const file of files) {
    try {
      console.log(`Starting download of ${file.url}...`);
      await download(file.url, file.dest);
    } catch (err) {
      console.error(`Error downloading ${file.url}:`, err.message);
    }
  }
};

run();
