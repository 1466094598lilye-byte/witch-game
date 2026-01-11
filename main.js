const { app, BrowserWindow } = require('electron')
const path = require('path')
const fs = require('fs')

function createWindow () {
  // 设置应用图标路径
  let iconPath = path.join(__dirname, 'icon.png')
  if (!fs.existsSync(iconPath)) {
    iconPath = path.join(process.cwd(), 'icon.png')
  }
  
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    icon: fs.existsSync(iconPath) ? iconPath : undefined,  // 设置窗口图标
    webPreferences: {
      nodeIntegration: false,        // 安全：不允许在渲染进程中使用Node.js
      contextIsolation: true,        // 安全：启用上下文隔离
      enableRemoteModule: false,      // 安全：禁用远程模块
      webSecurity: false,             // 必须为false以加载本地文件（file://协议）
      allowRunningInsecureContent: false  // 不允许运行不安全内容
    },
    show: false  // 先隐藏，加载完成后再显示
  })
  
  // 设置Content Security Policy来缓解安全问题
  win.webContents.session.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        'Content-Security-Policy': [
          "default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob: file:; " +
          "script-src 'self' 'unsafe-inline' 'unsafe-eval'; " +
          "style-src 'self' 'unsafe-inline'; " +
          "img-src 'self' data: blob: file: https:; " +
          "font-src 'self' data:; " +
          "media-src 'self' blob: file:; " +
          "connect-src 'self' file:;"
        ]
      }
    });
  });

  // 直接加载你现在的游戏入口（根目录的 index.html）
  // 使用多种方法确保路径正确
  let indexPath
  
  // 方法1：尝试使用 __dirname
  indexPath = path.join(__dirname, 'index.html')
  
  // 如果文件不存在，尝试使用 app.getAppPath()
  if (!fs.existsSync(indexPath)) {
    indexPath = path.join(app.getAppPath(), 'index.html')
  }
  
  // 如果还是不存在，尝试使用 process.cwd()
  if (!fs.existsSync(indexPath)) {
    indexPath = path.join(process.cwd(), 'index.html')
  }
  
  // 转换为绝对路径
  indexPath = path.resolve(indexPath)
  
  console.log('Loading index.html from:', indexPath)
  console.log('File exists:', fs.existsSync(indexPath))
  
  if (!fs.existsSync(indexPath)) {
    console.error('ERROR: index.html not found!')
    console.error('Tried paths:')
    console.error('  -', path.join(__dirname, 'index.html'))
    console.error('  -', path.join(app.getAppPath(), 'index.html'))
    console.error('  -', path.join(process.cwd(), 'index.html'))
    return
  }
  
  win.loadFile(indexPath)

  // 窗口加载完成后显示
  win.once('ready-to-show', () => {
    win.show()
    
    // 开发时可以打开开发者工具
    if (process.env.NODE_ENV === 'development') {
      win.webContents.openDevTools()
    }
  })

  // 处理加载错误
  win.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
    console.error('加载失败:', errorCode, errorDescription)
  })
}

app.whenReady().then(() => {
  createWindow()

  // macOS 常规行为：点 dock 图标重新开窗口
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

// macOS 常规行为：关掉所有窗口再退出
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
