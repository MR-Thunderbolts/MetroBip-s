export interface Mission {
  id: string;
  title: string;
  description: string;
  points: number;
  iconType: 'donate' | 'culture' | 'history' | 'event';
  actionLabel: string;
  progress?: string;
  status: 'Active' | 'Completed' | 'History';
}

export interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'success' | 'alert' | 'promo' | 'info';
  isUnread: boolean;
}

export interface Transaction {
  id: string;
  event: string;
  date: string;
  status: 'Acreditado' | 'Pendiente' | 'Rechazado';
  transactionId: string;
  amount: number;
}

export interface Reward {
  id: string;
  title: string;
  description: string;
  cost: number;
  category: 'Transporte' | 'Comida' | 'Entretenimiento' | 'Shopping';
  image?: string;
  partnerName: string;
}

export interface Movement {
  id: string;
  title: string;
  date: string;
  amount: string; // e.g. "- $720" or "+ 500 pts"
  type: 'expense' | 'income' | 'points_earned' | 'points_spent';
  icon: string;
}