export interface HerdMetric {
  id: string;
  name: string;
  value: string | number;
  change: string;
  isPositive: boolean;
  unit?: string;
}

export type AlertSeverity = 'low' | 'medium' | 'high';
export type AlertType = 'mastitis' | 'fever' | 'rumination' | 'heat_cycle';

export interface CowAlert {
  id: string;
  cowId: string;
  cowName: string;
  type: AlertType;
  severity: AlertSeverity;
  timestamp: string;
  value: string;
  details: string;
  resolved: boolean;
}

export interface VitalDataPoint {
  time: string;
  heartRate: number;
  temperature: number;
  rumination: number;
}

export interface Cow {
  id: string;
  name: string;
  breed: string;
  status: 'Healthy' | 'Resting' | 'Under Observation' | 'Action Needed';
  heartRate: number;
  temperature: number;
  rumination: number; // minutes per day
  yieldRate: number; // liters per day
  prediction: string;
  predictionTime: string;
  collarId: string;
  lastUpdate: string;
  gpsActive: boolean;
  history: VitalDataPoint[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  farm: string;
  location: string;
}

export interface PricingPlan {
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  popular: boolean;
  limits: string;
}
