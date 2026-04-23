import { useEffect } from "react";
import { useWatch } from "react-hook-form";
import { NewCollectionDialogContent, NewCollectionFormActions, NewCollectionFormField } from "../sub-components";
import { useNewCollectionForm } from "../use-new-collection-form";
import { useCreateEmptyCollection } from "./use-create-empty-collection";

type NewEmptyCollectionDialogProps = {
  isOpen?: boolean;
  onSuccess: () => void;
};

function NewEmptyCollectionDialog({ isOpen, onSuccess }: NewEmptyCollectionDialogProps) {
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
      reset(
        { name: "" },
        {
          keepErrors: false,
          keepDirty: false,
          keepIsSubmitted: false,
          keepTouched: false,
          keepIsValid: false,
          keepSubmitCount: false
        }
      );
    }
  }, [isOpen, reset]);

  const handleSuccess = () => {
    onSuccess();
  };

  const { mutate, isPending } = useCreateEmptyCollection({ onSuccess: handleSuccess, setError });

  const name = useWatch({ control, name: "name" });
  const isSaveDisabled = !name || name.length === 0;

  const onSubmit = handleSubmit((data) => {
    mutate({ name: data.name });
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

export { NewEmptyCollectionDialog, type NewEmptyCollectionDialogProps };
