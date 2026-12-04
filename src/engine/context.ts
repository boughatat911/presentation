import { createContext, useContext } from 'react';

export type DeckApi = {
  reduced: boolean;
  /** true in the small previews of the presenter window */
  preview: boolean;
  next: () => void;
  restart: () => void;
  go: (slide: number, step?: number) => void;
};
export const DeckContext = createContext<DeckApi>({ reduced: false, preview: false, next: () => {}, restart: () => {}, go: () => {} });
export const useDeckApi = () => useContext(DeckContext);
export type SlideProps = { step: number };
