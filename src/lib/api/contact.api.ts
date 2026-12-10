import { api } from './api';
import { unwrapResponse } from './unwrap';

import type { ApiResponse } from '@/types/api';
import type { ContactFormData } from '@/types/forms';

export const contactApi = {
  submit: async (data: ContactFormData): Promise<void> => {
    const res = await api.post<ApiResponse<null>>('/contact', data);

    unwrapResponse(res.data);
  },
};
