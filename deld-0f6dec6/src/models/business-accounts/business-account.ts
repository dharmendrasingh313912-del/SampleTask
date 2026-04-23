export type BusinessAccountAddress = {
  address?: string;
  aptSuiteOther?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
};

export type BusinessAccount = {
  id: string;
  businessName: string;
  businessEmail: string;
  categories: string[];
  address: BusinessAccountAddress | null;
  firstName: string;
  lastName: string;
  accountEmail: string;
  password: string;
  phone: string | null;
  website: string | null;
  menuLink: string | null;
  createdAt: string;
  updatedAt: string;
};
