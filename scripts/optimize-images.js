const fs = require('fs/promises');
const path = require('path');
const https = require('https');
const sharp = require('sharp');

const QUALITY = 80;
const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'assets', 'optimized');
const SOURCE_FILES = [
  path.join(__dirname, '..', 'app', 'page.js'),
  path.join(__dirname, '..', 'app', 'about', 'page.js'),
];

const IMAGE_URL_REGEX = /https?:\/\/[^"'\s>]+\.(svg|png|jpe?g|gif)/gi;
const SIMPLEICONS_URL_REGEX = /https?:\/\/cdn\.simpleicons\.org\/[^"'\s>]+/gi;
const UNSPLASH_URL_REGEX = /https?:\/\/images\.unsplash\.com\/[^"'\s>]+/gi;

const SIMPLEICONS_FALLBACKS = {
  adobephotoshop: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/photoshop/photoshop-plain.svg',
  adobexd: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/xd/xd-plain.svg',
  adobeillustrator: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/illustrator/illustrator-plain.svg',
  canva: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/canva/canva-original.svg',
};

const DEVICON_SIMPLEICONS_FALLBACKS = {
  tailwindcss: 'https://cdn.simpleicons.org/tailwindcss',
  laravel: 'https://cdn.simpleicons.org/laravel',
  joomla: 'https://cdn.simpleicons.org/joomla',
};

const fetchBuffer = (url) =>
  new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        if (res.statusCode !== 200) {
          reject(new Error(`Failed to fetch ${url} (${res.statusCode})`));
          res.resume();
          return;
        }
        const data = [];
        res.on('data', (chunk) => data.push(chunk));
        res.on('end', () =>
          resolve({
            buffer: Buffer.concat(data),
            contentType: res.headers['content-type'] || '',
          })
        );
      })
      .on('error', reject);
  });

const getFallbackUrls = (url) => {
  const parsedUrl = new URL(url);
  const { hostname, pathname } = parsedUrl;
  const fallbacks = [];

  if (hostname === 'cdn.jsdelivr.net' && pathname.includes('/gh/devicons/devicon/')) {
    const pathIndex = pathname.indexOf('/icons/');
    if (pathIndex !== -1) {
      const iconPath = pathname.slice(pathIndex + 1);
      fallbacks.push(`https://raw.githubusercontent.com/devicons/devicon/master/${iconPath}`);
      const iconName = iconPath.split('/')[1];
      if (DEVICON_SIMPLEICONS_FALLBACKS[iconName]) {
        fallbacks.push(DEVICON_SIMPLEICONS_FALLBACKS[iconName]);
      }
    }
  }

  if (hostname === 'cdn.simpleicons.org') {
    const segments = pathname.split('/').filter(Boolean);
    if (segments.length > 0) {
      const iconName = segments[0];
      fallbacks.push(`https://cdn.simpleicons.org/${iconName}`);
      fallbacks.push(`https://cdn.simpleicons.org/${iconName}.svg`);
      if (SIMPLEICONS_FALLBACKS[iconName]) {
        fallbacks.push(SIMPLEICONS_FALLBACKS[iconName]);
      }
    }
  }

  return fallbacks;
};

const fetchWithFallbacks = async (url) => {
  const candidates = [url, ...getFallbackUrls(url)];
  let lastError = null;

  for (const candidate of candidates) {
    try {
      const payload = await fetchBuffer(candidate);
      return { ...payload, resolvedUrl: candidate };
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error(`Failed to fetch ${url}`);
};

const slugify = (value) =>
  value
    .replace(/\.[^/.]+$/, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .toLowerCase();

const buildFileName = (url, used) => {
  const parsedUrl = new URL(url);
  const { pathname, hostname } = parsedUrl;
  let base = slugify(path.basename(pathname));

  if (hostname === 'cdn.simpleicons.org') {
    const segments = pathname.split('/').filter(Boolean);
    if (segments.length > 0) {
      base = slugify(segments[0]);
    }
  }

  let name = `${base}.webp`;
  let counter = 2;
  while (used.has(name)) {
    name = `${base}-${counter}.webp`;
    counter += 1;
  }
  used.add(name);
  return name;
};

const convertToWebpAndAvif = async ({ buffer, contentType, resolvedUrl }, url, fileName) => {
  const isSvg =
    contentType.includes('svg') ||
    url.toLowerCase().endsWith('.svg') ||
    resolvedUrl.toLowerCase().endsWith('.svg');
  const pipeline = isSvg ? sharp(buffer, { density: 300 }) : sharp(buffer);
  await pipeline.webp({ quality: QUALITY }).toFile(path.join(OUTPUT_DIR, fileName));
  const avifName = fileName.replace(/\.webp$/, '.avif');
  await pipeline.avif({ quality: QUALITY }).toFile(path.join(OUTPUT_DIR, avifName));
};

const main = async () => {
  const fileContents = await Promise.all(
    SOURCE_FILES.map(async (filePath) => ({
      filePath,
      content: await fs.readFile(filePath, 'utf8'),
    }))
  );

  const urls = new Set();
  fileContents.forEach(({ content }) => {
    const matches = content.match(IMAGE_URL_REGEX) || [];
    const simpleIconsMatches = content.match(SIMPLEICONS_URL_REGEX) || [];
    const unsplashMatches = content.match(UNSPLASH_URL_REGEX) || [];
    matches
      .concat(simpleIconsMatches)
      .concat(unsplashMatches)
      .forEach((match) => urls.add(match));
  });

  if (urls.size === 0) {
    console.log('No remote images found to optimize.');
    return;
  }

  const usedNames = new Set();
  const existingFiles = await fs.readdir(OUTPUT_DIR).catch(() => []);
  existingFiles.forEach((file) => usedNames.add(file));
  const urlToLocal = new Map();

  for (const url of urls) {
    try {
      const fileName = buildFileName(url, usedNames);
      const payload = await fetchWithFallbacks(url);
      await convertToWebpAndAvif(payload, url, fileName);
      urlToLocal.set(url, `/assets/optimized/${fileName}`);
      console.log(`Converted ${url} -> ${fileName}`);
    } catch (error) {
      console.warn(`Skipping ${url}: ${error.message}`);
    }
  }

  for (const { filePath, content } of fileContents) {
    let updatedContent = content;
    urlToLocal.forEach((localPath, url) => {
      updatedContent = updatedContent.split(url).join(localPath);
    });
    if (updatedContent !== content) {
      await fs.writeFile(filePath, updatedContent, 'utf8');
      console.log(`Updated references in ${path.relative(process.cwd(), filePath)}`);
    }
  }

  console.log('Image optimization complete.');
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
