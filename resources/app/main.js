let win, jstestChild, jstestRumble;
const {app, BrowserWindow, dialog, ipcMain, Menu, nativeTheme, protocol, session, shell} = require('electron'),
{existsSync, mkdirSync, readdirSync, writeFileSync} = require('node:fs'),
{spawn, spawnSync} = require('node:child_process'),
url = require('node:url').URL,
path = require('node:path').join,
dir = __dirname,
appData = app.getPath('appData'),
dataDir = path(dir, '../', 'data'),
userDataDir = path(dataDir, 'user'),
n64DataDir = path(dataDir, 'n64'),
cwd = path(dir, '../', 'm64p'),
pluginDir = path(cwd, 'plugin'),
testROM = path(cwd, 'mupen64plus.z64'),
mupencheat = path(cwd, 'data', 'mupencheat.txt'),
executablePath = path(cwd, 'mupen64plus'),
jstestPath = path(cwd, 'sdl2-jstest'),
isWindows = process.platform === 'win32',
isLinux = process.platform === 'linux',
isMac = process.platform === 'darwin',
stdio = ['ignore', 'pipe', 'ignore'],
emuOptions = {cwd: cwd, detached: true, stdio: stdio},
cheatOptions = {cwd: cwd, stdio: stdio, windowsHide: true},
jsOptions = {cwd: cwd, stdio: stdio, timeout: 5000, windowsHide: true},
load = 'local://app/emg.htm',
name = ' ' + app.name + ' v' + app.getVersion(),
preferences = {preload:path(dir, 'preload.js'), disableDialogs:true},
mainWindow = {backgroundColor:'#0f0f0f', width:1280, height:800, minWidth:923, minHeight:640, title:name, webPreferences:preferences},
deleteDialog = {defaultId:1, cancelId:1, icon:path(dir, 'img', 'delete.png'), buttons:['Confirm','Abort'], title:' Reset settings', message:'Reset all settings?'};
let m64pCache = m64pShare = m64pConfig = path(appData, 'mupen64plus');

if(isLinux){m64pCache = path(appData, '../', '.cache', 'mupen64plus');m64pShare = path(appData, '../', '.local', 'share', 'mupen64plus')}
if(isMac){m64pCache = m64pShare = m64pConfig = path(appData, 'Mupen64Plus')}
if(existsSync(dataDir)){
	if(!existsSync(userDataDir))mkdirSync(userDataDir,{recursive:true})
	if(!existsSync(n64DataDir))mkdirSync(n64DataDir,{recursive:true})
	app.setPath('userData', userDataDir);
	m64pCache = m64pShare = m64pConfig = n64DataDir;
}

const cache = path(m64pCache,'cache'),
hires_texture = path(m64pShare,'hires_texture'),
save = path(m64pShare,'save'),
screenshot = path(m64pShare,'screenshot'),
shaders = path(m64pCache,'shaders'),
texture_dump = path(m64pShare,'texture_dump');

app.commandLine.appendSwitch('lang','en-US')
app.enableSandbox()

protocol.registerSchemesAsPrivileged([
	{scheme: 'local', privileges: {standard:true, secure:true, supportFetchAPI:false}}
])

Menu.setApplicationMenu(Menu.buildFromTemplate([
	{label: 'Menu', submenu: [
		{label: 'Choose ROM', accelerator: 'CmdOrCtrl+O', click(){win.webContents.send('hkFileInput')}},
		{label: 'Launch mupen64plus', accelerator: 'CmdOrCtrl+L', click(){win.webContents.send('hkLaunch')}},
		{type: 'separator'},
		{label: 'Reload window', accelerator: 'CmdOrCtrl+R', role: 'forceReload'},
		{type: 'separator'},
		{label: 'Developer tools', accelerator: 'CmdOrCtrl+I', role: 'toggleDevTools'},
		{type: 'separator'},
		{label: 'Increase zoom', accelerator: 'CmdOrCtrl+numadd', role: 'zoomin'},
		{label: 'Decrease zoom', accelerator: 'CmdOrCtrl+numsub', role: 'zoomout'},
		{label: 'Reset zoom', accelerator: 'CmdOrCtrl+num0', role: 'resetzoom'},
		{type: 'separator'},
		{label: 'Reset settings', accelerator: 'CmdOrCtrl+N', click(){const choice = dialog.showMessageBoxSync(win,deleteDialog);if(choice !== 1){session.defaultSession.clearStorageData();session.defaultSession.clearCache()}}},
	]}
]))

nativeTheme.themeSource = 'dark'

ipcMain.on('darkMode', (e, mode) => {
	(mode === 'light') ? nativeTheme.themeSource = 'light' : nativeTheme.themeSource = 'dark'
	e.returnValue = ''
})

ipcMain.on('emuLaunch', (e, parameters) => {
	let stdout = '';
	const child = spawn(executablePath, parameters, emuOptions);
	child.stdout.on('data', (data) => {stdout += data.toString()})
	child.on('exit', () => {e.reply('m64pLog', child.spawnargs, stdout)})
})

