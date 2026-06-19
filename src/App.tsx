import { useState, useEffect, useMemo } from 'react';
import { Icon } from './components/Icon';
import { Modal } from './components/Modal';
import { ContactCard } from './components/ContactCard';
import { ContactRow } from './components/ContactRow';
import { Contact } from './types';

// --- CONFIGURAÇÃO PADRÃO ---
const DEFAULT_SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQWCP-PGae9ejf4bg2MxsPZt9JcWMIEtNEqsGzeBwy4_yFDtL6uerSPTupPYbQlBVrM4mn-NFKX74DM/pub?output=csv";

// --- DADOS ---
const INITIAL_CSV_DATA = `"TRIBUNAL DE JUSTIÇA DO ESTADO DE MINAS GERAIS
Coordenação de Controle da Prestação de Serviços Gerais
Setor Responsável: COTERC-TELEFONIA - 3237-6102",,,,,,,
,,,,,,,
Siglas TJMG,Nome completo,Telefone,Gerente,Andar,Sala,Prédio,E-mail
AGF,Assessoria de Governança Financeira,3207-7930,Elizete Augusta da Silva Santos,12º,,"Rua Gonçalves Dias, 1260 - Funcionários",
ASCONT,Assessoria Técnica e Jurídica de Contratações,3249-8027,Kelly Soares de Matos Silva,3º,,"Rua Gonçalves Dias, 1260 - Funcionários",ascont@tjmg.jus.br
ASCOP,Assessoria das Comissões Permanentes,3254-3275,Lívia Fonseca Mendes de Faria,2º,,"Afonso Pena ,4001",segove@tjmg.jus.br
ASDEF,Assessoria Especial da Diretoria Executiva de Finanças,3207-7930 / 3207-7942,"José Carlos Aves Alberto da Silva Vieira",12º,,"Rua Gonçalves Dias, 1260 - Funcionários",
ASFIN,Assessoria Técnica e Jurídica de Finanças,3207-7908,Filipe Filgueiras Moreira,12º,,"Rua Gonçalves Dias, 1260 - Funcionários",
SEGOVE,Secretaria de Governança e Gestão Estratégica,3254-3218,Guilherme Augusto Mendes do Valle,12º,,"Afonso Pena ,4001",segove@tjmg.jus.br
SEJUD,Superintendência Judiciária,,,12º,,"Afonso Pena ,4001",gavip1@tjmg.jus.br`;

