import Card from "../../components/Card";
import {
  Heading,
  InnerContainer,
  MainContainer,
  TextContainer,
  Title,
  Dsecription,
  TopTextContainer,
} from "./styles";

const Main = () => {
  return (
    <MainContainer>
      <InnerContainer>
        <TextContainer>
          <TopTextContainer>
            <Title>Reliable, efficient delivery</Title>
            <Heading>Powered by Technology</Heading>
          </TopTextContainer>
          <Dsecription>
            Our Artificial Intelligence powered tools use millions of project
            data <br /> points to ensure that your project is successful
          </Dsecription>
        </TextContainer>
        <Card />
      </InnerContainer>
    </MainContainer>
  );
};

export default Main;
