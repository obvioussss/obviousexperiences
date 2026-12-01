'use client';

import {useEffect, useId, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import type {Lang} from '@/lib/experience/content';

export function InterfacePreview({lang}: {lang: Lang}) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const fr = lang === 'fr';

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current?.showModal();
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus({preventScroll: true});
  }

  return <>
    <button ref={trigger} type="button" className="interface-trigger" aria-haspopup="dialog" onClick={() => setOpen(true)}>{fr ? 'Une interface' : 'A live interface'}</button>
    {open && createPortal(<dialog ref={dialog} className="interface-dialog" aria-labelledby={titleId} onClose={close} onKeyDown={event => {
      if (event.key === 'Tab') {
        event.preventDefault();
        dialog.current?.querySelector<HTMLButtonElement>('.interface-close')?.focus();
      }
    }} onClick={event => {
      if (event.target !== event.currentTarget) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.current?.close();
    }}>
      <header className="interface-dialog-header">
        <div><span className="mono">PORTAL / 03</span><h2 id={titleId}>{fr ? 'L’interface de modération' : 'The moderation interface'}</h2></div>
        <button type="button" className="interface-close mono" autoFocus onClick={() => dialog.current?.close()}>{fr ? 'Fermer' : 'Close'} <span aria-hidden="true">×</span></button>
      </header>
      <figure>
        <img src="/media/portal/moderation-interface.png" width="2940" height="1594" alt={fr ? 'Interface Portal : validation ou refus des propositions, file d’attente et durée de diffusion.' : 'Portal interface: approve or reject prompts, manage the queue and set display duration.'}/>
        <figcaption className="mono">{fr ? 'Valider. Prioriser. Piloter la diffusion.' : 'Approve. Prioritise. Control the display.'}</figcaption>
      </figure>
    </dialog>, document.body)}
  </>;
}
