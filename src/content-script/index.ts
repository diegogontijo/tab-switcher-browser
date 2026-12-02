import '@webcomponents/custom-elements' // polyfill for custom elements
import {initPopupTabSwitcher} from './popup'

declare global {
  // eslint-disable-next-line @typescript-eslint/interface-name-prefix
  interface Window {
    isPopupTabSwitcherStarted?: boolean
  }
}

// The script can run twice on the same page: once from the manifest's content_scripts and once
// injected by the background script when a shortcut is pressed before the page finished loading.
// Both runs share this window object, so the second one is skipped and an open popup survives.
// After the extension is reloaded the new script runs in a fresh context and replaces the old popup.
if (!window.isPopupTabSwitcherStarted) {
  window.isPopupTabSwitcherStarted = true
  initPopupTabSwitcher()
}
