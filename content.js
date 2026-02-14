// 内容脚本 - 用于与页面交互
// 此脚本在每个页面中运行

// 监听来自 popup 的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getPageInfo') {
    // 返回当前页面信息
    sendResponse({
      url: window.location.href,
      title: document.title,
      domain: window.location.hostname
    });
  }
  return true;
});

// 监听键盘事件（可选功能）
document.addEventListener('keydown', (e) => {
  // 可以在这里记录用户使用的快捷键
  // 这是一个可选的增强功能
});

// 监听页面可见性变化
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // 页面隐藏时可以做些清理
  } else {
    // 页面显示时可以做些初始化
  }
});
