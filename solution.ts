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

function getLength(value: any[] | string): number | undefined {
  if (typeof value === "string") {
    return value.length;
  } else if (Array.isArray(value)) {
    return value.length;
  }
}

class Person {
  constructor(
    public name: string,
    public age: number,
  ) {}
  getDetails() {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

interface IItem {
  title: string;
  rating: number;
}

function filterByRating(values: IItem[]): IItem[] {
  const fitlerItems = values.filter((item) => item.rating >= 4);
  return fitlerItems;
}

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

function getUniqueValues<T>(value1: T[], value2: T[]): T[] {
  const arr = [...value1, ...value2];
  const fitlerArray = arr.filter((item, index) => arr.indexOf(item) === index);
  return fitlerArray;
}

interface IProduct {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}

function calculateTotalPrice(values: IProduct[]) {
  const totolPrice = values
    .map((product) => {
      const price = product.price * product.quantity;
      const discount = product.discount
        ? 1 - product.discount / 100
        : 1;
      return price * discount;
    })
    .reduce((prev, curr) => prev + curr, 0);
  return totolPrice;
}
