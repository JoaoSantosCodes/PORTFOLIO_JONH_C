/**
 * Navigation Data
 * 
 * Centralized navigation and social links data.
 */

import { FileDown, Linkedin, Github, Youtube, Mail, Home, BookOpen } from 'lucide-react';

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
 */
export const dockItems: DockItem[] = [
  { icon: <FileDown size={20} />, label: 'Download CV', href: '/cv.pdf' },
  { icon: <Linkedin size={20} />, label: 'LinkedIn', href: 'https://linkedin.com' },
  { icon: <Github size={20} />, label: 'GitHub', href: 'https://github.com' },
  { icon: <Youtube size={20} />, label: 'YouTube', href: 'https://youtube.com' },
  { icon: <Mail size={20} />, label: 'E-mail', href: 'mailto:contato@exemplo.com' },
];

/**
 * Navigation menu items
 */
export const navItems: NavItem[] = [
  { path: '/', label: 'Início', icon: Home },
  { path: '/blog', label: 'Blog', icon: BookOpen },
  { path: '#contact', label: 'Contato', icon: Mail },
];
