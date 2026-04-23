import { Bookmark } from "lucide-react";
import { Button } from "@/components/atoms/button/button";

function SaveActionButtonFallback() {
  return (
    <Button variant="outline" size="xl" loading data-testid="save-action-button-loading">
      <Bookmark className="size-6" />
      Save
    </Button>
  );
}

export { SaveActionButtonFallback };
