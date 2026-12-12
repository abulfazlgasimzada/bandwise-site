const RELEASE_API = 'https://api.github.com/repos/wdest/ielts-app/releases/latest'

export function detectOS(userAgent, platform = '', touchPoints = 0) {
  if (/iPhone|iPad|iPod|Android/i.test(userAgent)) return 'other'
  // iPad Safari reports itself as a Mac
  if (/Mac/i.test(userAgent) || /Mac/i.test(platform)) return touchPoints > 1 ? 'other' : 'mac'
  if (/Windows/i.test(userAgent) || /Win/i.test(platform)) return 'windows'
  return 'other'
}

export function pickAsset(assets, os) {
  const ending = { mac: '-mac.dmg', windows: '-windows-setup.exe' }[os]
  if (!ending) return null
  const asset = assets.find((a) => a.name.endsWith(ending))
  return asset ? asset.browser_download_url : null
}

const labels = { mac: 'Download for Mac', windows: 'Download for Windows' }

// The HTML already links every button to the releases page, so any failure here changes nothing.
export async function setupDownloads() {
  const os = detectOS(navigator.userAgent, navigator.platform, navigator.maxTouchPoints)
  const primary = document.getElementById('download-primary')
  if (labels[os]) primary.textContent = labels[os]

  const response = await fetch(RELEASE_API)
  if (!response.ok) return
  const release = await response.json()
  const links = { mac: pickAsset(release.assets, 'mac'), windows: pickAsset(release.assets, 'windows') }

  if (links.mac) document.getElementById('download-mac').href = links.mac
  if (links.windows) document.getElementById('download-windows').href = links.windows
  if (links[os]) primary.href = links[os]
  document.getElementById('version').textContent = `Version ${release.tag_name.replace(/^v/, '')}`
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => setupDownloads().catch(() => {}))
}
