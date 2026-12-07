import { ipcRenderer } from './WebBridge';

export function activateHomeButtons(): void {
    /** 
     * Funções do Portfólio. Preciso remover os listeners para 
     * evitar duplicação de chamada.
    **/ 
    ipcRenderer.removeAllListeners('trigger-saveFast-port');
    ipcRenderer.removeAllListeners('trigger-saveAs-port');
    ipcRenderer.removeAllListeners('notify-saveSuccess');
    ipcRenderer.removeAllListeners('rename-port');
    ipcRenderer.removeAllListeners('make-new-character');
    ipcRenderer.removeAllListeners('duplicate-character');
    
    ipcRenderer.removeAllListeners('change-tab-manual');

    ipcRenderer.removeAllListeners('openWindow-export');
    ipcRenderer.removeAllListeners('openWindow-import');
    

    ipcRenderer.invoke('disable-port-menuItens');
    // Limpar arquivos previamente carregados
    ipcRenderer.invoke('clean-load');
    ipcRenderer.invoke('rename-title', '');
}

export function portSaveTriggersDisable(): void {
    ipcRenderer.removeAllListeners('trigger-saveFast-port');
    ipcRenderer.removeAllListeners('trigger-saveAs-port');
    ipcRenderer.removeAllListeners('rename-port');
    ipcRenderer.removeAllListeners('duplicate-character');
    ipcRenderer.removeAllListeners('will-close');
}

export function loadPort(callback: any): void {
    ipcRenderer.removeAllListeners('port-loaded');
    ipcRenderer.on('port-loaded', (event: any, loadedPort: string, portName: string) => {
        callback(loadedPort, portName);
    });
}

export function loadPortFile(): void {
    ipcRenderer.invoke('open-import-file');
}

export function saveFast(data: string, filename: string): void {
    ipcRenderer.sendSync('SavePortfolioFast', data, filename);
}

export function saveAs(data: string, filename: string): void {
    ipcRenderer.sendSync('SavePortfolioAs', data, filename);
}