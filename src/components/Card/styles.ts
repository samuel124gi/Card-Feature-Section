import styled from "@emotion/styled";
import colors from "../../styles/color";

export const CardsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;
`;
export const TextContainer = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: column;
`;

export const SupervisorCard = styled.div`
  display: flex;
  background-color: ${colors.white};
  gap: 17px;
  border-radius: 8px;
  flex-direction: column;
  padding: 32px 32px;
  border-top: 3px solid ${colors.secondary03};
`;
export const TeamCard = styled.div`
  display: flex;
  background-color: ${colors.white};
  gap: 17px;
  border-radius: 8px;
  flex-direction: column;
  padding: 32px 32px;
  border-top: 3px solid ${colors.secondary06};
`;

export const KarmaCard = styled.div`
  display: flex;
  background-color: ${colors.white};
  gap: 17px;
  border-radius: 8px;
  flex-direction: column;
  padding: 32px 32px;
  border-top: 3px solid ${colors.secondary02};
`;
export const CalculatorCard = styled.div`
  display: flex;
  background-color: ${colors.white};
  gap: 17px;
  border-radius: 8px;
  flex-direction: column;
  padding: 32px 32px;
  border-top: 3px solid ${colors.secondary01};
`;
export const ImageContainer = styled.div`
  display: flex;
  justify-content: flex-end;
`;

export const MiddleContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 32px;
  flex-direction: column;
`;
export const Heading = styled.h1`
  font-size: 20px;
  line-height: 135%;
  color: ${colors.secondary05};
  font-weight: bold;
`;

export const Text = styled.p`
  font-size: 13px;
  line-height: 160%;
  color: ${colors.secondary04};
  font-weight: 300;
  letter-spacing: 0.09px;
`;
