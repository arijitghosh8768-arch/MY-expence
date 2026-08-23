import React from 'react';
import { Lightbulb, TrendingUp, AlertTriangle, Info, CheckCircle2 } from 'lucide-react';
import { generateSmartInsights } from '../utils/insights';

export const InsightsCard = ({ data }) => {
  const insights = generateSmartInsights(data);

  const getIcon = (type) => {
    switch (type) {
      case 'warning':
      case 'alert':
        return <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />;
      case 'positive':
        return <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />;
      case 'highlight':
        return <TrendingUp className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />;
      default:
        return <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />;
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl mb-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
          <Lightbulb className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-200">Smart Data Insights</h3>
          <p className="text-xs text-slate-400">Calculated directly from uploaded Excel records</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {insights.map((item, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-start gap-3 hover:border-slate-700 transition"
          >
            {getIcon(item.type)}
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
