import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { type UpdateBasicInfoSchema, updateBasicInfoSchema } from "@/validation/basic-info-schema";

type BasicInfoFormValues = UpdateBasicInfoSchema;

type UseBasicInfoFormProps = {
  businessName: string;
  phone?: string;
  website?: string;
  menuLink?: string;
};

function useBasicInfoForm(props: UseBasicInfoFormProps) {
  return useForm<BasicInfoFormValues>({
    resolver: zodResolver(updateBasicInfoSchema),
    values: {
      businessName: props.businessName,
      phone: props.phone || "",
      website: props.website || "",
      menuLink: props.menuLink || ""
    },
    mode: "onSubmit"
  });
}

export { type BasicInfoFormValues, useBasicInfoForm };
