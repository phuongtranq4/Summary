
import React from 'react';
import { InfographicItem } from '../types';
import { getIcon } from './icons';

interface InfographicProps {
  data: InfographicItem[];
}

const Infographic: React.FC<InfographicProps> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
      {data.map((item, index) => {
        const IconComponent = getIcon(item.icon);
        return (
          <div
            key={index}
            className="bg-slate-800/50 border border-slate-700 rounded-lg p-5 flex flex-col items-start transform hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="p-3 bg-slate-700/50 rounded-full text-cyan-300">
                <IconComponent className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-100">{item.title}</h3>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Infographic;
