export interface Stock {
  id: string;
  name: string;
  symbol: string;
  price: number;
  volatility: number;
}

export const STOCKS: Stock[] = [
  {
    id: '1',
    name: 'Nebula Health',
    symbol: 'NEB',
    price: 156.42,
    volatility: 0.15,
  },
  {
    id: '2',
    name: 'Titan Mining',
    symbol: 'TITN',
    price: 84.12,
    volatility: 0.25,
  },
  {
    id: '3',
    name: 'Cyber Dynamics',
    symbol: 'CYBD',
    price: 212.95,
    volatility: 0.42,
  },
  {
    id: '4',
    name: 'Ocean Tech',
    symbol: 'OCEN',
    price: 45.30,
    volatility: 0.12,
  },
  {
    id: '5',
    name: 'Stellar Aerospace',
    symbol: 'AERO',
    price: 310.75,
    volatility: 0.38,
  },
];
