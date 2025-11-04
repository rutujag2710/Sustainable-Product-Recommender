import React from 'react';
import { EnvironmentalImpact } from '../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

interface EnvironmentalImpactStatsProps {
  impact: EnvironmentalImpact;
}

export function EnvironmentalImpactStats({ impact }: EnvironmentalImpactStatsProps) {
  const stats = [
    {
      label: 'CO₂ Emissions',
      value: `${impact.co2Emissions} kg`,
      description: 'Carbon footprint per unit',
      icon: '🌍',
      color: 'text-blue-600'
    },
    {
      label: 'Recyclable',
      value: `${impact.recyclablePercentage}%`,
      description: 'Materials that can be recycled',
      icon: '♻️',
      color: 'text-green-600'
    },
    {
      label: 'Organic Content',
      value: `${impact.organicPercentage}%`,
      description: 'Organic materials used',
      icon: '🌱',
      color: 'text-emerald-600'
    }
  ];

  // Add optional stats if they exist
  if (impact.waterUsage) {
    stats.push({
      label: 'Water Usage',
      value: `${impact.waterUsage} L`,
      description: 'Water consumed in production',
      icon: '💧',
      color: 'text-cyan-600'
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-neutral-900 flex items-center space-x-2">
          <span>🌿</span>
          <span>Environmental Impact</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="bg-neutral-50 rounded-lg p-4 text-center hover:bg-neutral-100 transition-colors"
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                {stat.value}
              </div>
              <div className="font-medium text-neutral-900 mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-neutral-600">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
        
        {impact.packaging && (
          <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-lg">📦</span>
              <span className="font-semibold text-green-800">Packaging</span>
            </div>
            <p className="text-green-700">{impact.packaging}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}