export function getOptimizedImageUrl(url, options = {}) {
  const { width = 400, height = 400, quality = 'auto' } = options

  if (!url || !url.includes('cloudinary')) {
    return url
  }

  return url.replace('/upload/', `/upload/w_${width},h_${height},c_fill,q_${quality}/`)
}
