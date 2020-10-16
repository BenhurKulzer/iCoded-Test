import styled, { css } from 'styled-components/native';

interface ContainerProps {
  isFocused: boolean;
  isErrored: boolean;
}

export const Container = styled.View<ContainerProps>`
  width: 100%;
  height: 60px;
  padding: 0 12px;
  background: #f9f9f9;
  border-radius: 50px;
  margin-bottom: 8px;
  border-width: 3px;
  border-color:  #2c9cdb;

  flex-direction: row;
  align-items: center;

  ${props => props.isErrored && css `
    border-color: #c53030;
  `}

  ${props => props.isFocused && css `
    border-color: #02649a;
  `}
`;

export const TextInput = styled.TextInput`
  flex: 1;
  color: #aaa;
  font-size: 16px;
  font-family: 'RobotoSlab-Regular';
`;
