import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const renameCollectionSchema = z.object({
  name: z.string().min(1, "Collection name must be at least 1 character")
});

type RenameCollectionFormData = z.infer<typeof renameCollectionSchema>;

function useRenameCollectionForm(defaultName: string) {
  return useForm<RenameCollectionFormData>({
    resolver: zodResolver(renameCollectionSchema),
    mode: "onTouched",
    defaultValues: {
      name: defaultName
    }
  });
}

export { type RenameCollectionFormData, useRenameCollectionForm };
