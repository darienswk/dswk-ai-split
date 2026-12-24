// Returns a full http(s) URL, or null if the text isn't a usable link.
export function parseLink(text) {
  const withScheme = /^[a-z][a-z\d+.-]*:/i.test(text) ? text : `https://${text}`
  try {
    const url = new URL(withScheme)
    const isWeb = url.protocol === 'https:' || url.protocol === 'http:'
    return isWeb && url.hostname.includes('.') ? url.href : null
  } catch {
    return null
  }
}

export const linkLabel = (link) => new URL(link).hostname.replace(/^www\./, '')
