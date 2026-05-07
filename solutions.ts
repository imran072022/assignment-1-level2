// Solution - 1
function filterEvenNumbers(input: number[]): number[] {
  return input.filter((n) => n % 2 === 0);
}

// Solution - 2
function reverseString(input: string): string {
  return input.split("").reverse().join("");
}

// Solution - 3
type StringOrNumber = string | number;
function checkType(input: StringOrNumber): "String" | "Number" {
  if (typeof input === "string") return "String";
  return "Number";
}

// Solution - 4
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// Solution - 5
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}
function toggleReadStatus(book: Book): Book & { isRead: boolean } {
  return { ...book, isRead: true };
}

// Solution - 6
class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}
class Student extends Person {
  grade: string;
  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }
  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

// Solution - 7
function getIntersection(param1: number[], param2: number[]): number[] {
  return param1.filter((number) => param2.includes(number));
}
