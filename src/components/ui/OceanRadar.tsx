import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'framer-motion';

interface OceanRadarProps {
  data: Record<string, { moyenne: number; std?: number }> | Record<string, number | null>;
  title: string;
  subtitle?: string;
  color?: string;
  animated?: boolean;
  showErrorBars?: boolean;
}

const dimensionLabels: Record<string, string> = {
  O: 'Ouverture', C: 'Conscienciosité', E: 'Extraversion', A: 'Agréabilité', N: 'Névrosisme',
  Ouverture: 'Ouverture', 'Conscienciosité': 'Conscienciosité', Extraversion: 'Extraversion',
  'Agréabilité': 'Agréabilité', 'Névrosisme': 'Névrosisme',
};

const OceanRadar = ({ data, title, subtitle, animated = true }: OceanRadarProps) => {
  const chartData = Object.entries(data).map(([key, val]) => {
    const label = dimensionLabels[key] || key;
    if (typeof val === 'object' && val !== null && 'moyenne' in val) {
      return { dimension: label, value: val.moyenne, std: val.std ?? 0 };
    }
    return { dimension: label, value: typeof val === 'number' ? val : 0 };
  });

  return (
    <motion.div
      initial={animated ? { opacity: 0, scale: 0.9 } : {}}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-card border border-border rounded-lg p-5 scanline relative"
    >
      <h3 className="font-display text-sm font-semibold text-foreground mb-1">{title}</h3>
      {subtitle && <p className="text-xs text-muted-foreground mb-4 font-mono">{subtitle}</p>}
      <ResponsiveContainer width="100%" height={280}>
        <RadarChart data={chartData} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="hsl(191 100% 50% / 0.15)" />
          <PolarAngleAxis
            dataKey="dimension"
            tick={{ fill: 'hsl(215 20% 65%)', fontSize: 11, fontFamily: 'DM Sans' }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 1]}
            tick={{ fill: 'hsl(215 20% 65% / 0.5)', fontSize: 9 }}
          />
          <Radar
            name="OCEAN"
            dataKey="value"
            stroke="hsl(191 100% 50%)"
            fill="hsl(191 100% 50% / 0.2)"
            strokeWidth={2}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(220 33% 11%)',
              border: '1px solid hsl(191 100% 50% / 0.2)',
              borderRadius: '6px',
              fontSize: '12px',
              fontFamily: 'JetBrains Mono',
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default OceanRadar;
