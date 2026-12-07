import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  getWebMenuState,
  ipcRenderer,
  openJsonFilePicker,
  subscribeWebMenuState,
} from '../../Utils/WebBridge';
import './style.css';

interface MenuEntry {
  type?: 'separator';
  label?: string;
  shortcut?: string;
  disabled?: boolean;
  action?: () => void;
}

interface MenuGroup {
  id: string;
  label: string;
  disabled?: boolean;
  items: MenuEntry[];
}

const SHEET_TABS = [
  { num: 1, label: 'Habilidades' },
  { num: 2, label: 'Defesas' },
  { num: 3, label: 'Perícias' },
  { num: 4, label: 'Vantagens' },
  { num: 5, label: 'Poderes' },
  { num: 6, label: 'Equipamentos' },
  { num: 7, label: 'Ofensiva' },
  { num: 8, label: 'Complicações' },
  { num: 9, label: 'Pessoal' },
  { num: 10, label: 'Progressão' },
  { num: 11, label: 'Configuração' },
];

const ZOOM_STORAGE_KEY = 'poder-supremo-web:ui-zoom-v3';
const ZOOM_STEPS = [0.9, 1, 1.15, 1.3, 1.45, 1.6];
const DEFAULT_ZOOM = 1.45;

export default function WebMenuBar(): React.ReactElement {
  const menuState = useSyncExternalStore(subscribeWebMenuState, getWebMenuState);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [mobileExpandedGroup, setMobileExpandedGroup] = useState<string | null>('arquivo');
  const [uiZoom, setUiZoom] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(ZOOM_STORAGE_KEY));
      if (ZOOM_STEPS.includes(saved)) return saved;
    } catch {
      // ignore
    }
    return DEFAULT_ZOOM;
  });
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.style.setProperty('--ui-zoom', String(uiZoom));
    try {
      localStorage.setItem(ZOOM_STORAGE_KEY, String(uiZoom));
    } catch {
      // ignore
    }
  }, [uiZoom]);

  const stepZoom = (delta: number) => {
    const idx = ZOOM_STEPS.indexOf(uiZoom);
    const nextIdx = Math.min(ZOOM_STEPS.length - 1, Math.max(0, (idx === -1 ? 4 : idx) + delta));
    setUiZoom(ZOOM_STEPS[nextIdx]);
  };

  // Fechar menu ao clicar fora ou pressionar Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenuId(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  // Atalhos globais equivalentes ao MainMenu.js do Electron
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditingText =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      const ctrlOrMeta = e.ctrlKey || e.metaKey;
      const key = e.key.toLowerCase();

      // Ctrl+S / Ctrl+Shift+S — Salvar / Salvar Como (funciona mesmo editando input)
      if (ctrlOrMeta && key === 's') {
        if (menuState.inPortfolio) {
          e.preventDefault();
          if (e.shiftKey) {
            ipcRenderer.emit('trigger-saveAs-port');
          } else {
            ipcRenderer.emit('trigger-saveFast-port');
          }
        }
        return;
      }

      // Ctrl+O — Abrir Portfólio (apenas na Home)
      if (ctrlOrMeta && !e.shiftKey && key === 'o') {
        if (menuState.canOpenPort) {
          e.preventDefault();
          openJsonFilePicker(true);
        }
        return;
      }

      if (!menuState.inPortfolio) return;

      // Ctrl+E — Exportar
      if (ctrlOrMeta && !e.shiftKey && key === 'e' && !isEditingText) {
        e.preventDefault();
        ipcRenderer.emit('openWindow-export');
        return;
      }

      // Ctrl+I — Importar
      if (ctrlOrMeta && !e.shiftKey && key === 'i' && !isEditingText) {
        e.preventDefault();
        ipcRenderer.emit('openWindow-import');
        return;
      }

      // Ctrl+D — Duplicar personagem
      if (ctrlOrMeta && !e.shiftKey && key === 'd' && !isEditingText) {
        e.preventDefault();
        ipcRenderer.emit('duplicate-character');
        return;
      }

      // Ctrl+H — Voltar à Home
      if (ctrlOrMeta && !e.shiftKey && key === 'h' && !isEditingText) {
        e.preventDefault();
        ipcRenderer.emit('back-home');
        return;
      }

      // Alt+N — Novo personagem
      if (e.altKey && !ctrlOrMeta && key === 'n' && !isEditingText) {
        e.preventDefault();
        ipcRenderer.emit('make-new-character');
        return;
      }

      // Voltar / Avançar aba (Ctrl+PageUp / Ctrl+PageDown ou Alt+ArrowLeft / Alt+ArrowRight)
      if ((ctrlOrMeta && e.key === 'PageUp') || (e.altKey && e.key === 'ArrowLeft')) {
        e.preventDefault();
        ipcRenderer.emit('previous-tab');
        return;
      }
      if ((ctrlOrMeta && e.key === 'PageDown') || (e.altKey && e.key === 'ArrowRight')) {
        e.preventDefault();
        ipcRenderer.emit('next-tab');
        return;
      }

      // Alt+1..9 — Trocar de aba rapidamente
      if (e.altKey && !ctrlOrMeta && !isEditingText && /^[1-9]$/.test(e.key)) {
        e.preventDefault();
        ipcRenderer.emit('change-tab-manual', Number(e.key));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuState.canOpenPort, menuState.inPortfolio]);

  const runAction = (action?: () => void) => {
    setOpenMenuId(null);
    setMobileDrawerOpen(false);
    action?.();
  };

  const menus: MenuGroup[] = [
    {
      id: 'arquivo',
      label: 'Arquivo',
      items: [
        {
          label: 'Abrir Portfólio (.json)...',
          shortcut: 'Ctrl+O',
          disabled: !menuState.canOpenPort,
          action: () => openJsonFilePicker(true),
        },
        {
          label: 'Salvar',
          shortcut: 'Ctrl+S',
          disabled: !menuState.inPortfolio,
          action: () => ipcRenderer.emit('trigger-saveFast-port'),
        },
        {
          label: 'Salvar Como...',
          shortcut: 'Ctrl+Shift+S',
          disabled: !menuState.inPortfolio,
          action: () => ipcRenderer.emit('trigger-saveAs-port'),
        },
      ],
    },
    {
      id: 'editar',
      label: 'Editar',
      items: [
        {
          label: menuState.copiedPowerLabel,
          disabled: !menuState.hasCopiedPower,
          action: () => ipcRenderer.emit('clean-copied-power'),
        },
        {
          label: menuState.copiedEquipmentLabel,
          disabled: !menuState.hasCopiedEquipment,
          action: () => ipcRenderer.emit('clean-copied-equipment'),
        },
      ],
    },
    {
      id: 'navegacao',
      label: 'Navegação',
      disabled: !menuState.inPortfolio,
      items: [
        {
          label: 'Voltar à Home',
          shortcut: 'Ctrl+H',
          disabled: !menuState.inPortfolio,
          action: () => ipcRenderer.emit('back-home'),
        },
        { type: 'separator' },
        {
          label: 'Voltar Aba',
          shortcut: 'Alt+←',
          disabled: !menuState.inPortfolio,
          action: () => ipcRenderer.emit('previous-tab'),
        },
        {
          label: 'Avançar Aba',
          shortcut: 'Alt+→',
          disabled: !menuState.inPortfolio,
          action: () => ipcRenderer.emit('next-tab'),
        },
        { type: 'separator' },
        ...SHEET_TABS.map((tab) => ({
          label: tab.label,
          shortcut: tab.num <= 9 ? `Alt+${tab.num}` : undefined,
          disabled: !menuState.inPortfolio,
          action: () => ipcRenderer.emit('change-tab-manual', tab.num),
        })),
      ],
    },
    {
      id: 'personagens',
      label: 'Personagens',
      disabled: !menuState.inPortfolio,
      items: [
        {
          label: 'Novo Personagem',
          shortcut: 'Alt+N',
          disabled: !menuState.inPortfolio,
          action: () => ipcRenderer.emit('make-new-character'),
        },
        {
          label: 'Duplicar Personagem',
          shortcut: 'Ctrl+D',
          disabled: !menuState.inPortfolio,
          action: () => ipcRenderer.emit('duplicate-character'),
        },
        { type: 'separator' },
        {
          label: 'Exportar Personagem(ns)',
          shortcut: 'Ctrl+E',
          disabled: !menuState.inPortfolio,
          action: () => ipcRenderer.emit('openWindow-export'),
        },
        {
          label: 'Importar Personagem(ns)',
          shortcut: 'Ctrl+I',
          disabled: !menuState.inPortfolio,
          action: () => ipcRenderer.emit('openWindow-import'),
        },
        { type: 'separator' },
        {
          label: 'Reordenar Personagens',
          disabled: !menuState.inPortfolio,
          action: () => ipcRenderer.emit('reorder-chars'),
        },
      ],
    },
    {
      id: 'ajuda',
      label: 'Ajuda',
      items: [
        { label: 'Habilidades', action: () => ipcRenderer.emit('show-abilities-info') },
        { label: 'Defesas', action: () => ipcRenderer.emit('show-defenses-info') },
        { label: 'Perícias', action: () => ipcRenderer.emit('show-skills-info') },
        { label: 'Equipamento', action: () => ipcRenderer.emit('show-equipment-info') },
        { label: 'Complicações', action: () => ipcRenderer.emit('show-complications-info') },
        { type: 'separator' },
        { label: 'Resistência de Materiais', action: () => ipcRenderer.emit('show-materialToughness-info') },
        { label: 'Sentidos', action: () => ipcRenderer.emit('show-senses-info') },
        { label: 'Condições', action: () => ipcRenderer.emit('show-conditions-info') },
      ],
    },
    {
      id: 'sobre',
      label: 'Sobre',
      items: [
        { label: 'Sobre Versão — 2.0.0 Web', action: () => ipcRenderer.emit('show-version') },
        { label: 'Créditos', action: () => ipcRenderer.emit('show-credits') },
      ],
    },
  ];

  return (
    <>
    <nav className="web-menubar" ref={barRef} aria-label="Menu principal">
      <div className="web-menubar__left">
        <button
          type="button"
          className="web-menubar__hamburger"
          onClick={() => setMobileDrawerOpen((v) => !v)}
          aria-label={mobileDrawerOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileDrawerOpen}
        >
          {mobileDrawerOpen ? '✕' : '☰'}
        </button>

        <span className="web-menubar__brand" title="Poder Supremo — Versão Web">
          PS
        </span>

        <div className="web-menubar__groups">
          {menus.map((group) => {
            const isOpen = openMenuId === group.id;
            return (
              <div key={group.id} className="web-menubar__group">
                <button
                  type="button"
                  className={`web-menubar__trigger${isOpen ? ' is-open' : ''}${group.disabled ? ' is-muted' : ''}`}
                  onClick={() => setOpenMenuId(isOpen ? null : group.id)}
                  onMouseEnter={() => {
                    if (openMenuId !== null && openMenuId !== group.id) {
                      setOpenMenuId(group.id);
                    }
                  }}
                >
                  {group.label}
                </button>

                {isOpen && (
                  <div className="web-menubar__dropdown" role="menu">
                    {group.items.map((item, idx) =>
                      item.type === 'separator' ? (
                        <div key={`sep-${idx}`} className="web-menubar__separator" />
                      ) : (
                        <button
                          key={`${group.id}-${idx}`}
                          type="button"
                          role="menuitem"
                          className="web-menubar__item"
                          disabled={item.disabled}
                          onClick={() => runAction(item.action)}
                        >
                          <span className="web-menubar__item-label">{item.label}</span>
                          {item.shortcut && (
                            <kbd className="web-menubar__shortcut">{item.shortcut}</kbd>
                          )}
                        </button>
                      )
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="web-menubar__right">
        <div className="web-menubar__zoom" title="Ajustar escala da interface">
          <button
            type="button"
            className="web-menubar__zoom-btn"
            onClick={() => stepZoom(-1)}
            disabled={uiZoom <= ZOOM_STEPS[0]}
            aria-label="Diminuir escala"
          >
            A-
          </button>
          <button
            type="button"
            className="web-menubar__zoom-val"
            onClick={() => setUiZoom(DEFAULT_ZOOM)}
            title="Resetar escala para o padrão (145%)"
          >
            {Math.round(uiZoom * 100)}%
          </button>
          <button
            type="button"
            className="web-menubar__zoom-btn"
            onClick={() => stepZoom(1)}
            disabled={uiZoom >= ZOOM_STEPS[ZOOM_STEPS.length - 1]}
            aria-label="Aumentar escala"
          >
            A+
          </button>
        </div>

        {menuState.inPortfolio ? (
          <>
            <span className="web-menubar__port-status" title="Portfólio aberto">
              <span className="web-menubar__port-name">
                {menuState.portName || 'Portfólio sem nome'}
              </span>
              {menuState.hasUnsavedChanges ? (
                <span className="web-menubar__badge is-unsaved" title="Há alterações ainda não baixadas em .json">
                  • Não salvo
                </span>
              ) : (
                <span className="web-menubar__badge is-saved">✓ Salvo</span>
              )}
            </span>

            <button
              type="button"
              className="web-menubar__quickbtn"
              onClick={() => ipcRenderer.emit('trigger-saveFast-port')}
              title="Baixar arquivo .json do Portfólio (Ctrl+S)"
            >
              Salvar (.json)
            </button>
          </>
        ) : (
          <span className="web-menubar__env-tag">Mutantes &amp; Malfeitores 3e • Web</span>
        )}
      </div>
    </nav>

    {mobileDrawerOpen && (
      <div
        className="web-mobile-drawer__backdrop"
        onClick={() => setMobileDrawerOpen(false)}
      >
        <aside
          className="web-mobile-drawer"
          onClick={(e) => e.stopPropagation()}
          aria-label="Menu mobile"
        >
          <div className="web-mobile-drawer__header">
            <span className="web-mobile-drawer__title">
              {menuState.inPortfolio
                ? menuState.portName || 'Portfólio'
                : 'Poder Supremo Web'}
            </span>
            <button
              type="button"
              className="web-mobile-drawer__close"
              onClick={() => setMobileDrawerOpen(false)}
              aria-label="Fechar menu"
            >
              ✕
            </button>
          </div>

          <div className="web-mobile-drawer__body">
            {menus.map((group) => {
              const isExpanded = mobileExpandedGroup === group.id;
              return (
                <div key={group.id} className="web-mobile-drawer__section">
                  <button
                    type="button"
                    className={`web-mobile-drawer__group-btn${group.disabled ? ' is-muted' : ''}${isExpanded ? ' is-expanded' : ''}`}
                    onClick={() =>
                      setMobileExpandedGroup(isExpanded ? null : group.id)
                    }
                  >
                    <span>{group.label}</span>
                    <span className="web-mobile-drawer__chevron">
                      {isExpanded ? '▾' : '▸'}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="web-mobile-drawer__items">
                      {group.items.map((item, idx) =>
                        item.type === 'separator' ? (
                          <div key={`msep-${idx}`} className="web-menubar__separator" />
                        ) : (
                          <button
                            key={`m-${group.id}-${idx}`}
                            type="button"
                            className="web-mobile-drawer__item"
                            disabled={item.disabled}
                            onClick={() => runAction(item.action)}
                          >
                            <span>{item.label}</span>
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    )}
    </>
  );
}
