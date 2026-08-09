import heic2any from 'heic2any';

// Helper inline SVG builder avatar generator for fallback
function createFallbackSvg(seed, bg = "#0C613A", text = "BUILDER") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
    <rect width="400" height="400" fill="${bg}"/>
    <circle cx="200" cy="200" r="130" fill="#FAF8E7"/>
    <rect x="120" y="150" width="160" height="50" rx="10" fill="#111111"/>
    <rect x="130" y="160" width="60" height="30" fill="#FF007A"/>
    <rect x="210" y="160" width="60" height="30" fill="#FFDE00"/>
    <path d="M 160 240 Q 200 270 240 240" stroke="#111111" stroke-width="10" fill="none"/>
    <rect x="90" y="320" width="220" height="40" rx="8" fill="#111111"/>
    <text x="200" y="346" font-family="monospace" font-weight="700" font-size="18" fill="#FFDE00" text-anchor="middle">${text}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// User-specified aesthetic developer avatar endpoints
export const SAMPLE_AVATARS = [
  {
    id: 'notion-builder',
    label: 'Notionist',
    name: 'Aarav Sharma',
    handle: '@notionist_dev',
    role: 'Fullstack Dev',
    url: 'https://api.dicebear.com/10.x/notionists/svg?seed=GoaHacker2026'
  },
  {
    id: 'boring-beam',
    label: 'Custom Palette',
    name: 'Priya Patel',
    handle: '@beam_builder',
    role: 'AI & Autonomous Agents',
    url: 'https://api.dicebear.com/9.x/shapes/svg?seed=CustomBuilder'
  },
  {
    id: 'open-peeps',
    label: 'Hand Drawn',
    name: 'Rohan D\'Souza',
    handle: '@peeps_coder',
    role: 'Rust & Systems',
    url: 'https://api.dicebear.com/10.x/open-peeps/svg?seed=TropicalCoder'
  },
  {
    id: 'micah-vector',
    label: 'Sleek Vector',
    name: 'Vikram Singh',
    handle: '@micah_vector',
    role: 'Smart Contracts',
    url: 'https://api.dicebear.com/10.x/micah/svg?seed=DeveloperVibe'
  }
];

/**
 * Loads an image from File object or URL string into HTMLImageElement.
 * Features proper HTML5 Canvas CORS handling ('anonymous') and Blob/Inline SVG fallback.
 */
export async function loadImageFromFileOrUrl(fileOrUrl, onProgress) {
  if (typeof fileOrUrl === 'string') {
    return new Promise((resolve) => {
      // 1. Try direct loading with CORS crossOrigin anonymous
      const img = new Image();
      img.crossOrigin = 'anonymous';

      img.onload = () => resolve(img);
      
      img.onerror = () => {
        // 2. Fallback fetch via Blob / Object URL
        fetch(fileOrUrl)
          .then(res => {
            if (!res.ok) throw new Error("HTTP error " + res.status);
            return res.blob();
          })
          .then(blob => {
            const objectUrl = URL.createObjectURL(blob);
            const fallbackImg = new Image();
            fallbackImg.onload = () => {
              URL.revokeObjectURL(objectUrl);
              resolve(fallbackImg);
            };
            fallbackImg.onerror = () => {
              URL.revokeObjectURL(objectUrl);
              loadInlineFallback();
            };
            fallbackImg.src = objectUrl;
          })
          .catch(() => loadInlineFallback());
      };

      function loadInlineFallback() {
        const fallbackSrc = createFallbackSvg("fallback", "#0C613A", "GOA BUILDER");
        const fbImg = new Image();
        fbImg.onload = () => resolve(fbImg);
        fbImg.src = fallbackSrc;
      }

      img.src = fileOrUrl;
    });
  }

  const file = fileOrUrl;
  let imageBlob = file;

  // Check if file is HEIC / HEIF
  const isHeic = file.name.toLowerCase().endsWith('.heic') || file.name.toLowerCase().endsWith('.heif') || file.type === 'image/heic' || file.type === 'image/heif';

  if (isHeic) {
    if (onProgress) onProgress("Converting iPhone HEIC image...");
    try {
      const converted = await heic2any({
        blob: file,
        toType: "image/jpeg",
        quality: 0.9
      });
      imageBlob = Array.isArray(converted) ? converted[0] : converted;
    } catch (err) {
      console.warn("HEIC conversion warning, fallback to direct load:", err);
    }
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = (err) => reject(err);
      img.src = e.target.result;
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(imageBlob);
  });
}
