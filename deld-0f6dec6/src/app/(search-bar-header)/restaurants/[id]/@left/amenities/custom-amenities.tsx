import { Cross } from "lucide-react";
import { AmenityItem, AmenityItemIcon, AmenityItemText } from "./amenity-item";

function HealthScoreAmenityItem() {
  return (
    <AmenityItem
      data-testid="health-score-amenity-item"
      icon={
        <AmenityItemIcon asChild>
          <Cross />
        </AmenityItemIcon>
      }
      text={
        <AmenityItemText asChild>
          <div className="flex flex-col">
            <div>
              <a href="#" data-testid="health-score-link">
                Health Score
              </a>{" "}
              Pass
            </div>
            <div className="text-foreground-secondary text-xs font-normal">
              Powered by Health Department Intelligence
            </div>
          </div>
        </AmenityItemText>
      }
    />
  );
}

export { HealthScoreAmenityItem };
