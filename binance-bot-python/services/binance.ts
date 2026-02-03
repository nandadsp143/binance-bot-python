import { OrderFormValues, OrderType } from '../types';
import { logger } from './logger';

const BASE_URL = 'https://testnet.binancefuture.com';

// Helper to encode query string
const buildQueryString = (params: Record<string, string | number | boolean>) => {
  return Object.entries(params)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');
};

// Helper for HMAC-SHA256 signature using Web Crypto API
const hmacSha256 = async (key: string, message: string): Promise<string> => {
  const encoder = new TextEncoder();
  const keyData = encoder.encode(key);
  const msgData = encoder.encode(message);

  const cryptoKey = await window.crypto.subtle.importKey(
    'raw',
    keyData,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const signature = await window.crypto.subtle.sign('HMAC', cryptoKey, msgData);
  return Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
};

export const placeOrder = async (
  apiKey: string,
  apiSecret: string,
  values: OrderFormValues
) => {
  if (!apiKey || !apiSecret) {
    logger.log('error', 'Missing API Credentials', 'Please enter your API Key and Secret in Settings.');
    throw new Error('Missing API Credentials');
  }

  const endpoint = '/fapi/v1/order';
  const timestamp = Date.now();
  
  const params: Record<string, string | number | boolean> = {
    symbol: values.symbol.toUpperCase(),
    side: values.side,
    type: values.type,
    quantity: values.quantity,
    timestamp: timestamp,
  };

  if (values.type === OrderType.LIMIT) {
    params.price = values.price;
    params.timeInForce = 'GTC';
  }

  const queryString = buildQueryString(params);
  
  try {
    const signature = await hmacSha256(apiSecret, queryString);
    const fullQuery = `${queryString}&signature=${signature}`;
    const url = `${BASE_URL}${endpoint}?${fullQuery}`;

    logger.log('request', `POST ${endpoint}`, { params });

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-MBX-APIKEY': apiKey,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      logger.log('error', `API Error: ${data.msg || response.statusText}`, data);
      throw new Error(data.msg || 'API Request Failed');
    }

    logger.log('success', 'Order Placed Successfully', {
      orderId: data.orderId,
      symbol: data.symbol,
      status: data.status,
      executedQty: data.executedQty,
      avgPrice: data.avgPrice
    });

    return data;
  } catch (error: any) {
    // Handle CORS specifically for this demo
    if (error.message === 'Failed to fetch') {
      logger.log('error', 'Network/CORS Error', 'Binance API blocks direct browser calls. Use the Python Generator tab to get a working Python script, or enable a CORS proxy extension for this demo.');
    } else {
      logger.log('error', 'Order Placement Failed', error.message);
    }
    throw error;
  }
};