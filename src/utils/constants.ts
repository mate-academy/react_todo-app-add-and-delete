import { FilterValues } from '../types/FilterValues';

export const FILTERS: { value: FilterValues; href: string }[] = [
  { value: 'All', href: '#/' },
  { value: 'Active', href: '#/active' },
  { value: 'Completed', href: '#/completed' },
];

export const BASE_URL = 'https://mate.academy/students-api';
export const USER_ID = 4646;
