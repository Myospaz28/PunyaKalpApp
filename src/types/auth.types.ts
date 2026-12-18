
export type Language = 'en' | 'mr' | 'hi';

export interface Customer {
  id: number;
  name: string;
  username: string;
  mobile_number: string;
  email: string | null;

  dob: string | null;
  gender: 'Male' | 'Female' | 'Other' | null;
  address: string | null;

  role: string;
  status: string;
  is_verified: number;
  whatsapp_updates: number;

  created_at: string;
  updated_at: string | null;
  last_login: string | null;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: Customer;
}

export interface LoginPayload {
  mobile_number: string;
  password: string;
}

export interface SignupPayload {
  name: string;
  mobile_number: string;
  email?: string;
  password: string;
  whatsapp_updates: boolean;
}

export interface ProfileResponse {
  success: boolean;
  user: Customer;
}

export interface OrdersResponse {
  success: boolean;
  orders: {
    pooja: any[];
    vipPooja: any[];
    chadhava: any[];
  };
  count: {
    pooja: number;
    vipPooja: number;
    chadhava: number;
  };
}
