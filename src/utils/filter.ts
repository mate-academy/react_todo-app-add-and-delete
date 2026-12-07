import { Filter } from '../types/Filter';

export const FILTER_HASHES = {
  [Filter.All]: '#/',
  [Filter.Active]: '#/active',
  [Filter.Completed]: '#/completed',
};

export const getFilterFromHash = (): Filter => {
  switch (window.location.hash) {
    case FILTER_HASHES[Filter.Active]:
      return Filter.Active;

    case FILTER_HASHES[Filter.Completed]:
      return Filter.Completed;

    default:
      return Filter.All;
  }
};
