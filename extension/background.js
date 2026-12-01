/* Toolbar icon: on a chat page, toggle the rounded settings panel in the page's top-right corner.
 * Anywhere else (no Chatpals content script there), open the settings in a small window near the top-right. */
chrome.action.onClicked.addListener(async tab => {
  try {
    await chrome.tabs.sendMessage(tab.id, { type: 'chatpals-toggle' });
  } catch (_) {
    const win = await chrome.windows.getCurrent();
    const width = 400, height = 680;
    chrome.windows.create({
      url: chrome.runtime.getURL('popup/popup.html'),
      type: 'popup', width, height,
      left: Math.max(0, (win.left || 0) + (win.width || width) - width - 16),
      top: (win.top || 0) + 72,
    });
  }
});

// first install: open the welcome page (what Chatpals does, why Chrome shows its permission warning)
chrome.runtime.onInstalled.addListener(({ reason }) => {
  if (reason === 'install') chrome.tabs.create({ url: chrome.runtime.getURL('pages/welcome.html') });
});
