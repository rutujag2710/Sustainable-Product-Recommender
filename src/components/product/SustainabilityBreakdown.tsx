import { motion } from 'framer-motion';
import { Leaf, Droplets, Recycle, Users, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { getProductSustainabilityDetails } from '../../utils/updateProductsWithRealData';

interface SustainabilityBreakdownProps {
  productId: string;
}

export function SustainabilityBreakdown({ productId }: SustainabilityBreakdownProps) {
  const details = getProductSustainabilityDetails(productId);
  const { metrics, insights, breakdown } = details;

  const getRatingColor = (rating: string) => {
    switch (rating) {
      case 'Excellent': return 'text-green-600 bg-green-50 border-green-200';
      case 'Good': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'Fair': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'Poor': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Overall Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-green-600" />
            Overall Sustainability Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <span className={`text-4xl font-bold ${getScoreColor(metrics.sustainabilityScore)}`}>
              {metrics.sustainabilityScore}/100
            </span>
            <Badge className={getRatingColor(
              metrics.sustainabilityScore >= 80 ? 'Excellent' : 
              metrics.sustainabilityScore >= 60 ? 'Good' : 
              metrics.sustainabilityScore >= 40 ? 'Fair' : 'Poor'
            )}>
              {metrics.sustainabilityScore >= 80 ? 'Excellent' : 
               metrics.sustainabilityScore >= 60 ? 'Good' : 
               metrics.sustainabilityScore >= 40 ? 'Fair' : 'Poor'}
            </Badge>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <motion.div
              className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${metrics.sustainabilityScore}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Detailed Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Carbon Footprint */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Leaf className="w-4 h-4" />
              Carbon Footprint
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{breakdown.carbonFootprint.value}kg</span>
                <Badge className={getRatingColor(breakdown.carbonFootprint.rating)}>
                  {breakdown.carbonFootprint.rating}
                </Badge>
              </div>
              <p className="text-sm text-gray-600">{breakdown.carbonFootprint.description}</p>
              <div className="text-xs text-gray-500">
                CO₂ equivalent emissions per product
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Water Usage */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Droplets className="w-4 h-4 text-blue-500" />
              Water Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{breakdown.waterUsage.value}L</span>
                <Badge className={getRatingColor(breakdown.waterUsage.rating)}>
                  {breakdown.waterUsage.rating}
                </Badge>
              </div>
              <p className="text-sm text-gray-600">{breakdown.waterUsage.description}</p>
              <div className="text-xs text-gray-500">
                Total water required for production
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Circularity */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Recycle className="w-4 h-4 text-purple-500" />
              Circularity Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{breakdown.circularity.value}/100</span>
                <Badge className={getRatingColor(breakdown.circularity.rating)}>
                  {breakdown.circularity.rating}
                </Badge>
              </div>
              <p className="text-sm text-gray-600">{breakdown.circularity.description}</p>
              <div className="text-xs text-gray-500">
                Recyclability, repairability, and lifespan
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Social Impact */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Users className="w-4 h-4 text-orange-500" />
              Social Impact
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{breakdown.socialImpact.value}/100</span>
                <Badge className={getRatingColor(breakdown.socialImpact.rating)}>
                  {breakdown.socialImpact.rating}
                </Badge>
              </div>
              <p className="text-sm text-gray-600">{breakdown.socialImpact.description}</p>
              <div className="text-xs text-gray-500">
                Fair trade, labor practices, community benefits
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="w-5 h-5 text-blue-600" />
            Sustainability Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          
          {/* Strengths */}
          {insights.strengths.length > 0 && (
            <div>
              <h4 className="font-semibold text-green-700 mb-2">✓ Strengths</h4>
              <ul className="space-y-1">
                {insights.strengths.map((strength, index) => (
                  <li key={index} className="text-sm text-green-600 flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    {strength}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Improvements */}
          {insights.improvements.length > 0 && (
            <div>
              <h4 className="font-semibold text-orange-700 mb-2">⚠ Areas for Improvement</h4>
              <ul className="space-y-1">
                {insights.improvements.map((improvement, index) => (
                  <li key={index} className="text-sm text-orange-600 flex items-start gap-2">
                    <span className="text-orange-500 mt-1">•</span>
                    {improvement}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Alternatives */}
          {insights.alternatives.length > 0 && (
            <div>
              <h4 className="font-semibold text-blue-700 mb-2">💡 Consider These Alternatives</h4>
              <ul className="space-y-1">
                {insights.alternatives.map((alternative, index) => (
                  <li key={index} className="text-sm text-blue-600 flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    {alternative}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Methodology Note */}
      <Card className="bg-gray-50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-gray-500 mt-0.5" />
            <div className="text-sm text-gray-600">
              <p className="font-medium mb-1">How we calculate sustainability scores:</p>
              <p>
                Our scoring methodology is based on Life Cycle Assessment (LCA) principles, 
                considering material sourcing, manufacturing processes, transportation, 
                packaging, product lifespan, and end-of-life disposal. Scores are calculated 
                using industry-standard carbon footprint databases and certification standards.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}