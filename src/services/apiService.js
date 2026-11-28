const PRODUCTS_URL = 'https://dummyjson.com/products';
const USERS_URL = 'https://dummyjson.com/users';


export const fetchProducts = async () => {
  const response = await fetch(PRODUCTS_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch products (Status: ${response.status})`);
  }
  const data = await response.json();
  return data.products; 
};

export const fetchUsers = async () => {
  const response = await fetch(USERS_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch users (Status: ${response.status})`);
  }
  const data = await response.json();
  return data.users; 
};

