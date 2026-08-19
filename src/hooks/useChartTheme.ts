import { useTheme } from 'next-themes';

export const useChartTheme = () => {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  return {
    isDark,
    tick: { fill: isDark ? 'hsl(215 20% 65%)' : 'hsl(215 15% 40%)', fontSize: 10 },
    tickSm: { fill: isDark ? 'hsl(215 20% 65%)' : 'hsl(215 15% 40%)', fontSize: 9 },
    tickXs: { fill: isDark ? 'hsl(215 20% 65%)' : 'hsl(215 15% 40%)', fontSize: 11 },
    tooltipStyle: {
      backgroundColor: isDark ? 'hsl(220 33% 11%)' : 'hsl(0 0% 100%)',
      border: isDark ? '1px solid hsl(191 100% 50% / 0.2)' : '1px solid hsl(215 20% 85%)',
      borderRadius: '6px',
      fontSize: '11px',
      color: isDark ? 'hsl(210 40% 96%)' : 'hsl(222 47% 11%)',
    },
    grid: isDark ? 'hsl(191 100% 50% / 0.08)' : 'hsl(215 20% 85% / 0.5)',
    gridDashed: isDark ? 'hsl(191 100% 50% / 0.08)' : 'hsl(215 20% 85%)',
    polarGrid: isDark ? 'hsl(191 100% 50% / 0.15)' : 'hsl(215 20% 80% / 0.5)',
    heatmapText: isDark ? 'hsl(210 40% 96%)' : 'hsl(222 47% 11%)',
    heatmapNull: isDark ? 'hsl(215 20% 65% / 0.5)' : 'hsl(215 15% 60%)',
  };
};
