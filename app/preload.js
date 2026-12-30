const { contextBridge, ipcRenderer: i } = require('electron');
contextBridge.exposeInMainWorld('pc', { quit: () => i.invoke('quit'), full: b => i.invoke('full', b), card: () => i.invoke('card'), vram: () => i.invoke('vram'), page: u => i.invoke('page', u), ok: () => i.invoke('ok'), version: () => i.invoke('version'), again: () => i.invoke('again'), stack: q => i.invoke('stack', q) });
