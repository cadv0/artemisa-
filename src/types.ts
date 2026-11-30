export type MediumType = 'Acuarela' | 'Témpera' | 'Óleo';

export interface PigmentDrop {
  name: string;
  color: string;
  cmyk: [number, number, number, number]; // C, M, Y, K in 0-100
  amount: number;
}

export interface SculptureConfig {
  headShape: 'round' | 'oval' | 'block' | 'alien';
  bodyShape: 'chubby' | 'tall' | 'pear' | 'pot';
  clayColor: string;
  eyeType: 'happy' | 'wink' | 'wide' | 'sleepy';
  mouthType: 'smile' | 'laugh' | 'neutral' | 'ooh';
  armPose: 'wave' | 'hips' | 'open' | 'brush';
  texture: 'smooth' | 'cracked' | 'fingerprints' | 'dots';
  accessory: 'none' | 'beret' | 'flower' | 'crown' | 'scarf';
  isBaked: boolean;
}

export type DifficultyLevel = 'Básico' | 'Intermedio' | 'Avanzado';

export interface CreativeLevel {
  level: number;
  title: string;
  cognitiveProcess: string;
  cognitiveDemand: string;
  priorKnowledge: string;
  difficulty: DifficultyLevel;
  starColor: string;
  description: string;
  challenge: string;
  badge: string;
  targetModule?: 'painting' | 'drawing' | 'sculpture' | 'museum' | 'library' | 'teatro' | 'cognitive';
  completed: boolean;
}

export interface ActActivityRow {
  id: string;
  moment: string;
  activityTitle: string;
  cognitiveProcess: string;
  cognitiveDemand: string;
  difficulty: DifficultyLevel;
  priorKnowledge: string;
  digitalResources: string[];
  integratorTools: string[];
  studentRole: string;
  targetModule: 'painting' | 'drawing' | 'sculpture' | 'museum' | 'library' | 'teatro' | 'cognitive';
}

export interface CuratedResource {
  id: string;
  title: string;
  platform: string;
  format: 'Simulación' | 'Hipermedia' | 'Video Interactivo' | 'Juego Cognitivo' | 'Colección Digital' | 'Podcast / Audio';
  cognitiveFocus: string;
  difficulty: DifficultyLevel;
  description: string;
  actJustification: string;
  url: string;
}

export interface MetacognitiveEntry {
  id: string;
  station: string;
  strategyUsed: string;
  insight: string;
  createdAt: string;
}
