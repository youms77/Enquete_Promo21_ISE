import { motion } from 'framer-motion';
import { useCounterAnimation } from '@/hooks/useCounterAnimation';

interface KPICardProps {
  label: string;
  value: number | string;
  icon: string;
  color: 'cyan' | 'amber' | 'green' | 'coral' | 'purple';
  subtitle?: string;
  progress?: number;
  tooltip?: string;
}

const colorMap = {
  cyan: 'text-primary',
  amber: 'text-accent',
  green: 'text-success',
  coral: 'text-destructive',
  purple: 'text-purple',
};

const glowMap = {
  cyan: 'glow-cyan',
  amber: 'glow-amber',
  green: '',
  coral: '',
  purple: '',
};

const KPICard = ({ label, value, icon, color, subtitle, progress, tooltip }: KPICardProps) => {
  const numericValue = typeof value === 'number' ? value : null;
  const isPercent = typeof value === 'string' && value.endsWith('%');
  const percentNum = isPercent ? parseFloat(value as string) : null;
  const displayEnd = numericValue ?? percentNum ?? 0;
  const decimals = String(displayEnd).includes('.') ? (String(displayEnd).split('.')[1]?.length ?? 0) : 0;
  const { value: animatedValue } = useCounterAnimation(displayEnd, 1500, decimals);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative bg-card border border-border rounded-lg p-5 card-glow scanline overflow-hidden"
      title={tooltip}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-2xl">{icon}</span>
        <span className={`text-xs font-mono ${colorMap[color]} opacity-60`}>●</span>
      </div>
      <div className={`font-mono text-3xl font-semibold ${colorMap[color]} ${glowMap[color]} mb-1`}>
        {numericValue != null ? animatedValue : (isPercent ? `${animatedValue}%` : value)}
      </div>
      <div className="text-sm text-muted-foreground font-body">{label}</div>
      {subtitle && <div className="text-xs text-muted-foreground mt-1">{subtitle}</div>}
      {progress != null && (
        <div className="mt-3 h-1 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        </div>
      )}
    </motion.div>
  );
};

export default KPICard;
