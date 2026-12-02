import { ReactNode } from 'react';
import { Home } from '../components/Home/Home';
import { Portfolio } from '../components/Portfolio/Portfolio';
import { Skills } from '../components/Skills/Skills';

export interface RouteInfoItem {
  id: number;
  path: string;
  element: ReactNode;
}

export const RouteInfo: RouteInfoItem[] = [
  {
    id: 1,
    path: '/',
    element: <Home />,
  },
  {
    id: 2,
    path: '/Portfolio',
    element: <Portfolio />,
  },
  {
    id: 4,
    path: '/Skills',
    element: <Skills />,
  },
];
