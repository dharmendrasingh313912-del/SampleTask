import { LeftPageFallback } from "./@left/fallback";
import { RightPageFallback } from "./@right/fallback";
import { Container, LeftColumn, RightColumn } from "./sub-components";

function CollectionItemsLayoutFallback() {
  return (
    <Container>
      <LeftColumn>
        <LeftPageFallback />
      </LeftColumn>
      <RightColumn>
        <RightPageFallback />
      </RightColumn>
    </Container>
  );
}

export default CollectionItemsLayoutFallback;
