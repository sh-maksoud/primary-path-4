// Keeps open pages up to date after a new version is uploaded.
// When the student comes back to the tab (or every 10 minutes while it is open),
// it reads version.json from the server; if the build id changed, the page reloads.
/* global __BUILD_ID__ */
const CURRENT = typeof __BUILD_ID__ !== 'undefined' ? __BUILD_ID__ : 'dev'

let checking = false
async function check() {
  if (CURRENT === 'dev' || checking || !navigator.onLine) return
  checking = true
  try {
    const res = await fetch('./version.json?t=' + Date.now(), { cache: 'no-store' })
    if (res.ok) {
      const { id } = await res.json()
      if (id && id !== CURRENT) {
        // avoid reload loops if the server keeps sending an old file
        const key = 'pp4-reloaded-for'
        if (sessionStorage.getItem(key) !== id) {
          sessionStorage.setItem(key, id)
          window.location.reload()
        }
      }
    }
  } catch {
    /* offline or blocked: try again next time */
  } finally {
    checking = false
  }
}

export function startAutoUpdate() {
  check()
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') check()
  })
  // a page restored from the browser's memory (back button, reopened tab)
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) check()
  })
  window.addEventListener('focus', check)
  setInterval(check, 10 * 60 * 1000)
}
