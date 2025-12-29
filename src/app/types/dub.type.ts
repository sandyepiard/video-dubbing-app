export interface Dub {
  id: number
  dubbingPersonName: string,
  startTime: number;
  endTime: number;
  text: string;
}

export interface DubPerson {
  name: string;
  color: string;
}

export interface PersonWithDubs {
  person: DubPerson;
  dubs: Dub[];
}

export enum DubAvailableColors {
  RED = 'red',
  BLUE = 'blue',
  GREEN = 'green',
  YELLOW = 'yellow',
  PURPLE = 'purple',
  ORANGE = 'orange',
  PINK = 'pink',
}

export type DubColor = {
  [colorName in DubAvailableColors]: string;
}

export const dubColors: DubColor = {
  [DubAvailableColors.RED]: '#FF5733',
  [DubAvailableColors.BLUE]: '#337AFF',
  [DubAvailableColors.GREEN]: '#33FF57',
  [DubAvailableColors.YELLOW]: '#FFF333',
  [DubAvailableColors.PURPLE]: '#9D33FF',
  [DubAvailableColors.ORANGE]: '#FF8C33',
  [DubAvailableColors.PINK]: '#FF33A8',
};