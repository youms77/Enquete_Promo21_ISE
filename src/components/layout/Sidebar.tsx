import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import ThemeToggle from '@/components/ui/ThemeToggle';

const navItems = [
  { path: '/portrait', label: 'Portrait de la promo', icon: '🏠' },
  { path: '/questions', label: 'Par question', icon: '💬' },
  { path: '/themes', label: 'Par thème', icon: '🗺️' },
  { path: '/profiles', label: 'Profils individuels', icon: '👤' },
  { path: '/crossings', label: 'Analyses croisées', icon: '🔗' },
  { path: '/verbatims', label: 'La voix de la promo', icon: '🗣️' },
  { path: '/dna', label: 'ADN du club', icon: '🧬' },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 h-screen w-[260px] bg-card border-r border-border flex flex-col z-50">
      <NavLink to="/" className="block p-6 border-b border-border hover:bg-muted/30 transition-colors">
        <h1 className="font-display text-lg font-bold text-primary glow-cyan">Club DS ISSEA</h1>
        <p className="text-xs text-muted-foreground mt-1 font-mono">L'Algorithme te connaît</p>
      </NavLink>
      <nav className="flex-1 py-4 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink key={item.path} to={item.path} className="block relative">
              <div className={`flex items-center gap-3 px-6 py-3 text-sm transition-colors duration-150 ${
                isActive
                  ? 'text-primary bg-muted'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-indicator"
                    className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary"
                    style={{ boxShadow: 'var(--glow-cyan)' }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
                <span className="text-base">{item.icon}</span>
                <span className="font-body font-medium">{item.label}</span>
              </div>
            </NavLink>
          );
        })}
      </nav>
      <div className="p-3 border-t border-border space-y-1">
        <ThemeToggle />
        <p className="text-[10px] text-muted-foreground font-mono text-center pt-1">ISE M1 · 2026</p>
      </div>
    </aside>
  );
};

export default Sidebar;
