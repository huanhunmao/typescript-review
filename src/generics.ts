// 泛型
interface User {
  name: string;
  age: number;
}

const list: Array<User> = [
  {
    name: "ppx",
    age: 20,
  },
];

// 定义在函数
function fn<T>(arg: T): T {
  return arg;
}
const x = fn<string>("x");
const x1 = fn<number>(100);

// 可以多个参数
function fn1<T, U>(a: T, b: U) {
  console.log(a, b);
}
fn1<string, number>("x", 10);

// 定义在 class
class SomeClass<T> {
  name: T;
  constructor(name: T) {
    this.name = name;
  }
  getName(): T {
    return this.name;
  }
}
const s1 = new SomeClass<string>("xx");
const s2 = new SomeClass<number>(100);

// 定义在 type
const myFn: <U>(arg: U) => U = fn;

// 定义在 interface
const list1: Array<string> = ["x"];
interface F1<T> {
  (arg: T): T;
}
const myFn2: F1<string> = fn;

// 泛型可以传入任何类型
interface User {
  name: string;
  age: number;
}

const u = fn<User>({ name: "ppx", age: 20 });

// 泛型可以当作任何类型使用
function fn3<T>(arg: Array<T>) {
  console.log(arg);
}
fn3<string>(["x"]);
fn3<number>([100]);

// 泛型扩展  可以 extends 得到其他的
interface F2 {
  length: number;
}

function fn4<T extends F2>(arg: T) {
  console.log(arg.length);
}
