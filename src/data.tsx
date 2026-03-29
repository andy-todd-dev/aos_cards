export enum Phase {
  START = "START",
  HERO = "HERO",
  MOVEMENT = "MOVEMENT",
  SHOOTING = "SHOOTING",
  CHARGE = "CHARGE",
  COMBAT = "COMBAT",
  END = "END",
  PASSIVE = "PASSIVE",
}

export enum PhaseScope {
  YOURS = "YOURS",
  OPPONENT = "OPPONENT",
  ANY = "ANY",
  NONE = "NONE",
}

export interface Timing {
  phase: Phase;
  scope: PhaseScope;
}

export enum AbilityType {
  DEFENSIVE = "DEFENSIVE",
  OFFENSIVE = "OFFENSIVE",
  MOVEMENT = "MOVEMENT",
  RALLYING = "RALLYING",
  SHOOTING = "SHOOTING",
  SPECIAL = "SPECIAL",
}

export enum AbilityCapacity {
  ONCE_PER_BATTLE = "ONCE_PER_BATTLE",
  ONCE_PER_TURN = "ONCE_PER_TURN",
}

export interface Ability {
  name: string;
  timing: Timing;
  declare?: string;
  effect: string;
  type: AbilityType;
  capacity?: AbilityCapacity;
}

export interface MeleeWeapon {
  name: string;
  attacks: number;
  hit: number;
  wound: number;
  rend: number;
  damage: number;
  abilities?: string[];
}

export interface SpearheadWarscroll {
  name: string;
  move: number;
  health: number;
  save: number;
  control: number;
  meleeWeapons?: MeleeWeapon[];
  abilities?: Ability[];
  keywords?: string[];
}

export interface ArmyComposition {
  general: string;
  units: string[];
}

export interface SpearheadData {
  name: string;
  composition: ArmyComposition;
  battleTraits: Ability[];
  regimentAbilities: Ability[];
  enhancements: Ability[];
  warscrolls: SpearheadWarscroll[];
}
