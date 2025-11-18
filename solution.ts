function formatValue(
  value: string | number | boolean,
): string | number | boolean | undefined {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else if (typeof value === "boolean") {
    return !value;
  }
}

// console.log(formatValue("hello"));
// console.log(formatValue(5));
// console.log(formatValue(true));

function getLength(value: any[] | string): number | undefined {
  if (typeof value === "string") {
    return value.length;
  } else if (Array.isArray(value)) {
    return value.length;
  }
}
// console.log(getLength('typescript'));
// console.log(getLength([10, 20, 30, 40]));

class Person {
  constructor(
    public name: string,
    public age: number,
  ) {}
  getDetails() {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

const person1 = new Person("John Doe", 30);
// console.log(person1.getDetails());

const person2 = new Person("Alice", 25);
// console.log(person2.getDetails());

interface IItem {
  title: string;
  rating: number;
}

function filterByRating(values: IItem[]): IItem[] {
  const fitlerItems = values.filter((item) => item.rating >= 4);
  return fitlerItems;
}

const books = [
  { title: "Book A", rating: 4.5 },
  { title: "Book B", rating: 3.2 },
  { title: "Book C", rating: 5.0 },
];

// console.log(filterByRating(books));

interface IPerson {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

function filterActiveUsers(values: IPerson[]): IPerson[] {
  const fitlerItems = values.filter((item) => item.isActive);
  return fitlerItems;
}

const users: IPerson[] = [
  { id: 1, name: "Rakib", email: "rakib@example.com", isActive: true },
  { id: 2, name: "Asha", email: "asha@example.com", isActive: false },
  { id: 3, name: "Rumi", email: "rumi@example.com", isActive: true },
];

// console.log(filterActiveUsers(users));

interface IBook {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails(value: IBook): void {
  console.log(
    `Title: ${value.title}, Author: ${value.author}, Published: ${value.publishedYear}, Available: ${value.isAvailable ? "Yes" : "No"}`,
  );
}

const myBook: IBook = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925,
  isAvailable: true,
};

// printBookDetails(myBook);

function getUniqueValues<T>(value1: T[], value2: T[]): T[] {
  const arr = [...value1, ...value2];
  const fitlerArray = arr.filter((item, index) => arr.indexOf(item) === index);
  return fitlerArray;
}

const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];
// console.log(getUniqueValues(array1, array2));

interface IProduct {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}

function calculateTotalPrice(values: IProduct[]) {
  const totolPrice = values.map(product => {
        const basePrice = product.price * product.quantity;
        const discountMultiplier = product.discount
          ? (1 - product.discount / 100)
          : 1;
        return basePrice * discountMultiplier;
      })
      .reduce((total, productTotal) => total + productTotal, 0);  return totolPrice
}

const products = [
  { name: 'Pen', price: 10, quantity: 2 },
  { name: 'Notebook', price: 25, quantity: 3, discount: 10 },
  { name: 'Bag', price: 50, quantity: 1, discount: 20 },
];

console.log(calculateTotalPrice(products));
