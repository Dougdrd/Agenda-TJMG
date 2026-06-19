import * as React from 'react';
import { Icon } from './Icon';
import { Contact } from '../types';

interface ContactCardProps {
  key?: React.Key;
  contact: Contact;
  onEdit: (c: any) => void;
  onDelete: (id: string) => void;
  readOnly?: boolean;
}

export const ContactCard = ({ contact, onEdit, onDelete, readOnly = false }: ContactCardProps) => (
  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow duration-200 flex flex-col justify-between h-full group break-inside-avoid">
    <div>
      <div className="flex justify-between items-start mb-3">
        <div className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">
          {contact.sigla}
        </div>
        {!readOnly && (
          <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2 no-print">
            <button onClick={() => onEdit(contact)} className="text-slate-400 hover:text-blue-600 p-1">
              <Icon name="edit" size={16} />
            </button>
            <button onClick={() => onDelete(contact.id)} className="text-slate-400 hover:text-red-600 p-1">
              <Icon name="trash" size={16} />
            </button>
          </div>
        )}
      </div>
      
      <h3 className="text-lg font-bold text-slate-800 leading-tight mb-1">{contact.nome}</h3>
      {contact.gerente && (
        <p className="text-sm text-slate-500 flex items-center gap-1 mb-3 whitespace-pre-line">
          <Icon name="user" size={14} className="shrink-0 mt-0.5" /> 
          <span>{contact.gerente.replace(/\n/g, ' / ')}</span>
        </p>
      )}

      <div className="space-y-2 mt-4">
        {contact.telefone && (
          <div className="flex items-start gap-2 text-sm text-slate-600">
            <Icon name="phone" size={16} className="text-blue-500 mt-0.5 shrink-0" />
            <span>{contact.telefone}</span>
          </div>
        )}
        {contact.email && (
          <div className="flex items-start gap-2 text-sm text-slate-600">
            <Icon name="mail" size={16} className="text-blue-500 mt-0.5 shrink-0" />
            <a href={`mailto:${contact.email}`} className="hover:text-blue-700 truncate break-all">
              {contact.email}
            </a>
          </div>
        )}
        {(contact.predio || contact.andar || contact.sala) && (
          <div className="flex items-start gap-2 text-sm text-slate-600">
            <Icon name="mapPin" size={16} className="text-blue-500 mt-0.5 shrink-0" />
            <div>
              {contact.predio}
              {(contact.andar || contact.sala) && (
                <span className="block text-xs text-slate-400">
                  {[contact.andar ? `${contact.andar} Andar` : '', contact.sala ? `Sala ${contact.sala}` : ''].filter(Boolean).join(' • ')}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
);
