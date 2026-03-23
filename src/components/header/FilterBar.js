import { useState, useEffect, useRef, useCallback } from 'react';
import styled, { css } from 'styled-components';
import { useSearchParams } from 'react-router-dom';

const API_OPTIONS = {
  status: ['alive', 'dead', 'unknown'],
  gender: ['female', 'male', 'genderless', 'unknown'],
  species: [
    'human',
    'alien',
    'humanoid',
    'poopybutthole',
    'mythological',
    'unknown',
    'animal',
    'disease',
    'robot',
    'cronenberg',
    'planet'
  ]
};

export function FilterBar() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [localFilters, setLocalFilters] = useState(() => {
    const initial = {
      status: searchParams.get('status') || '',
      gender: searchParams.get('gender') || '',
      species: searchParams.get('species') || '',
      name: searchParams.get('name') || '',
      type: searchParams.get('type') || ''
    };

    return initial;
  });

  const [openSelect, setOpenSelect] = useState(null);

  useEffect(() => {
    const newFilters = {
      status: searchParams.get('status') || '',
      gender: searchParams.get('gender') || '',
      species: searchParams.get('species') || '',
      name: searchParams.get('name') || '',
      type: searchParams.get('type') || ''
    };
    setLocalFilters(newFilters);
  }, [searchParams]);

  const handleFilterChange = useCallback((key, value) => {
    setLocalFilters((prev) => {
      const newFilters = { ...prev, [key]: value };

      return newFilters;
    });
  }, []);

  const clearFilter = useCallback((key) => {
    setLocalFilters((prev) => {
      const newFilters = { ...prev, [key]: '' };

      return newFilters;
    });
  }, []);

  const applyFilters = useCallback(() => {
    const newParams = new URLSearchParams();
    Object.entries(localFilters).forEach(([key, value]) => {
      if (value && value.trim()) {
        newParams.set(key, value);
      }
    });
    newParams.set('page', '1');
    setSearchParams(newParams);
    setOpenSelect(null);
  }, [localFilters, setSearchParams]);

  const resetFilters = useCallback(() => {
    const resetValues = {
      status: '',
      gender: '',
      species: '',
      name: '',
      type: ''
    };
    setLocalFilters(resetValues);
    setSearchParams({ page: '1' });
    setOpenSelect(null);
  }, [setSearchParams]);

  const handleNameChange = useCallback(
    (e) => {
      handleFilterChange('name', e.target.value);
    },
    [handleFilterChange]
  );

  const handleTypeChange = useCallback(
    (e) => {
      handleFilterChange('type', e.target.value);
    },
    [handleFilterChange]
  );

  const handleNameKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter') {
        applyFilters();
      }
    },
    [applyFilters]
  );

  const handleTypeKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter') {
        applyFilters();
      }
    },
    [applyFilters]
  );

  const handleStatusToggle = useCallback(() => {
    const newOpenState = openSelect === 'status' ? null : 'status';
    setOpenSelect(newOpenState);
  }, [openSelect]);

  const handleGenderToggle = useCallback(() => {
    const newOpenState = openSelect === 'gender' ? null : 'gender';
    setOpenSelect(newOpenState);
  }, [openSelect]);

  const handleSpeciesToggle = useCallback(() => {
    const newOpenState = openSelect === 'species' ? null : 'species';
    setOpenSelect(newOpenState);
  }, [openSelect]);

  const handleStatusChange = useCallback(
    (value) => {
      handleFilterChange('status', value);
    },
    [handleFilterChange]
  );

  const handleGenderChange = useCallback(
    (value) => {
      handleFilterChange('gender', value);
    },
    [handleFilterChange]
  );

  const handleSpeciesChange = useCallback(
    (value) => {
      handleFilterChange('species', value);
    },
    [handleFilterChange]
  );

  const handleStatusClear = useCallback(() => {
    clearFilter('status');
  }, [clearFilter]);

  const handleGenderClear = useCallback(() => {
    clearFilter('gender');
  }, [clearFilter]);

  const handleSpeciesClear = useCallback(() => {
    clearFilter('species');
  }, [clearFilter]);

  const handleCloseSelect = useCallback(() => {
    setOpenSelect(null);
  }, []);

  return (
    <FilterContainer>
      <FilterGrid>
        <CustomSelect
          label="Status"
          options={API_OPTIONS.status}
          value={localFilters.status}
          onChange={handleStatusChange}
          onClear={handleStatusClear}
          isOpen={openSelect === 'status'}
          onToggle={handleStatusToggle}
          onClose={handleCloseSelect}
        />

        <CustomSelect
          label="Gender"
          options={API_OPTIONS.gender}
          value={localFilters.gender}
          onChange={handleGenderChange}
          onClear={handleGenderClear}
          isOpen={openSelect === 'gender'}
          onToggle={handleGenderToggle}
          onClose={handleCloseSelect}
        />

        <CustomSelect
          label="Species"
          options={API_OPTIONS.species}
          value={localFilters.species}
          onChange={handleSpeciesChange}
          onClear={handleSpeciesClear}
          isOpen={openSelect === 'species'}
          onToggle={handleSpeciesToggle}
          onClose={handleCloseSelect}
        />

        <TextInput
          placeholder="Name"
          value={localFilters.name}
          onChange={handleNameChange}
          onKeyDown={handleNameKeyDown}
        />

        <TextInput
          placeholder="Type"
          value={localFilters.type}
          onChange={handleTypeChange}
          onKeyDown={handleTypeKeyDown}
        />

        <ButtonGroup>
          <ApplyButton onClick={applyFilters}>Apply</ApplyButton>
          <ResetButton onClick={resetFilters}>Reset</ResetButton>
        </ButtonGroup>
      </FilterGrid>
    </FilterContainer>
  );
}