const DIRFIN_CONTACTS_RAW = [
    ['DIRFIN', 'Portaria', '3207-7956', ''],
    ['DIRFIN', 'Telefonia', '3207-6100', ''],
    ['DIRETORIA', 'Eduardo Codo', '7963', '12º'],
    ['DIRETORIA', 'Angelica', '7962', '12º'],
    ['ASDEF', 'José Carlos', '7986', '12º'],
    ['ASDEF', 'Roxana', '7947', '12º'],
    ['ASDEF', 'Alberto', '7991', '12º'],
    ['AGF', 'Elizete', '7933', '12º'],
    ['GERÊNCIA', 'GEFIN - Guilherme', '7945', '12º'],
    ['GERÊNCIA', 'GEREC - Leonardo', '7964', '12º'],
    ['GERÊNCIA', 'GECON - Fabrício', '7958', '12º'],
    ['GERÊNCIA', 'GEFID - Viviane', '7965', '12º'],
    ['APOIO DIRFIN', 'Jeni', '7930', '11º'],
    ['COPEA', 'Vinícius (Coordenador) / Rogger', '7921', '11º'],
    ['COPEA', 'Fábio / Daniela', '7966', '11º'],
    ['COPEA', 'Sarto / Magna', '7970', '11º'],
    ['COPEA', 'Júlio / Mateus', '7931', '11º'],
    ['COPLAR', 'Luiza', '7967', '11º'],
    ['COPLAR', 'Lis / Abner / Roberto / Gislane', '7969', '11º'],
    ['COPLAR', 'Luan / Kátia', '7932', '11º'],
    ['ASFIN', 'Bruno', '7944', '11º'],
    ['ASFIN', 'Filipe / Tamyris', '7954', '11º'],
    ['ASFIN', 'Brunna Brito / Ludimila', '7908', '11º'],
    ['COAFI', 'Adriano (Coordenador)', '7928', '11º'],
    ['COAFI', 'Walter', '7981', '11º'],
    ['COAFI', 'Alecsandro', '', '11º'],
    ['CODES', 'Radamesy (Coordenador)', '7948', '10º'],
    ['CODES', 'Amanda / Daniele / Isabela', '7950', '10º'],
    ['CODES', 'Paula / Nilza / Gabriel', '7946', '10º'],
    ['CODES', 'Fernanda / Jacqueline', '7949', '10º'],
    ['CODES', 'João Pedro', '7951', '10º'],
    ['CODES', 'Alessandra', '7953', '10º'],
    ['CODES', 'Carlos / Lindalva', '7952', '10º'],
    ['CODES', 'Mirella', '7957', '10º'],
    ['CONTROL', 'Lilian (Coordenadora)', '7960', '10º'],
    ['CONTROL', 'Nádia / Helen / Laryssa', '7959', '10º'],
    ['CONTROL', 'Laís / Osvaldo', '7992', '10º'],
    ['CONTROL', 'Neide / Alexandre', '7961', '10º'],
    ['CONTROL', 'Daniela Helena', '7975', '10º'],
    ['COAPI', 'Daniela Gomes', '7955', '10º'],
    ['COAPI', 'Andrea', '7955', '10º'],
    ['COAPI', 'Lyvia', '7955', '10º'],
    ['CEFID', 'Tatiana (Coordenadora)', '7910', '9º'],
    ['CEFID', 'Pedro', '7968', '9º'],
    ['CEFID', 'Rigner', '7977', '9º'],
    ['CEFID', 'Lucas', '7976', '9º'],
    ['CEFID', 'Renata', '7978', '9º'],
    ['CEFID', 'Kelly Cristine', '7934', '9º'],
    ['COFIN', 'Sormany (Coordenador)', '7935', '9º'],
    ['COFIN', 'Helmar', '7937', '9º'],
    ['COFIN', 'Clicia', '7943', '9º'],
    ['COFIN', 'Juliane / Pedro', '7942', '9º'],
    ['COFIN', 'Gabriela', '7939', '9º'],
    ['COFIN', 'Pedro', '7942', '9º'],
    ['COFIN', 'Marina / Denise', '7941', '9º'],
    ['COFIN', 'Dara', '7940', '9º'],
    ['COFIS', 'Lucia (Coordenadora) / Marcus / Luciana', '7926', '8º'],
    ['COFIS', 'Elcio / Desirré', '7927', '8º'],
    ['COFIS', 'Regina Naves / Gleidiane', '7929', '8º'],
    ['COFIS', 'Karen / Isabela', '7972', '8º'],
    ['COFIS', 'Mariana', '7936', '8º'],
    ['COFIS', 'Evânia / Cinthia', '7938', '8º'],
    ['COFIS', 'Regina Silva', '7982', '8º'],
    ['COFIS', 'Roberya', '7983', '8º'],
    ['CEOR', 'Maristela (Coordenadora)', '7923', '8º'],
    ['CEOR', 'Patrícia Araújo', '7922', '8º'],
    ['CEOR', 'Samanta', '7925', '8º'],
    ['CEOR', 'Douglas / Natan / Fernanda / Gustavo', '7924', '8º']
];

const normalizeDirfinContact = (contact: any) => {
    let sigla = contact.sigla || '';
    let nome = contact.nome || '';
    let gerente = contact.gerente || '';

    if (sigla === 'GERÊNCIA') {
        const match = nome.match(/^([A-Z]{4,5})\s+-\s+(.+)$/);
        if (match) {
            sigla = match[1];
            nome = match[2].trim();
            gerente = 'Gerente';
        }
    }

    if (/coordenadora/i.test(nome)) {
        gerente = 'Coordenadora';
        nome = nome.replace(/\s*\(Coordenadora\)\s*/gi, ' ');
    } else if (/coordenador/i.test(nome)) {
        gerente = 'Coordenador';
        nome = nome.replace(/\s*\(Coordenador\)\s*/gi, ' ');
    }

    if (/gerente/i.test(nome)) {
        gerente = 'Gerente';
        nome = nome.replace(/\s*\(Gerente\)\s*/gi, ' ');
    }

    if (sigla === 'DIRETORIA' && /codo/i.test(nome)) {
        gerente = 'Diretor';
    }

    if (sigla === 'ASFIN' && /\bbruno\b/i.test(nome)) {
        gerente = 'Assessor Jurídico';
    }

    if (sigla === 'ASFIN' && /\bfilipe\b/i.test(nome)) {
        gerente = 'Assessor Técnico';
    }

    return {
        ...contact,
        sigla,
        nome: nome.replace(/\s*\/\s*/g, ' / ').replace(/\s{2,}/g, ' ').trim(),
        gerente
    };
};

