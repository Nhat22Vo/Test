
import React from 'react';
import { NavItem, Service } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Methodology', href: '#methodology' },
  { label: 'Case Studies', href: '#cases' },
  { label: 'Consult Minerva', href: '#consult' },
];

export const SERVICES: Service[] = [
  {
    id: 'strategy',
    title: 'AI Strategy Consulting',
    description: 'We align cutting-edge generative AI capabilities with your core business objectives to drive exponential growth.',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z'
  },
  {
    id: 'digital',
    title: 'Digital Transformation',
    description: 'Modernize legacy infrastructure into agile, data-driven ecosystems powered by proprietary intelligent systems.',
    icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z'
  },
  {
    id: 'intelligence',
    title: 'Market Intelligence',
    description: 'Leverage real-time search-grounded insights to navigate complex global markets with surgical precision.',
    icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
  }
];

export const ICONS = {
  Search: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  Close: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  Send: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  ),
  ArrowRight: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  )
};
