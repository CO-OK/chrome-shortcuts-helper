// 默认快捷键配置 - 同时支持 Windows 和 Mac
const DEFAULT_SHORTCUTS = [
  { id: '1', name: '新建标签页', keys: { win: 'Ctrl+T', mac: '⌘+T' }, category: '标签页' },
  { id: '2', name: '关闭标签页', keys: { win: 'Ctrl+W', mac: '⌘+W' }, category: '标签页' },
  { id: '3', name: '切换到左侧标签', keys: { win: 'Ctrl+Shift+Tab', mac: '⌘+Option+←' }, category: '标签页' },
  { id: '4', name: '切换到右侧标签', keys: { win: 'Ctrl+Tab', mac: '⌘+Option+→' }, category: '标签页' },
  { id: '5', name: '切换到特定标签', keys: { win: 'Ctrl+1-8', mac: '⌘+1-8' }, category: '标签页' },
  { id: '6', name: '切换到最后一个标签', keys: { win: 'Ctrl+9', mac: '⌘+9' }, category: '标签页' },
  { id: '7', name: '新窗口', keys: { win: 'Ctrl+N', mac: '⌘+N' }, category: '窗口' },
  { id: '8', name: '隐身窗口', keys: { win: 'Ctrl+Shift+N', mac: '⌘+Shift+N' }, category: '窗口' },
  { id: '9', name: '打开历史记录', keys: { win: 'Ctrl+H', mac: '⌘+Y' }, category: '窗口' },
  { id: '10', name: '打开书签', keys: { win: 'Ctrl+Shift+O', mac: '⌘+Option+B' }, category: '窗口' },
  { id: '11', name: '跳转到地址栏', keys: { win: 'Ctrl+L', mac: '⌘+L' }, category: '导航' },
  { id: '12', name: '后退', keys: { win: 'Alt+Left', mac: '⌘+[' }, category: '导航' },
  { id: '13', name: '前进', keys: { win: 'Alt+Right', mac: '⌘+]' }, category: '导航' },
  { id: '14', name: '刷新', keys: { win: 'Ctrl+R', mac: '⌘+R' }, category: '导航' },
  { id: '15', name: '强制刷新', keys: { win: 'Ctrl+Shift+R', mac: '⌘+Shift+R' }, category: '导航' },
  { id: '16', name: '开发者工具', keys: { win: 'Ctrl+Shift+I', mac: '⌘+Option+I' }, category: '开发者工具' },
  { id: '17', name: 'JavaScript控制台', keys: { win: 'Ctrl+Shift+J', mac: '⌘+Option+J' }, category: '开发者工具' },
  { id: '18', name: '查看页面源码', keys: { win: 'Ctrl+U', mac: '⌘+Option+U' }, category: '开发者工具' },
  { id: '19', name: '添加书签', keys: { win: 'Ctrl+D', mac: '⌘+D' }, category: '页面操作' },
  { id: '20', name: '保存页面', keys: { win: 'Ctrl+S', mac: '⌘+S' }, category: '页面操作' },
  { id: '21', name: '打印页面', keys: { win: 'Ctrl+P', mac: '⌘+P' }, category: '页面操作' },
  { id: '22', name: '全屏模式', keys: { win: 'F11', mac: '⌘+Ctrl+F' }, category: '页面操作' },
  { id: '23', name: '放大', keys: { win: 'Ctrl++', mac: '⌘++' }, category: '页面操作' },
  { id: '24', name: '缩小', keys: { win: 'Ctrl+-', mac: '⌘+-' }, category: '页面操作' },
  { id: '25', name: '重置缩放', keys: { win: 'Ctrl+0', mac: '⌘+0' }, category: '页面操作' },
  { id: '26', name: '复制', keys: { win: 'Ctrl+C', mac: '⌘+C' }, category: '编辑' },
  { id: '27', name: '粘贴', keys: { win: 'Ctrl+V', mac: '⌘+V' }, category: '编辑' },
  { id: '28', name: '剪切', keys: { win: 'Ctrl+X', mac: '⌘+X' }, category: '编辑' },
  { id: '29', name: '撤销', keys: { win: 'Ctrl+Z', mac: '⌘+Z' }, category: '编辑' },
  { id: '30', name: '重做', keys: { win: 'Ctrl+Shift+Z', mac: '⌘+Shift+Z' }, category: '编辑' },
  { id: '31', name: '查找', keys: { win: 'Ctrl+F', mac: '⌘+F' }, category: '编辑' },
  { id: '32', name: '在页面中查找', keys: { win: 'Ctrl+G', mac: '⌘+G' }, category: '编辑' }
];

let shortcuts = [];
let currentSystem = 'win'; // 当前显示的系统：'win' 或 'mac'
let selectedIndex = -1; // 当前选中的快捷键索引

