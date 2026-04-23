import { mutationOptions } from "@tanstack/react-query";
import axios, { isAxiosError } from "axios";
import type { BusinessAccount, BusinessAccountAddress } from "@/models/business-accounts/business-account";

type CreateBusinessAccountInput = {
  businessName: string;
  businessEmail: string;
  categories: string[];
  address?: BusinessAccountAddress;
  firstName: string;
  lastName: string;
  accountEmail: string;
  password: string;
};

type CreateBusinessAccountResponse = {
  success: true;
  data: {
    businessAccount: BusinessAccount;
  };
};

function createBusinessAccountMutationOptions() {
  return mutationOptions({
    async mutationFn(input: CreateBusinessAccountInput): Promise<{ businessAccount: BusinessAccount }> {
      try {
        const response = await axios.post<CreateBusinessAccountResponse>("/api/business-accounts", input);

        return response.data.data;
      } catch (error) {
        if (isAxiosError(error) && error.response?.status === 422) {
          const details = error.response.data?.details;
          if (details?.code === "DUPLICATE_EMAIL") {
            throw new Error("A business account with this email already exists");
          }
        }
        throw error;
      }
    }
  });
}

export { type CreateBusinessAccountInput, createBusinessAccountMutationOptions };
