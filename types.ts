export interface WarriorPersona {
  warriorName: string;
  role: string;
  power: string;
  quote: string;
  element: 'Fire' | 'Ice' | 'Light' | 'Shadow' | 'Glitter';
}

export interface ScriptLine {
  speaker: string;
  text: string;
  effect: 'normal' | 'whisper' | 'shout' | 'action';
}

export const INVITATION_DATA = {
  date: "13 de Diciembre",
  time: "2:00 PM",
  locationName: "Salón Comunal Roma 4 – Primer sector",
  address: "Cra 78 B No 56 B 70 Sur",
  missionName: "The Birthday Comeback",
  heroName: "Dulce Bombón"
};