import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const newCollectionFormSchema = z.object({
  name: z.string().min(1, "Collection name must be at least 1 character")
});

type NewCollectionFormData = z.infer<typeof newCollectionFormSchema>;

export const defaultValues: NewCollectionFormData = {
  name: ""
};

function useNewCollectionForm() {
  return useForm<NewCollectionFormData>({
    resolver: zodResolver(newCollectionFormSchema),
    mode: "onSubmit",
    defaultValues
  });
}

export { type NewCollectionFormData, useNewCollectionForm };
