import React from 'react';
import ReactDOM from 'react-dom';

import './style.css';

interface modalProps {
    show:           boolean;
    children:       any;
    title?:         string;
    closeButton?:   boolean;
    onConfirm?:     any;
    onClose:        any;
}

export default function Modal(props: modalProps) {

    if(!props.show) return null;

    return ReactDOM.createPortal(<>
    <div className="modal" onClick={props.onClose}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
                {(props.title) && <span className="modal-title">{props.title}</span>}
                <button className='dangerButton' onClick={props.onClose}>X</button>
            </div>
            <div className="modal-body">{props.children}</div>
            {(props.onConfirm) && <>
                <div className="modal-footer">
                    <button className="confirmButton" onClick={props.onClose}>
                        Pronto
                    </button>
                </div>
            </>}
        </div>
    </div>
    </>, document.body);
}