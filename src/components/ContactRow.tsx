import { Icon } from './Icon';
import * as React from 'react';
import { Contact } from '../types';

interface ContactRowProps {
  key?: React.Key;
  contact: Contact;
  onEdit: (c: any) => void;
  onDelete: (id: string) => void;
  readOnly?: boolean;
}

export const ContactRow = ({ contact, onEdit, onDelete, readOnly = false }: ContactRowProps) => (
  <tr className="hover:bg-slate-50 group border-b border-slate-100 last:border-0 break-inside-avoid">
    <td className="p-4 align-top">
      <span className="font-bold text-blue-900 bg-blue-50 px-2 py-1 rounded text-sm">{contact.sigla}</span>
    </td>
    <td className="p-4 align-top">
      <div className="font-medium text-slate-800">{contact.nome}</div>
      {contact.gerente && <div className="text-xs text-slate-500 flex items-center gap-1 mt-1 whitespace-pre-line"><Icon name="user" size={12} className="shrink-0"/> {contact.gerente}</div>}
    </td>
    <td className="p-4 align-top text-sm text-slate-600 whitespace-nowrap">{contact.telefone}</td>
    <td className="p-4 align-top text-sm text-slate-600 max-w-[200px] break-words">{contact.email}</td>
    <td className="p-4 align-top text-sm text-slate-600">
      <div className="line-clamp-2" title={contact.predio}>{contact.predio}</div>
      <div className="text-xs text-slate-400 mt-0.5">
        {[contact.andar ? `Andar: ${contact.andar}` : '', contact.sala ? `Sala: ${contact.sala}` : ''].filter(Boolean).join(' - ')}
      </div>
    </td>
    {!readOnly && (
      <td className="p-4 align-top text-right w-24 no-print">
        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => onEdit(contact)} className="p-1.5 hover:bg-blue-100 text-blue-600 rounded">
            <Icon name="edit" size={16} />
          </button>
          <button onClick={() => onDelete(contact.id)} className="p-1.5 hover:bg-red-100 text-red-600 rounded">
            <Icon name="trash" size={16} />
          </button>
        </div>
      </td>
    )}
  </tr>
);
