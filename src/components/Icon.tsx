import * as React from 'react';
import { 
    Search, Plus, Pencil, Trash2, Printer, Save, X, Building2, Phone, Mail, User, MapPin, Table, RefreshCw, LayoutGrid, List, AlertTriangle 
} from 'lucide-react';

interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

const iconMap: Record<string, React.ElementType> = {
  search: Search,
  plus: Plus,
  edit: Pencil,
  trash: Trash2,
  printer: Printer,
  save: Save,
  x: X,
  building: Building2,
  phone: Phone,
  mail: Mail,
  user: User,
  mapPin: MapPin,
  sheet: Table,
  refresh: RefreshCw,
  grid: LayoutGrid,
  list: List,
  warning: AlertTriangle
};

export const Icon = ({ name, size = 20, className = "" }: IconProps) => {
  const IconComponent = iconMap[name];
  return IconComponent ? <IconComponent size={size} className={className} /> : null;
};
