import styled from 'styled-components';
import { Logo } from './Logo';
import { FilterBar } from './FilterBar';

export function Header() {
  return (
    <HeaderContainer>
      <Logo />
      <FilterBar />
    </HeaderContainer>
  );
}

const HeaderContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  padding: 20px 0;

  @media (max-width: 930px) {
    flex-direction: column;
  }
`;
