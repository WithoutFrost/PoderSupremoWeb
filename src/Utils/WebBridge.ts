import { genericError, genericSuccess, loadingError } from './TraitRendering/NotificationRendering';

type Listener = (event: any, ...args: any[]) => void;

export interface WebMenuState {
  canOpenPort: boolean;
  inPortfolio: boolean;
  portName: string;
  hasUnsavedChanges: boolean;
  hasCopiedPower: boolean;
  copiedPowerLabel: string;
  hasCopiedEquipment: boolean;
  copiedEquipmentLabel: string;
}

const DEFAULT_MENU_STATE: WebMenuState = {
  canOpenPort: true,
  inPortfolio: false,
  portName: '',
  hasUnsavedChanges: false,
  hasCopiedPower: false,
  copiedPowerLabel: 'Poder Copiado: Nenhum',
  hasCopiedEquipment: false,
  copiedEquipmentLabel: 'Equipamento Copiado: Nenhum',
};

const AUTOSAVE_STORAGE_KEY = 'poder-supremo-web:autosave';

const listeners = new Map<string, Set<Listener>>();
const menuSubscribers = new Set<() => void>();

let menuState: WebMenuState = { ...DEFAULT_MENU_STATE };
let lastSavedPortContent = '';
let lastFileName = '';

function notifyMenuSubscribers(): void {
  menuState = { ...menuState };
  menuSubscribers.forEach((cb) => cb());
}

function updateDocumentTitle(): void {
  if (menuState.portName) {
    document.title = `Poder Supremo - ${menuState.portName}${menuState.hasUnsavedChanges ? '*' : ''}`;
  } else {
    document.title = 'Poder Supremo';
  }
}

export function getWebMenuState(): WebMenuState {
  return menuState;
}

export function subscribeWebMenuState(listener: () => void): () => void {
  menuSubscribers.add(listener);
  return () => {
    menuSubscribers.delete(listener);
  };
}

export function stripExtension(fileName: string): string {
  const base = fileName.split(/[\\/]/).pop() || fileName;
  const dotIdx = base.lastIndexOf('.');
  return dotIdx > 0 ? base.slice(0, dotIdx) : base;
}

function ensureJsonExtension(name: string): string {
  return name.toLowerCase().endsWith('.json') ? name : `${name}.json`;
}

function triggerDownload(content: string, fileName: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function openJsonFilePicker(updateLastLoaded: boolean): void {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,application/json';
  input.style.display = 'none';

  input.onchange = () => {
    const file = input.files?.[0];
    document.body.removeChild(input);
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const raw = String(reader.result || '');
        const parsed = JSON.parse(raw);
        const normalized = JSON.stringify(parsed);
        const portName = stripExtension(file.name);

        if (updateLastLoaded) {
          lastSavedPortContent = normalized;
          lastFileName = file.name;
          menuState.portName = portName;
          menuState.hasUnsavedChanges = false;
          updateDocumentTitle();
          notifyMenuSubscribers();
        }

        ipcRenderer.emit('port-loaded', normalized, portName);
      } catch (err) {
        console.error('Erro ao ler arquivo JSON:', err);
        loadingError();
      }
    };
    reader.onerror = () => {
      loadingError();
    };
    reader.readAsText(file, 'utf-8');
  };

  document.body.appendChild(input);
  input.click();
}

