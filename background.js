// 后台脚本 - Chrome 扩展的后台服务

// 监听扩展安装或更新
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    // 首次安装时设置默认配置
    console.log('Chrome Shortcuts Helper 已安装');
  } else if (details.reason === 'update') {
    // 更新时
    console.log('Chrome Shortcuts Helper 已更新');
  }
});

// 监听来自 content script 的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'openPopup') {
    // 打开弹出窗口
    chrome.action.openPopup();
  }
  return true;
});

// 监听浏览器启动
chrome.runtime.onStartup.addListener(() => {
  console.log('Chrome Shortcuts Helper 后台服务已启动');
});
