export enum OrderSide {
  BUY = 'BUY',
  SELL = 'SELL',
}

export enum OrderType {
  MARKET = 'MARKET',
  LIMIT = 'LIMIT',
}

export interface OrderFormValues {
  symbol: string;
  side: OrderSide;
  type: OrderType;
  quantity: string;
  price: string;
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  type: 'info' | 'success' | 'error' | 'request';
  message: string;
  details?: any;
}

export interface GeneratedFile {
  filename: string;
  language: string;
  content: string;
}