const INITIAL_DIRFIN = DIRFIN_CONTACTS_RAW.map(([sigla, nome, telefone, andar], index) => ({
    id: `dirfin-${index + 1}`,
    sigla,
    nome,
    telefone,
    gerente: '',
    andar,
    sala: '',
    predio: 'RAMAIS DIRFIN',
    email: ''
})).map(normalizeDirfinContact);

export default function App() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [dirfinContacts, setDirfinContacts] = useState<any[]>(() => {
    const saved = localStorage.getItem('tjmg_dirfin_contacts');
    return saved ? JSON.parse(saved) : INITIAL_DIRFIN;
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('agenda');
  const [viewMode, setViewMode] = useState('list');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<any>(null);
  
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [sheetUrl, setSheetUrl] = useState(DEFAULT_SHEET_URL);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
      sigla: '', nome: '', telefone: '', gerente: '', 
      andar: '', sala: '', predio: '', email: ''
  });

  const parseCSV = (text: string) => {
    const rows: string[][] = [];
    let currentRow: string[] = [];
    let currentCell = '';
    let inQuote = false;
    
    const cleanText = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    
    for (let i = 0; i < cleanText.length; i++) {
        const char = cleanText[i];
        const nextChar = cleanText[i + 1];
        
        if (char === '"') {
            if (inQuote && nextChar === '"') {
                currentCell += '"';
                i++; 
            } else {
                inQuote = !inQuote;
            }
        } else if (char === ',' && !inQuote) {
            currentRow.push(currentCell.trim());
            currentCell = '';
        } else if (char === '\n' && !inQuote) {
            currentRow.push(currentCell.trim());
            if (currentRow.length > 0) rows.push(currentRow);
            currentRow = [];
            currentCell = '';
        } else {
            currentCell += char;
        }
    }
    if (currentCell || currentRow.length > 0) {
        currentRow.push(currentCell.trim());
        rows.push(currentRow);
    }

    let headerIndex = -1;
    for (let i = 0; i < Math.min(rows.length, 15); i++) {
        const rowStr = rows[i].join(' ').toLowerCase();
        if (rowStr.includes('sigla') && rowStr.includes('nome')) {
            headerIndex = i;
            break;
        }
    }

    const startIndex = headerIndex === -1 ? 1 : headerIndex + 1;

    const data = [];
    for (let i = startIndex; i < rows.length; i++) {
        const row = rows[i];
        if (row.length < 2) continue; 

        data.push({
            id: Date.now() + i,
            sigla: row[0] || '',
            nome: row[1] || '',
            telefone: row[2] || '',
            gerente: row[3] ? row[3].trim() : '',
            andar: row[4] || '',
            sala: row[5] || '',
            predio: row[6] || '',
            email: row[7] || ''
        });
    }
    return data;
  };

  useEffect(() => {
    const savedContacts = localStorage.getItem('tjmg_agenda_contacts');
    const savedUrl = localStorage.getItem('tjmg_sheet_url');

    const urlToUse = savedUrl || DEFAULT_SHEET_URL;
    setSheetUrl(urlToUse);

    if (savedContacts) {
        setContacts(JSON.parse(savedContacts));
    } else {
        fetchFromGoogleSheets(urlToUse);
    }
  }, []);

  useEffect(() => {
    if (contacts.length > 0) localStorage.setItem('tjmg_agenda_contacts', JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem('tjmg_dirfin_contacts', JSON.stringify(dirfinContacts));
  }, [dirfinContacts]);

  const fetchFromGoogleSheets = async (urlOverride: string | null = null) => {
    const targetUrl = urlOverride || sheetUrl;
    if (!targetUrl) return;

    setLoading(true);
    try {
        const response = await fetch(targetUrl);
        if (!response.ok) throw new Error('Erro HTTP: ' + response.status);
        
        const text = await response.text();
        
        if (text.trim().startsWith('<!DOCTYPE html>') || text.includes('<html')) {
            throw new Error('O link retornou uma página web, não CSV.');
        }

        const newData = parseCSV(text);
        if (newData.length === 0) throw new Error('Nenhum dado encontrado no CSV.');

        setContacts(newData);
        localStorage.setItem('tjmg_sheet_url', targetUrl);
        if(!urlOverride) setIsSettingsOpen(false);
    } catch (error: any) {
        console.error(error);
        alert(`Erro ao importar:\n${error.message}`);
    } finally {
        setLoading(false);
    }
  };

  const handleOpenModal = (contact: Contact | null = null) => {
    if (contact) {
        setEditingContact(contact);
        setFormData(contact);
    } else {
        setEditingContact(null);
        setFormData({
            sigla: '', nome: '', telefone: '', gerente: '', 
            andar: '', sala: '', predio: '', email: ''
        });
    }
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Excluir este registro?')) {
        if (activeTab === 'dirfin') {
            setDirfinContacts(dirfinContacts.filter(c => c.id !== id));
        } else {
            setContacts(contacts.filter(c => c.id !== id));
        }
    }
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (activeTab === 'dirfin') {
        const normalized = normalizeDirfinContact(formData);
        if (editingContact) {
            setDirfinContacts(dirfinContacts.map(c => c.id === editingContact.id ? { ...normalized, id: c.id } : c));
        } else {
            setDirfinContacts([...dirfinContacts, { ...normalized, id: `dirfin-${Date.now()}` }]);
        }
    } else {
        if (editingContact) {
            setContacts(contacts.map(c => c.id === editingContact.id ? { ...formData, id: c.id } : c));
        } else {
            setContacts([...contacts, { ...formData, id: Date.now() }]);
        }
    }
    setIsModalOpen(false);
  };

  const filteredContacts = useMemo(() => {
    const activeContacts = activeTab === 'dirfin' ? dirfinContacts : contacts;
    if (!searchTerm) return activeContacts;
    const lowerSearch = searchTerm.toLowerCase();
    return activeContacts.filter((c: any) => 
        c.sigla.toLowerCase().includes(lowerSearch) ||
        c.nome.toLowerCase().includes(lowerSearch) ||
        (c.gerente && c.gerente.toLowerCase().includes(lowerSearch)) ||
        (c.telefone && c.telefone.includes(searchTerm)) ||
        (c.andar && c.andar.toLowerCase().includes(lowerSearch)) ||
        (c.predio && c.predio.toLowerCase().includes(lowerSearch))
    );
  }, [activeTab, dirfinContacts, contacts, searchTerm]);

  return (
    <div className="min-h-screen pb-20 bg-slate-50">
        <header className="bg-gradient-to-r from-blue-900 to-blue-800 text-white shadow-lg no-print">
            <div className="container mx-auto px-4 py-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                            <Icon name="building" size={32} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">{activeTab === 'dirfin' ? 'RAMAIS DIRFIN' : 'Agenda TJMG'}</h1>
                            <p className="text-blue-200 text-sm">{activeTab === 'dirfin' ? 'Ramais internos da Diretoria Executiva de Finanças' : 'Lista Telefônica e Ramais'}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <div className="relative flex-1 md:w-80">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-300">
                                <Icon name="search" size={18} />
                            </span>
                            <input type="text" placeholder="Pesquisar..." className="w-full pl-10 pr-4 py-2.5 bg-blue-950/30 border border-blue-700/50 rounded-lg text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                        </div>
                        <button onClick={() => handleOpenModal()} className="bg-blue-500 hover:bg-blue-400 text-white p-2.5 rounded-lg transition-colors shadow-lg">
                            <Icon name="plus" size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </header>

        <div className="bg-white border-b border-slate-200 sticky top-0 z-30 no-print shadow-sm">
            <div className="container mx-auto px-4 py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <div className="bg-slate-100 p-1 rounded-lg flex">
                        <button onClick={() => setActiveTab('agenda')} className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'agenda' ? 'bg-white shadow text-blue-700' : 'text-slate-500 hover:text-slate-700'}`}>Agenda TJMG</button>
                        <button onClick={() => setActiveTab('dirfin')} className={`px-3 py-1.5 rounded-md text-sm font-bold transition-all flex items-center gap-1.5 border ${activeTab === 'dirfin' ? 'bg-emerald-700 text-white border-emerald-700 shadow-md ring-2 ring-emerald-200' : 'bg-emerald-50 text-emerald-800 border-emerald-200 shadow-sm hover:bg-emerald-100 hover:text-emerald-900'}`}>
                            <Icon name="phone" size={14} /> RAMAIS DIRFIN
                        </button>
                    </div>
                    <div className="text-sm text-slate-500 font-medium">{filteredContacts.length} registros</div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="bg-slate-100 p-1 rounded-lg flex mr-2">
                        <button onClick={() => setViewMode('list')} className={`p-1.5 rounded-md transition-all ${viewMode === 'list' ? 'bg-white shadow text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}>
                            <Icon name="list" size={18} />
                        </button>
                        <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white shadow text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}>
                            <Icon name="grid" size={18} />
                        </button>
                    </div>
                    <button onClick={() => window.print()} className="flex items-center gap-2 px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors text-sm border hover:border-slate-200">
                        <Icon name="printer" size={16} /> <span className="hidden sm:inline">Imprimir</span>
                    </button>
                    {activeTab !== 'dirfin' && (
                        <button onClick={() => setIsSettingsOpen(true)} className="flex items-center gap-2 px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors text-sm border hover:border-slate-200">
                            <Icon name="sheet" size={16} /> <span className="hidden sm:inline">Planilha</span>
                        </button>
                    )}
                </div>
            </div>
        </div>

        <main className="container mx-auto px-4 py-8">
            {filteredContacts.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300 no-print">
                    <h3 className="text-lg font-medium text-slate-900">Nenhum setor encontrado</h3>
                </div>
            ) : viewMode === 'list' ? (
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-slate-50 text-slate-600 text-xs uppercase font-semibold border-b border-slate-200">
                          <tr>
                              <th className="p-4">Sigla</th>
                              <th className="p-4">Setor / Gerente</th>
                              <th className="p-4">Telefone</th>
                              <th className="p-4">E-mail</th>
                              <th className="p-4">Localização</th>
                              <th className="p-4 w-24 text-right no-print">Ações</th>
                          </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                          {filteredContacts.map(c => (
                              <ContactRow key={c.id} contact={c} onEdit={handleOpenModal} onDelete={handleDelete} />
                          ))}
                      </tbody>
                  </table>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredContacts.map(c => (
                        <ContactCard key={c.id} contact={c} onEdit={handleOpenModal} onDelete={handleDelete} />
                    ))}
                </div>
            )}
        </main>

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingContact ? "Editar" : "Novo"}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input required className="w-full p-2 border border-slate-300 rounded" placeholder="Sigla" value={formData.sigla} onChange={e => setFormData({...formData, sigla: e.target.value})} />
                <input required className="w-full p-2 border border-slate-300 rounded" placeholder="Nome" value={formData.nome} onChange={e => setFormData({...formData, nome: e.target.value})} />
                <input className="w-full p-2 border border-slate-300 rounded" placeholder="Telefone" value={formData.telefone} onChange={e => setFormData({...formData, telefone: e.target.value})} />
                <input className="w-full p-2 border border-slate-300 rounded" placeholder="Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                <textarea className="w-full p-2 border border-slate-300 rounded" placeholder="Gerente" value={formData.gerente} onChange={e => setFormData({...formData, gerente: e.target.value})} />
                <input className="w-full p-2 border border-slate-300 rounded" placeholder="Prédio" value={formData.predio} onChange={e => setFormData({...formData, predio: e.target.value})} />
                <input className="w-full p-2 border border-slate-300 rounded" placeholder="Andar" value={formData.andar} onChange={e => setFormData({...formData, andar: e.target.value})} />
                <button className="w-full p-2 bg-blue-600 text-white rounded">Salvar</button>
            </form>
        </Modal>

        <Modal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} title="Configurar Planilha">
            <input className="w-full p-2 border border-slate-300 rounded" value={sheetUrl} onChange={e => setSheetUrl(e.target.value)} />
            <button onClick={() => fetchFromGoogleSheets()} className="w-full p-2 mt-4 bg-green-600 text-white rounded">Sincronizar</button>
        </Modal>
    </div>
  );
}
