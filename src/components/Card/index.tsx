import Calculator from "../../assets/icons/icon-calculator.svg";
import Karma from "../../assets/icons/icon-karma.svg";
import Supervisor from "../../assets/icons/icon-supervisor.svg";
import Team from "../../assets/icons/icon-team-builder.svg";
import {
  CardsContainer,
  MiddleContainer,
  ImageContainer,
  Heading,
  Text,
  TextContainer,
  SupervisorCard,
  TeamCard,
  KarmaCard,
  CalculatorCard,
} from "./styles";

const Card = () => {
  return (
    <CardsContainer>
      <SupervisorCard>
        <TextContainer>
          <Heading>Supervisor</Heading>
          <Text>
            Monitors activity to identify project <br /> roadblocks
          </Text>
        </TextContainer>
        <ImageContainer>
          <Supervisor />
        </ImageContainer>
      </SupervisorCard>

      <MiddleContainer>
        <TeamCard>
          <TextContainer>
            <Heading>Team Builder</Heading>
            <Text>
              Scans our talent network to create the <br /> optimal team for
              your project
            </Text>
          </TextContainer>
          <ImageContainer>
            <Team />
          </ImageContainer>
        </TeamCard>

        <KarmaCard>
          <TextContainer>
            <Heading>Karma</Heading>
            <Text>
              Regularly evaluates our talent to ensure <br /> quality
            </Text>
          </TextContainer>
          <ImageContainer>
            <Karma />
          </ImageContainer>
        </KarmaCard>
      </MiddleContainer>
      <CalculatorCard>
        <TextContainer>
          <Heading>Calculator</Heading>
          <Text>
            Uses data from past projects to provide <br /> better delivery
            estimates
          </Text>
        </TextContainer>
        <ImageContainer>
          <Calculator />
        </ImageContainer>
      </CalculatorCard>
    </CardsContainer>
  );
};

export default Card;
