interface OceanSourceBadgeProps {
  source: 'bigfive-model' | 'heuristique';
  confiance: number | null;
}

const OceanSourceBadge = ({ source, confiance }: OceanSourceBadgeProps) => (
  <span className={`inline-flex items-center text-[10px] px-2 py-0.5 rounded-full font-mono ${
    source === 'bigfive-model'
      ? 'bg-success/10 text-success border border-success/30'
      : 'bg-accent/10 text-accent border border-accent/30'
  }`}>
    {source === 'bigfive-model'
      ? `🧠 BigFive · ${((confiance ?? 0) * 100).toFixed(0)}%`
      : '⚙️ Heuristique'
    }
  </span>
);

export default OceanSourceBadge;
