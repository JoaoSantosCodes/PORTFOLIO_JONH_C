/**
 * Navigation Data
 * 
 * Centralized navigation and social links data.
 */

import { FileDown, Linkedin, Github, Youtube, Mail, Home, BookOpen } from 'lucide-react';
import React from 'react';

/**
 * Dock item interface
 */
export interface DockItem {
  icon: React.ReactNode;
  label: string;
  href: string;
}

/**
 * Navigation item interface
 */
export interface NavItem {
  path: string;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
}

/**
 * Floating dock items
 * Note: Icons are created as functions to avoid JSX in data file
 */
export const getDockItems = (): DockItem[] => [
  { icon: React.createElement(FileDown, { size: 20 }), label: 'Download CV', href: '/cv.pdf' },
  { icon: React.createElement(Linkedin, { size: 20 }), label: 'LinkedIn', href: 'https://linkedin.com' },
  { icon: React.createElement(Github, { size: 20 }), label: 'GitHub', href: 'https://github.com' },
  { icon: React.createElement(Youtube, { size: 20 }), label: 'YouTube', href: 'https://youtube.com' },
  { icon: React.createElement(Mail, { size: 20 }), label: 'E-mail', href: 'mailto:contato@exemplo.com' },
];

/**
 * Navigation menu items
 */
export const navItems: NavItem[] = [
  { path: '/', label: 'Início', icon: Home },
  { path: '/blog', label: 'Blog', icon: BookOpen },
  { path: '#contact', label: 'Contato', icon: Mail },
];
