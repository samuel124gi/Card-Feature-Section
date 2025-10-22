import styled from "@emotion/styled";
import colors from "../../styles/color";

export const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 50px 0px;
  background-color: #fbfafaff;
`;

export const InnerContainer = styled.div`
  width: 1000px;
  max-width: 1000px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 0px auto;
  border-radius: 10px;
  display: flex;
  gap: 40px;
`;

export const Heading = styled.h1`
  color: ${colors.secondary05};
  font-size: 36px;
  font-weight: 600;
  letter-spacing: 0.25px;
`;

export const Title = styled.h1`
  color: ${colors.secondary05};
  font-size: 36px;
  font-weight: 100;
  letter-spacing: 0.25px;
`;
export const Dsecription = styled.p`
  font-weight: 300;
  color: ${colors.secondary05};
  font-size: 15px;
  line-height: 140%;
  letter-spacing: 0.1px;
`;
export const TextContainer = styled.div`
  display: flex;
  gap: 16px;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  text-align: center;
`;
export const TopTextContainer = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: column;
`;
