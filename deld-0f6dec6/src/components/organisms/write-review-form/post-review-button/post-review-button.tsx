import { Button } from "@/components/atoms/button/button";

type PostReviewButtonProps = {
  isEditing?: boolean;
};

export function PostReviewButton({ isEditing = false }: PostReviewButtonProps) {
  return (
    <Button
      type="submit"
      data-testid={isEditing ? "update-review-button" : "post-review-button"}
      size="xl"
      className="mt-2 w-[200px]"
    >
      {isEditing ? "Update Review" : "Post Review"}
    </Button>
  );
}
