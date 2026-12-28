import { http } from "@/shared/api/http";
import { SERVER_ENDPOINTS } from "@/shared/config/server-endpoints";
import {
  CursorPaginationResponse,
  MembershipWithUser,
} from "@/shared/types/bd-types";

const getCompanyMemberships = async (
  companyId: string,
  cursorId?: string,
): Promise<CursorPaginationResponse<MembershipWithUser>> => {
  const limit = 10;
  const response = await http.get(
    SERVER_ENDPOINTS.company.CompanyMemberships(companyId),
    {
      params: {
        cursorId,
        limit,
      },
    },
  );

  return response.data;
};

export default getCompanyMemberships;