export function getAutosavedPortfolio(): { json: string; portName: string; savedAt: string } | null {
  try {
    const raw = localStorage.getItem(AUTOSAVE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.json === 'string' && parsed.json.length > 0) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function clearAutosavedPortfolio(): void {
  try {
    localStorage.removeItem(AUTOSAVE_STORAGE_KEY);
  } catch {
    // ignore
  }
}

function saveAutosaveSnapshot(portJSON: string, portName: string): void {
  try {
    localStorage.setItem(
      AUTOSAVE_STORAGE_KEY,
      JSON.stringify({
        json: portJSON,
        portName: portName || 'Portfólio',
        savedAt: new Date().toISOString(),
      })
    );
  } catch {
    // quota exceeded (e.g., very large embedded gallery images) — fail silently
  }
}

function savePortfolioToFile(portBuffer: string, suggestedFileName: string, promptForName: boolean): string {
  try {
    const tempPort = JSON.parse(portBuffer);
    let baseName = stripExtension(suggestedFileName || tempPort.portName || 'Portfolio');

    if (promptForName) {
      const userChoice = window.prompt('Nome do arquivo do Portfólio (.json):', baseName);
      if (userChoice === null) return 'Canceled';
      const trimmed = userChoice.trim();
      if (trimmed) {
        baseName = stripExtension(trimmed);
      }
    }

    tempPort.portName = baseName;
    const finalJson = JSON.stringify(tempPort);
    const finalFileName = ensureJsonExtension(baseName);

    triggerDownload(finalJson, finalFileName, 'application/json;charset=utf-8');

    lastSavedPortContent = finalJson;
    lastFileName = finalFileName;
    menuState.portName = baseName;
    menuState.hasUnsavedChanges = false;
    updateDocumentTitle();
    notifyMenuSubscribers();
    saveAutosaveSnapshot(finalJson, baseName);

    ipcRenderer.emit('rename-port', baseName);
    ipcRenderer.emit('notify-saveSuccess');

    return 'Saved';
  } catch (err) {
    console.error('Erro ao salvar portfólio:', err);
    genericError('Erro ao salvar o arquivo do Portfólio.');
    return 'Error';
  }
}

function exportPortfolioToNewFile(portBuffer: string, suggestedFileName: string): string {
  try {
    const tempPort = JSON.parse(portBuffer);
    const defaultName = stripExtension(suggestedFileName || tempPort.portName || 'NovoPortfolio');
    const userChoice = window.prompt('Nome do novo arquivo de Portfólio (.json):', defaultName);
    if (userChoice === null) return 'Canceled';

    const baseName = stripExtension(userChoice.trim() || defaultName);
    tempPort.portName = baseName;
    const finalJson = JSON.stringify(tempPort);

    triggerDownload(finalJson, ensureJsonExtension(baseName), 'application/json;charset=utf-8');
    genericSuccess(`Portfólio "${baseName}.json" exportado com sucesso!`);
    return 'ExportedAs Port';
  } catch (err) {
    console.error('Erro ao exportar portfólio:', err);
    genericError('Erro ao exportar o Portfólio.');
    return 'Error';
  }
}

function exportOutputToFile(content: string, suggestedFileName: string): string {
  try {
    const trimmed = (content || '').trim();
    const isHtml =
      trimmed.startsWith('<!DOCTYPE') ||
      trimmed.startsWith('<html') ||
      trimmed.startsWith('<div') ||
      trimmed.startsWith('<table') ||
      trimmed.startsWith('<h1>') ||
      trimmed.startsWith('<b>');
    const defaultExt = isHtml ? '.html' : '.txt';
    const baseName = stripExtension(suggestedFileName || 'Ficha');
    const userChoice = window.prompt(
      `Nome do arquivo para exportar (${defaultExt}):`,
      `${baseName}${defaultExt}`
    );
    if (userChoice === null) return 'Canceled';

    let finalName = userChoice.trim() || `${baseName}${defaultExt}`;
    if (!/\.(txt|html|htm|md)$/i.test(finalName)) {
      finalName += defaultExt;
    }

    const mime = /\.html?$/i.test(finalName)
      ? 'text/html;charset=utf-8'
      : 'text/plain;charset=utf-8';
    triggerDownload(content, finalName, mime);
    genericSuccess(`Arquivo "${finalName}" salvo com sucesso!`);
    return 'ExportedAs File';
  } catch (err) {
    console.error('Erro ao exportar texto/HTML:', err);
    genericError('Erro ao exportar o arquivo.');
    return 'Error';
  }
}

export const ipcRenderer = {
  on(channel: string, listener: Listener): void {
    if (!listeners.has(channel)) {
      listeners.set(channel, new Set());
    }
    listeners.get(channel)!.add(listener);
  },

  off(channel: string, listener: Listener): void {
    listeners.get(channel)?.delete(listener);
  },

  removeAllListeners(channel: string): void {
    listeners.delete(channel);
  },

  emit(channel: string, ...args: any[]): void {
    const channelListeners = listeners.get(channel);
    if (!channelListeners) return;
    // Clone to avoid mutation issues during iteration
    Array.from(channelListeners).forEach((fn) => {
      try {
        fn({}, ...args);
      } catch (err) {
        console.error(`[WebBridge] Erro no listener "${channel}":`, err);
      }
    });
  },

  async invoke(channel: string, ...args: any[]): Promise<any> {
    switch (channel) {
      case 'open-import-file':
        openJsonFilePicker(true);
        return;

      case 'open-importChar-file':
      case 'open-summon-file':
        openJsonFilePicker(false);
        return;

      case 'disable-port-menuItens':
        menuState.canOpenPort = true;
        menuState.inPortfolio = false;
        notifyMenuSubscribers();
        return;

      case 'enable-port-MenuItens':
        menuState.canOpenPort = false;
        menuState.inPortfolio = true;
        notifyMenuSubscribers();
        return;

      case 'disable-home-items':
        menuState.canOpenPort = false;
        menuState.inPortfolio = false;
        notifyMenuSubscribers();
        return;

      case 'clean-load':
        lastSavedPortContent = '';
        lastFileName = '';
        menuState.hasUnsavedChanges = false;
        updateDocumentTitle();
        notifyMenuSubscribers();
        return;

      case 'rename-title': {
        const title = (args[0] as string) || '';
        menuState.portName = title;
        updateDocumentTitle();
        notifyMenuSubscribers();
        return;
      }

      case 'warn-port-changes': {
        const [portJSON, portName] = args as [string, string];
        const changed = portJSON !== lastSavedPortContent;
        menuState.portName = portName || menuState.portName;
        menuState.hasUnsavedChanges = changed;
        updateDocumentTitle();
        notifyMenuSubscribers();
        if (portJSON) {
          saveAutosaveSnapshot(portJSON, menuState.portName);
        }
        return;
      }

      case 'copied-power-name': {
        const [powerName, pointsSpent] = args;
        menuState.copiedPowerLabel = `Limpar Poder Copiado: ${powerName} • ${pointsSpent}pps`;
        menuState.hasCopiedPower = true;
        notifyMenuSubscribers();
        return;
      }

      case 'clean-power':
        menuState.copiedPowerLabel = 'Poder Copiado: Nenhum';
        menuState.hasCopiedPower = false;
        notifyMenuSubscribers();
        ipcRenderer.emit('clean-power-component');
        return;

      case 'copied-equipment-name': {
        const [equipName, pointsSpent] = args;
        menuState.copiedEquipmentLabel = `Limpar Equipamento Copiado: ${equipName} • ${pointsSpent} pts`;
        menuState.hasCopiedEquipment = true;
        notifyMenuSubscribers();
        return;
      }

      case 'clean-equipment':
        menuState.copiedEquipmentLabel = 'Equipamento Copiado: Nenhum';
        menuState.hasCopiedEquipment = false;
        notifyMenuSubscribers();
        ipcRenderer.emit('clean-equipment-component');
        return;

      case 'close-window':
        return 'Web environment';

      default:
        return undefined;
    }
  },

  send(channel: string, ...args: any[]): void {
    switch (channel) {
      case 'SavePort-Quiz': {
        const [portBuffer, filePath] = args as [string, string];
        savePortfolioToFile(portBuffer, filePath, true);
        break;
      }
      default:
        ipcRenderer.emit(channel, ...args);
        break;
    }
  },

  sendSync(channel: string, ...args: any[]): any {
    switch (channel) {
      case 'SavePortfolioFast': {
        const [portBuffer, fileName] = args as [string, string];
        const targetName = lastFileName || fileName;
        return savePortfolioToFile(portBuffer, targetName, !lastFileName);
      }

      case 'SavePortfolioAs': {
        const [portBuffer, fileName] = args as [string, string];
        return savePortfolioToFile(portBuffer, fileName, true);
      }

      case 'ExportPortAs': {
        const [portBuffer, fileName] = args as [string, string];
        return exportPortfolioToNewFile(portBuffer, fileName);
      }

      case 'ExportOutputAs': {
        const [content, fileName] = args as [string, string];
        return exportOutputToFile(content, fileName);
      }

      case 'HeadHomeCheck': {
        if (menuState.hasUnsavedChanges) {
          const leave = window.confirm(
            'Você quer mesmo voltar para a Home?\nHá alterações ainda não salvas em arquivo JSON (o navegador mantém uma cópia automática de recuperação).'
          );
          return leave ? 'home' : 'port';
        }
        return 'home';
      }

      case 'on-delete-character':
        return window.confirm(
          'Essa decisão não pode ser desfeita. Você terá um tempo para restaurar ele na notificação abaixo. Deseja continuar?'
        );

      case 'override-summon':
        return window.confirm(
          'Sem o modificador "Tipo Variável", essa operação irá sobrescrever sua Invocação atual. Deseja continuar?'
        );

      case 'override-morph':
        return window.confirm(
          'Essa operação irá sobrescrever sua primeira ficha de Metamorfose. Deseja continuar?'
        );

      default:
        return undefined;
    }
  },
};

// Proteção contra fechamento acidental com alterações não salvas em arquivo
if (typeof window !== 'undefined') {
  window.addEventListener('beforeunload', (e) => {
    if (menuState.inPortfolio && menuState.hasUnsavedChanges) {
      e.preventDefault();
      e.returnValue = '';
    }
  });
}
