import { useEffect } from "react";
import { useWatch } from "react-hook-form";
import { NewCollectionDialogContent, NewCollectionFormActions, NewCollectionFormField } from "../sub-components";
import { defaultValues, useNewCollectionForm } from "../use-new-collection-form";
import { useCreatePopulatedCollection } from "./use-create-populated-collection";

type NewPopulatedCollectionDialogProps = {
  isOpen?: boolean;
  restaurantId: string;
  onSuccess: () => void;
};

function NewPopulatedCollectionDialog({ isOpen, restaurantId, onSuccess }: NewPopulatedCollectionDialogProps) {
  const {
    register,
    control,
    handleSubmit,
    setError,
    reset,
    formState: { errors }
  } = useNewCollectionForm();

  // Reset form when dialog opens
  useEffect(() => {
    if (isOpen) {
      reset(defaultValues, {
        keepErrors: false,
        keepDirty: false,
        keepIsSubmitted: false,
        keepTouched: false,
        keepIsValid: false,
        keepSubmitCount: false
      });
    }
  }, [isOpen, reset]);

  const handleSuccess = () => {
    onSuccess();
  };

  const { mutate, isPending } = useCreatePopulatedCollection({ restaurantId, onSuccess: handleSuccess, setError });

  const name = useWatch({ control, name: "name" });
  const isSaveDisabled = !name || name.length === 0;

  const onSubmit = handleSubmit((data) => {
    mutate({ name: data.name, restaurantIds: [restaurantId] });
  });

  return (
    <NewCollectionDialogContent>
      <form onSubmit={onSubmit}>
        <NewCollectionFormField register={register("name")} errors={errors.name} />
        <NewCollectionFormActions isPending={isPending} isSaveDisabled={isSaveDisabled} />
      </form>
    </NewCollectionDialogContent>
  );
}

export { NewPopulatedCollectionDialog, type NewPopulatedCollectionDialogProps };
