import { nameClamping } from '../StringUtils';
import { toast } from 'react-toastify';

export const _NotificationStyle: React.CSSProperties = { width: '35vw', float: 'right', fontSize: '1.2vw' };

class NotificationHub {
    public style: React.CSSProperties = { width: '35vw', float: 'right', fontSize: '1.2vw' }

    public addedItemNotification(type: string, objectName: string, receiver: string = "lista de poderes do personagem"): void {

        toast.success(<>
            <div className='grid_display'>
                <b>Adicionado Poder {nameClamping(objectName)}!</b>
                <span>{type} "{nameClamping(objectName)}" adicionado em {nameClamping(receiver)}.</span>
            </div>
        </>, 
        {
            position: "bottom-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            style: _NotificationStyle
        });
    }

    public restoredItemNotification(type: string, objectName: string, receiver: string = "lista de poderes do personagem"): void {

        toast.info(<>
            <div className='grid_display'>
                <b>Restaurado {type} {nameClamping(objectName)}!</b>
                <span>{type} "{nameClamping(objectName)}" foi restaurado em {nameClamping(receiver)}.</span>
            </div>
        </>, 
        {
            position: "bottom-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            style: _NotificationStyle
        });
    }

    public invalidCopiedItemNotification(type: string, errorText: string): void {

        toast.warn(<>
            <div className='grid_display'>
                <b>{type} Inválido!</b>
                <span>{errorText}</span>
            </div>
        </>, 
        {
            position: "bottom-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            style: _NotificationStyle
        });
    }

    public newCharacter(characterName: string) {
        toast.success(<>
            <div className="grid_display">
                <b>Adicionado novo personagem</b>
                <span>• {nameClamping(characterName)}</span>
            </div>
        </>, 
        {
            position: "bottom-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            style: this.style
        });
    }

    public duplicatedCharacter(characterName: string) {
        toast.success(<>
            <div className="grid_display">
                <b>Personagem Duplicado</b>
                <span>• {nameClamping(characterName)}</span>
            </div>
        </>, 
        {
            position: "bottom-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            style: this.style
        });
    }
}

export const _NotificationHub: NotificationHub = new NotificationHub();

/**
 * Invoca a Notificação de Adição de um item a alguma estrutura.
 * @param {string} type - O tipo de objeto adicionado (Ex: Poder, Vantagem, etc.).
 * @param {string} objectName - Nome do Item adicionado.
 * @param {string} receiver - Local que recebeu o objeto.
 */
export function addedItemNotification(type: string, objectName: string, receiver: string = "lista de poderes do personagem"): void {

    toast.success(<>
        <div className='grid_display'>
            <b>Adicionado Poder {nameClamping(objectName)}!</b>
            <span>{type} "{nameClamping(objectName)}" adicionado em {nameClamping(receiver)}.</span>
        </div>
    </>, 
    {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: _NotificationStyle
    });
}

/**
 * Invoca a Notificação de Restauração de um item a alguma estrutura.
 * @param {string} type - O tipo de objeto adicionado (Ex: Poder, Vantagem, etc.).
 * @param {string} objectName - Nome do Item adicionado.
 * @param {string} receiver - Local que recebeu o objeto.
 */
export function restoredItemNotification(type: string, objectName: string, receiver: string = "lista de poderes do personagem"): void {

    toast.info(<>
        <div className='grid_display'>
            <b>Restaurado {type} {nameClamping(objectName)}!</b>
            <span>{type} "{nameClamping(objectName)}" foi restaurado em {nameClamping(receiver)}.</span>
        </div>
    </>, 
    {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: _NotificationStyle
    });
}

/**
 * Invoca a Notificação de Invalidez da adição de um item a alguma estrutura.
 * @param {string} type - O tipo de objeto adicionado (Ex: Poder, Vantagem, etc.).
 * @param {string} errorText - Texto de erro.
 */
export function invalidCopiedItemNotification(type: string, errorText: string): void {

    toast.warn(<>
        <div className='grid_display'>
            <b>{type} Inválido!</b>
            <span>{errorText}</span>
        </div>
    </>, 
    {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: _NotificationStyle
    });
}

export function genericSuccess(successText: string = ''): void {
    toast.success(<>
        <div className='grid_display'>
            <b>Sucesso!</b>
            <span>{successText}</span>
        </div>
    </>, 
    {
        position: "bottom-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: _NotificationStyle
    }); 
}

export function genericInfo(infoText: string = ''): void {
    toast.info(<>
        <div className='grid_display'>
            <b>Info...</b>
            <span>{infoText}</span>
        </div>
    </>, 
    {
        position: "bottom-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: _NotificationStyle
    }); 
}

export function genericWarning(warningText: string = ''): void {
    toast.warning(<>
        <div className='grid_display'>
            <b>Aviso!</b>
            <span>{warningText}</span>
        </div>
    </>, 
    {
        position: "bottom-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: _NotificationStyle
    }); 
}

export function genericError(errorText: string = ''): void {
    toast.error(<>
        <div className='grid_display'>
            <b>Erro!</b>
            <span>{errorText}</span>
        </div>
    </>, 
    {
        position: "bottom-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: _NotificationStyle
    }); 
}

export function loadingError(): void {
    toast.error(<>
        <div className='grid_display'>
            <b>Erro!</b>
            <span>Não foi possível carregar sua ficha.</span>
        </div>
    </>, 
    {
        position: "bottom-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: _NotificationStyle
    });   
}