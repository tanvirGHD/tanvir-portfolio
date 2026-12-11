export function localImageKey(type, id, field) {
  return `portfolio-local-image:${type}:${id || 'new'}:${field}`;
}

export function readLocalImage(type, id, field) {
  if (typeof window === 'undefined') return '';
  try { return localStorage.getItem(localImageKey(type, id, field)) || ''; }
  catch { return ''; }
}

export function saveLocalImage(type, id, field, file) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve('');
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Image could not be read'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const max = 1400;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const result = canvas.toDataURL('image/webp', 0.82);
        try {
          localStorage.setItem(localImageKey(type, id, field), result);
          resolve(result);
        } catch {
          reject(new Error('Browser storage is full'));
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
