import { FilterType } from '../types/FilterType';
import cn from 'classnames';

type Props = {
  filterType: FilterType;
  selectedFilterType: FilterType;
  onFilterButton: (query: FilterType) => void;
};

export const FilterLink: React.FC<Props> = ({
  filterType,
  onFilterButton,
  selectedFilterType,
}) => {
  return (
    <a
      href={'#/$' + filterType}
      className={cn('filter__link', {
        selected: selectedFilterType === filterType,
      })}
      data-cy={`FilterLink${filterType}`}
      onClick={() => onFilterButton(filterType)}
    >
      {filterType}
    </a>
  );
};
