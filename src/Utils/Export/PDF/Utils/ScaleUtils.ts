var resizeTimeoutPanel: NodeJS.Timeout;
var resizeTimeoutBiggerView: NodeJS.Timeout;
var resizeTimeoutExport: NodeJS.Timeout;
var resizeQuizTimeout: NodeJS.Timeout;

// Função para escalar o elemento filho
function scalePanel (): void {
    let parent = document.querySelector('#resume-body') as HTMLElement;
    let child = parent?.querySelector('.character-sheet') as HTMLElement;
    
    if (parent && child) {
        let parentWidth = parent.offsetWidth;
        let scaleValue = parentWidth / 830; // 100 é a largura original do filho; 1000 dá bom e 1070 dá direitinho
        child.style.transform = `scale(${scaleValue})`;
    }
};

function scaleBiggerPanel(): void {
    let parent = document.getElementById('panel__sheet_modal') as HTMLElement;
    let child = parent?.querySelector('.character-sheet') as HTMLElement;
    
    if (parent && child) {
        let parentWidth = parent.offsetWidth;
        let scaleValue = parentWidth / 830; // 100 é a largura original do filho; 850 dá direitinho
        child.style.transform = `scale(${scaleValue})`;
        child.style.transformOrigin = `top left`;
    }
}

export function scaleExportPanel(): void {
    let parent = document.getElementById('sheets_preview') as HTMLElement;
    let children = parent?.querySelectorAll('.character-sheet');
    let currentTop = 0; // Controla a posição acumulada de cada ficha
    
    if (parent && children) {
        let parentWidth = parent.offsetWidth;
        let scaleValue = parentWidth / 850; // Ajuste de escala
        Array.from(children).forEach((child) => {
            // Obter as dimensões antes da transformação

            (child as HTMLElement).style.transform = `scale(${scaleValue})`;
            (child as HTMLElement).style.transformOrigin = `top left`;
            
            // Obter as novas dimensões após a transformação
            const scaledRect = child.getBoundingClientRect();
            const scaledHeight = scaledRect.height; // Altura do elemento após o scale
            
            // Ajustar a posição do elemento
            (child as HTMLElement).style.position = 'absolute';
            (child as HTMLElement).style.left = `10px`; // Mantém à esquerda
            (child as HTMLElement).style.top = `${currentTop}px`; // Posiciona de acordo com o deslocamento acumulado
            
            // Atualiza o currentTop com a altura atual + algum espaçamento (se necessário)
            currentTop += scaledHeight + 20; // 20px de margem entre as fichas
        });
    }
}

export function scaleQuizPanel(): void {
    let parent = document.getElementById('quiz_end__char_sheet') as HTMLElement;
    let children = parent?.querySelectorAll('.character-sheet');
    let currentTop = 0; // Controla a posição acumulada de cada ficha
    
    if (parent && children) {
        let parentWidth = parent.offsetWidth;
        let scaleValue = parentWidth / 850; // Ajuste de escala
        Array.from(children).forEach((child) => {
            // Obter as dimensões antes da transformação

            (child as HTMLElement).style.transform = `scale(${scaleValue})`;
            (child as HTMLElement).style.transformOrigin = `top left`;
            
            // Obter as novas dimensões após a transformação
            const scaledRect = child.getBoundingClientRect();
            const scaledHeight = scaledRect.height; // Altura do elemento após o scale
            
            // Ajustar a posição do elemento
            (child as HTMLElement).style.position = 'absolute';
            (child as HTMLElement).style.left = `10px`; // Mantém à esquerda
            (child as HTMLElement).style.top = `${currentTop}px`; // Posiciona de acordo com o deslocamento acumulado
            
            // Atualiza o currentTop com a altura atual + algum espaçamento (se necessário)
            currentTop += scaledHeight + 20; // 20px de margem entre as fichas
        });
    }
}

export const handleResizePanel = () => {
    clearTimeout(resizeTimeoutPanel); // Limpa o timeout anterior
    resizeTimeoutPanel = setTimeout(scalePanel, 200); // Chama a função após 200ms de inatividade
};

export const handleResizeBigger = () => {
    clearTimeout(resizeTimeoutBiggerView); // Limpa o timeout anterior
    resizeTimeoutBiggerView = setTimeout(scaleBiggerPanel, 200); // Chama a função após 200ms de inatividade
};

export const handleResizeExport = () => {
    clearTimeout(resizeTimeoutExport); // Limpa o timeout anterior
    resizeTimeoutExport = setTimeout(scaleExportPanel, 200); // Chama a função após 200ms de inatividade
};

export const handleResizeQuiz = () => {
    clearTimeout(resizeTimeoutExport); // Limpa o timeout anterior
    resizeTimeoutExport = setTimeout(scaleQuizPanel, 200); // Chama a função após 200ms de inatividade
};