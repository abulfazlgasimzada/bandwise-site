import { test } from 'node:test'
import assert from 'node:assert/strict'
import { detectOS, pickAsset, primaryChoice } from './download.js'

const mac = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15'
const windows = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36'
const linux = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36'
const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148'
const ipad = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15'

const base = 'https://github.com/abulfazlgasimzada/ielts-app/releases/download/v1.0.3/'
const assets = [
  'Bandwise-1.0.3-mac.dmg',
  'Bandwise-1.0.3-mac.dmg.blockmap',
  'Bandwise-1.0.3-windows-setup.exe',
  'Bandwise-1.0.3-windows-setup.exe.blockmap',
  'latest.yml',
  'latest-mac.yml'
].map((name) => ({ name, browser_download_url: base + name }))

test('detects the system', () => {
  assert.equal(detectOS(mac), 'mac')
  assert.equal(detectOS(windows), 'windows')
  assert.equal(detectOS(linux), 'other')
  assert.equal(detectOS(iphone), 'other')
  // iPad Safari says Macintosh but has a touch screen
  assert.equal(detectOS(ipad, 'MacIntel', 5), 'other')
})

test('picks the installer for the system', () => {
  assert.equal(pickAsset(assets, 'mac'), base + 'Bandwise-1.0.3-mac.dmg')
  assert.equal(pickAsset(assets, 'windows'), base + 'Bandwise-1.0.3-windows-setup.exe')
  assert.equal(pickAsset(assets, 'other'), null)
  assert.equal(pickAsset([], 'mac'), null)
})

test('the main buttons change only when there is a file for the system', () => {
  const links = { mac: base + 'Bandwise-1.0.3-mac.dmg', windows: null }
  assert.deepEqual(primaryChoice('mac', links), { label: 'Download for Mac', href: links.mac })
  assert.equal(primaryChoice('windows', links), null)
  assert.equal(primaryChoice('other', links), null)
  assert.equal(primaryChoice('mac', { mac: null, windows: null }), null)
})

test('the user agent wins over the platform field', () => {
  assert.equal(detectOS(windows, 'MacIntel'), 'windows')
  assert.equal(detectOS(mac, 'Win32'), 'mac')
  assert.equal(detectOS('', 'Win32'), 'windows')
})
