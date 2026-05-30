
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    usePassiveEvents: true,
    optimizeLayout: true,
    useDOMContentLoaded: true
  });
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  const isChessPlayPage = tab.url?.includes('chess.com/game') || tab.url?.includes('chess.com/play');

  if (changeInfo.status === 'loading' && isChessPlayPage) {
    chrome.scripting.executeScript({
      target: { tabId },
      files: ['content.js']
    }).catch(console.error);
  }
});