function CustomSelect({
  label,
  options,
  value,
  onChange,
  onClear,
  isOpen,
  onToggle,
  onClose
}) {
  const selectRef = useRef(null);

  const selectedOption = options.find((opt) => opt === value);

  const handleOptionClick = useCallback(
    (option) => {
      onChange(option);
      onClose();
    },
    [onChange, onClose]
  );

  const handleClearClick = useCallback(
    (e) => {
      e.stopPropagation();
      onClear();
    },
    [onClear]
  );

  const handleToggleClick = useCallback(() => {
    onToggle();
  }, [onToggle]);

  return (
    <SelectContainer ref={selectRef}>
      <SelectWrapper
        onClick={handleToggleClick}
        $isActive={!!value}
        $isOpen={isOpen}
      >
        <SelectValue>{selectedOption || label}</SelectValue>
        {value ? (
          <ClearIcon onClick={handleClearClick} />
        ) : (
          <ChevronIcon $isOpen={isOpen} />
        )}
      </SelectWrapper>

      {isOpen && (
        <OptionsContainer>
          {options.map((option) => {
            return (
              <Option
                key={option}
                onClick={(e) => {
                  e.stopPropagation();
                  handleOptionClick(option);
                }}
                $isSelected={option === value}
                data-option={label}
                data-option-value={option}
                data-testid={`option-${label}-${option}`}
              >
                {option}
              </Option>
            );
          })}
        </OptionsContainer>
      )}
    </SelectContainer>
  );
}

const FilterContainer = styled.div`
  display: flex;
  align-items: center;
  margin-left: 40px;

  @media (max-width: 930px) {
    margin-left: 0;
    margin-top: 20px;
  }
`;

const FilterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  align-items: end;

  @media (max-width: 930px) {
    grid-template-columns: repeat(2, 1fr);
    justify-items: center;
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const TextInput = styled.input`
  padding: 10px 12px;
  border: 1px solid #83bf46;
  border-radius: 8px;
  background: #263750;
  color: #fff;
  font-size: 14px;
  min-width: 150px;
  transition: all 0.2s;
  width: 100%;

  &:focus {
    outline: none;
    background: #334466;
  }

  &:hover {
    background: #334466;
  }

  &::placeholder {
    color: #8a9bb0;
  }
`;

const SelectContainer = styled.div`
  position: relative;
  width: 100%;
`;

const SelectWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  border: 1px solid #83bf46;
  border-radius: 8px;
  background: #263750;
  color: #b3b3b3;
  cursor: pointer;
  transition: all 0.2s;
  width: 100%;

  &:hover {
    background: #334466;
  }
`;

const SelectValue = styled.span`
  font-size: 14px;
  text-transform: capitalize;
`;

const ChevronIcon = styled.span`
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid #8a9bb0;
  transition: transform 0.2s;

  ${({ $isOpen }) =>
    $isOpen &&
    css`
      transform: rotate(180deg);
    `}
`;

const ClearIcon = styled.span`
  position: relative;
  width: 16px;
  height: 16px;
  cursor: pointer;

  &:before,
  &:after {
    content: '';
    position: absolute;
    width: 12px;
    height: 2px;
    background: #8a9bb0;
    top: 50%;
    left: 50%;
    transition: background 0.2s;
  }

  &:before {
    transform: translate(-50%, -50%) rotate(45deg);
  }

  &:after {
    transform: translate(-50%, -50%) rotate(-45deg);
  }

  &:hover {
    &:before,
    &:after {
      background: #83bf46;
    }
  }
`;

const OptionsContainer = styled.div`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  max-height: 250px;
  overflow-y: auto;
  background: white;
  border: 1px solid #83bf46;
  border-radius: 8px;
  z-index: 1000;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: #0f1720;
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb {
    background: #83bf46;
    border-radius: 3px;
  }
`;

const Option = styled.div`
  padding: 10px 12px;
  font-size: 14px;
  text-transform: capitalize;
  cursor: pointer;
  transition: background 0.2s;
  font-weight: ${({ $isSelected }) => ($isSelected ? 'bold' : 'normal')};

  &:hover {
    background: rgba(131, 191, 70, 0.2);
    color: #1e1e1e;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 20px;
  justify-content: space-between;

  @media (max-width: 640px) {
    justify-content: stretch;
    button {
      flex: 1;
    }
  }
`;

const ApplyButton = styled.button`
  width: 100%;
  padding: 10px 20px;
  background: transparent;
  border: 1px solid #83bf46;
  border-radius: 8px;
  color: #83bf46;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #83bf46;
    color: white;
  }
`;

const ResetButton = styled.button`
  width: 100%;
  padding: 10px 20px;
  background: transparent;
  border: 1px solid #ff5152;
  border-radius: 8px;
  color: #ff5152;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #ff5152;
    color: white;
  }
`;
