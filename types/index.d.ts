declare type signInProps = {
  email: string;
  password?: string;
};

declare type SignUpParams = {
  firstName: string;
  lastName: string;
  address1: string;
  city: string;
  state: string;
  postalCode: string;
  dateOfBirth: string;
  ssn: string;
  email: string;
  password?: string;
};

declare type User = {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  address1: string;
  city: string;
  state: string;
  postal_code: string;
  date_of_birth: string;
  ssn: string;
  dwolla_customer_id: string;
  dwolla_customer_url: string;
};

declare type exchangePublicTokenProps = {
  publicToken: string;
  user: User;
};

declare type PlaidLinkProps = {
  user: User;
  variant?: 'primary' | 'ghost';
};
