import { siteContent } from '../letterConfig';

// Automatically imports EVERY image, video, or audio file dropped into the top-level /photos folder!
const imageModules = import.meta.glob(
  '/photos/**/*.{jpg,jpeg,png,webp,gif,avif,JPG,JPEG,PNG,WEBP,GIF,AVIF}',
  { eager: true, import: 'default' }
);

const videoModules = import.meta.glob(
  '/photos/**/*.{mp4,mov,webm,MP4,MOV,WEBM}',
  { eager: true, import: 'default' }
);

const audioModules = import.meta.glob(
  '/photos/**/*.{mp3,m4a,wav,ogg,MP3,M4A,WAV,OGG}',
  { eager: true, import: 'default' }
);

/**
 * Derives a sweet human-readable caption from a filename unless it's a camera default
 * like IMG_1234, DSC001, WhatsApp Image..., UUID, or timestamp.
 */
function captionFromFilename(filename, index) {
  const { customCaptions = {}, defaultCaptions = [] } = siteContent.gallery;

  if (customCaptions[filename]) {
    return customCaptions[filename];
  }

  const base = filename.replace(/\.[^.]+$/, '').trim();
  if (customCaptions[base]) {
    return customCaptions[base];
  }

  // Detect generic camera / phone / messenger filenames
  const isGenericCameraName =
    /^(img|dsc|dcim|pxl|pic|photo|image|vid|mov|screenshot|whatsapp|snapchat|signal|telegram|untitled|fullsizerender|[0-9a-f]{8}-[0-9a-f]{4})[\s_-]*\d*/i.test(
      base
    ) || /^[\d\s_.-]+$/.test(base);

  if (!isGenericCameraName) {
    // Strip leading ordering prefixes like "01 - " or "02_"
    const cleaned = base.replace(/^\d+[\s_.-]+/, '').replace(/[_-]+/g, ' ').trim();
    if (cleaned.length >= 2) {
      return cleaned;
    }
  }

  return defaultCaptions[index % defaultCaptions.length] || 'Forever my Bunny ♥';
}

export function getLoadedPhotos() {
  const combinedEntries = [
    ...Object.entries(imageModules).map(([path, url]) => ({
      path,
      url,
      type: 'image',
    })),
    ...Object.entries(videoModules).map(([path, url]) => ({
      path,
      url,
      type: 'video',
    })),
  ];

  // Natural sort by path so 1.jpg, 2.jpg, 10.jpg or 01-..., 02-... order intuitively
  combinedEntries.sort((a, b) =>
    a.path.localeCompare(b.path, undefined, { numeric: true, sensitivity: 'base' })
  );

  return combinedEntries.map((item, index) => {
    const filename = item.path.split('/').pop() || `memory-${index + 1}`;
    const isCover = /^cover\./i.test(filename) || index === 0;
    return {
      id: item.path,
      filename,
      src: item.url,
      type: item.type,
      isCover,
      caption: captionFromFilename(filename, index),
      index,
    };
  });
}

export function getCustomAudioTrack() {
  const tracks = Object.entries(audioModules).sort((a, b) =>
    a[0].localeCompare(b[0], undefined, { numeric: true, sensitivity: 'base' })
  );
  return tracks.length > 0 ? tracks[0][1] : null;
}
