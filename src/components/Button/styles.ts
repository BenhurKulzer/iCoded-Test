import styled from 'styled-components/native';
import { RectButton } from 'react-native-gesture-handler';

export const Container = styled(RectButton)`
  width: auto;
  height: 60px;
  background: #db3022;
  border-radius: 50px;
  margin-top: 8px;

  justify-content: center;
  align-items: center;
`;

export const ButtonText = styled.Text`
  font-family: 'Roboto-Slab-Medium';
  color: #f9f9f9;
  font-size: 18px;
`;
