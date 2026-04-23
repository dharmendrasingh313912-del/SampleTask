import { queryOptions } from "@tanstack/react-query";
import axios from "axios";
import type { CompletionStatus } from "@/models/business-accounts/completion-status";

type GetCompletionStatusResponse = {
  success: true;
  data: {
    completionStatus: CompletionStatus;
  };
};

function getCompletionStatusQueryOptions() {
  return queryOptions({
    queryKey: ["businessAccountCompletionStatus"],
    async queryFn(): Promise<CompletionStatus> {
      const response = await axios.get<GetCompletionStatusResponse>("/api/business-accounts/completion-status");
      return response.data.data.completionStatus;
    }
  });
}

export { getCompletionStatusQueryOptions };