// 检测操作系统
function detectOS() {
  const userAgent = navigator.userAgent;
  const platform = navigator.platform || '';

  // 检查是否是 Mac (包括 iOS 设备)
  const isMac = /Mac/i.test(platform) ||
                /Macintosh/i.test(userAgent) ||
                /iPhone|iPad|iPod/i.test(userAgent);

  if (isMac) {
    return 'mac';
  }
  // 默认返回 Windows
  return 'win';
}

// 更新系统切换按钮状态
function updateSystemDisplay() {
  const systemBadge = document.getElementById('system-badge');
  const switchBtn = document.getElementById('system-switch-btn');

  if (currentSystem === 'mac') {
    systemBadge.textContent = 'Mac';
    switchBtn.textContent = '切换到 Windows';
  } else {
    systemBadge.textContent = 'Windows';
    switchBtn.textContent = '切换到 Mac';
  }
}

// 初始化
document.addEventListener('DOMContentLoaded', async () => {
  await loadShortcuts();
  // 检测当前系统
  currentSystem = detectOS();
  setupEventListeners();
  updateSystemDisplay();
  renderShortcuts();
});

// 加载快捷键配置
async function loadShortcuts() {
  return new Promise((resolve) => {
    chrome.storage.local.get(['shortcuts'], (result) => {
      if (result.shortcuts && result.shortcuts.length > 0) {
        // 强制使用默认值，确保删除的快捷键被移除
        shortcuts = [...DEFAULT_SHORTCUTS];
        saveShortcuts();
      } else {
        shortcuts = [...DEFAULT_SHORTCUTS];
        saveShortcuts();
      }
      resolve();
    });
  });
}

// 保存快捷键配置
function saveShortcuts() {
  chrome.storage.local.set({ shortcuts });
}

// 设置事件监听
function setupEventListeners() {
  // 分类筛选
  document.getElementById('category-filter').addEventListener('change', renderShortcuts);

  // 搜索
  document.getElementById('search-input').addEventListener('input', renderShortcuts);

  // 系统切换
  document.getElementById('system-switch-btn').addEventListener('click', () => {
    currentSystem = currentSystem === 'win' ? 'mac' : 'win';
    updateSystemDisplay();
    renderShortcuts();
  });

  // 键盘导航
  document.addEventListener('keydown', handleKeyboardNavigation);
}

// 键盘导航处理
function handleKeyboardNavigation(e) {
  const items = document.querySelectorAll('.shortcut-item');
  if (items.length === 0) return;

  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault();
      selectedIndex = Math.min(selectedIndex + 1, items.length - 1);
      updateSelection(items);
      break;
    case 'ArrowUp':
      e.preventDefault();
      selectedIndex = Math.max(selectedIndex - 1, 0);
      updateSelection(items);
      break;
    case 'Home':
      e.preventDefault();
      selectedIndex = 0;
      updateSelection(items);
      break;
    case 'End':
      e.preventDefault();
      selectedIndex = items.length - 1;
      updateSelection(items);
      break;
  }
}

// 更新选中状态
function updateSelection(items) {
  items.forEach((item, index) => {
    if (index === selectedIndex) {
      item.classList.add('selected');
      item.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    } else {
      item.classList.remove('selected');
    }
  });
}

// 渲染快捷键列表
function renderShortcuts() {
  const container = document.getElementById('shortcuts-list');
  const categoryFilter = document.getElementById('category-filter').value;
  const searchTerm = document.getElementById('search-input').value.toLowerCase();

  // 重置选中状态
  selectedIndex = -1;

  let filteredShortcuts = shortcuts.filter(s => {
    const matchesCategory = categoryFilter === 'all' || s.category === categoryFilter;
    // 获取当前系统对应的快捷键进行搜索
    const keys = typeof s.keys === 'object' ? s.keys[currentSystem] : s.keys;
    const matchesSearch = s.name.toLowerCase().includes(searchTerm) ||
                          keys.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  if (filteredShortcuts.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <p>没有找到匹配的快捷键</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filteredShortcuts.map(shortcut => `
    <div class="shortcut-item" tabindex="0">
      <div class="shortcut-info">
        <div class="shortcut-name">${escapeHtml(shortcut.name)}</div>
        <span class="shortcut-category">${escapeHtml(shortcut.category)}</span>
      </div>
      <div class="shortcut-keys">
        ${renderKeys(shortcut.keys)}
      </div>
    </div>
  `).join('');
}

// 渲染按键
function renderKeys(keys) {
  // 根据当前系统获取对应的快捷键
  const keyString = typeof keys === 'object' ? keys[currentSystem] : keys;
  const keyParts = keyString.split('+').map(k => k.trim());
  return keyParts.map(key => `<span class="key">${escapeHtml(key)}</span>`).join('');
}

// HTML 转义
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