ipcMain.on('showCheats', (e, parameters) => {
	const child = spawnSync(executablePath, parameters, cheatOptions);
	e.returnValue = child.stdout.toString()
})

ipcMain.on('jstestChild', (e, jstestConfig) => {
	jstestChild = spawn(jstestPath, jstestConfig, jsOptions);
	jstestChild.stdout.on('data', (data) => {e.reply('jsLog', data.toString())})
	jstestChild.on('close', () => {e.reply('jsClosed')})
})

ipcMain.on('jsRefresh', (e) => {
	const child = spawnSync(jstestPath, ['-ls'], jsOptions);
	e.returnValue = child.stdout.toString()
})

ipcMain.on('jsRumble', (e, padId) => {
	if(jstestRumble != undefined)jstestRumble.kill('SIGTERM')
	jstestRumble = spawn(jstestPath, ['-r', padId], jsOptions);
	e.returnValue = ''
})

ipcMain.on('jsMapping', (e, padId) => {
	const child = spawnSync(jstestPath, ['-m', padId], jsOptions);
	e.returnValue = child.stdout.toString()
})

ipcMain.on('writeGCA', (e, gcaSettings, configdir) => {
	if(!existsSync(configdir))mkdirSync(configdir,{recursive:true})
	if(!existsSync(cache))mkdirSync(cache,{recursive:true})
	if(!existsSync(hires_texture))mkdirSync(hires_texture,{recursive:true})
	if(!existsSync(save))mkdirSync(save,{recursive:true})
	if(!existsSync(screenshot))mkdirSync(screenshot,{recursive:true})
	if(!existsSync(shaders))mkdirSync(shaders,{recursive:true})
	if(!existsSync(texture_dump))mkdirSync(texture_dump,{recursive:true})
	e.returnValue = writeFileSync(path(configdir,'mupen64plus-input-gca.toml'),gcaSettings)
})

ipcMain.on('testROM', (e) => {e.returnValue = testROM})
ipcMain.on('mupencheat', (e) => {e.returnValue = mupencheat})
ipcMain.on('pluginDir', (e) => {e.returnValue = readdirSync(pluginDir)})
ipcMain.on('pluginFolder', (e) => {e.returnValue = pluginDir})
ipcMain.on('jstestPath', (e) => {e.returnValue = jstestPath})
ipcMain.on('jstestKill', () => {if(jstestChild != undefined)jstestChild.kill('SIGTERM')})
ipcMain.on('config', (e) => {e.returnValue = m64pConfig})
ipcMain.on('screenshot', (e) => {e.returnValue = screenshot})
ipcMain.on('savePath', (e) => {e.returnValue = save})
ipcMain.on('hires_texture', (e) => {e.returnValue = hires_texture})
ipcMain.on('cache', (e) => {e.returnValue = cache})
ipcMain.on('texture_dump', (e) => {e.returnValue = texture_dump})
ipcMain.on('isWindows', (e) => {e.returnValue = isWindows})
ipcMain.on('isLinux', (e) => {e.returnValue = isLinux})
ipcMain.on('isMac', (e) => {e.returnValue = isMac})
ipcMain.on('dialogDirectory', (e) => {e.returnValue = dialog.showOpenDialogSync({defaultPath:'.',properties:['openDirectory']})})
ipcMain.on('dialogFile', (e, data) => {e.returnValue = dialog.showOpenDialogSync({defaultPath:'.',properties:['openFile'],filters:[data]})})
ipcMain.on('dialogError', (e, title, data) => {e.returnValue = dialog.showErrorBox(title,data)})
ipcMain.on('romDir', (e, data) => {if(existsSync(data)){e.returnValue = readdirSync(data)}else{e.returnValue = ''}})
ipcMain.on('romDirFile', (e, dir, data) => {e.returnValue = path(dir,data)})
ipcMain.on('openPath', (e, data) => {if(existsSync(data)){e.returnValue = shell.openPath(data).toString()}else{e.returnValue = ''}})
ipcMain.on('showInFolder', (e, data) => {e.returnValue = shell.showItemInFolder(data)})

app.on('second-instance', (e) => {if(win.isMinimized()){win.restore()}else{win.focus()}})
if(!app.requestSingleInstanceLock()){return app.quit()}

app.on('ready', () => {
	protocol.registerSource('local', {
		routes: [{match: {host: 'app'}, source: {type: 'directory', root: path(dir), headers: {'Cache-Control': 'no-store', 'Cross-Origin-Opener-Policy': 'same-origin'}}}]
	})

	win = new BrowserWindow(mainWindow)
	win.setMenuBarVisibility(false)
	if(isWindows)win.minimize()
	win.maximize()
	win.focus()
	win.loadURL(load)
	win.on('page-title-updated', (e) => {e.preventDefault()})
	if(isLinux)win.setIcon(path(dir, 'img', 'emg-96.png'))
	win.webContents.setWindowOpenHandler((details) => {return {action:'deny'}})

	win.webContents.on('will-navigate', (e, nav) => {
		const parsed = new url(nav)
		if(parsed.origin != load)e.preventDefault()
	})

	win.on('closed', () => {app.exit()})
})
