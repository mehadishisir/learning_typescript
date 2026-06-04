type RichStudent = {
  car: string;
  phone: string;
  house: string;
};

type RichStudentKeys = keyof RichStudent;

const asset1: RichStudentKeys = "car";
const asset2: RichStudentKeys = "phone";
const asset3: RichStudentKeys = "house";

type User = {
  id: number;
  name: string;
  email: string;
};

const user: User = {
  id: 1,
  name: "John Doe",
  email: "john.doe@example.com",
};

// Generic function
const getPropertyFromObj = <T, K extends keyof T>(
  obj: T,
  key: K
): T[K] => {
  return obj[key];
};

const userName = getPropertyFromObj(user, "name");
console.log(userName);

const product = {
  id: 101,
  name: "Laptop",
  price: 999.99,
};

const productPrice = getPropertyFromObj(product, "price");
console.log(productPrice);