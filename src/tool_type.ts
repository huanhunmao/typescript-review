interface User {
  name: string;
  age: number;
  city: string;
}
// Partial 可以少参数 相当于每个参数 这样表达 name?: 'ppx',
const u: Partial<User> = {
  // name: 'ppx',
  // age: 20,
  city: "guangzhou",
};

// Required 时所有的参数都要写上 不然会报错
const u1: Required<User> = {
  name: "ppx",
  age: 20,
  city: "guangzhou",
};

// Pick 选择哪几个 也只能用选定的
type User1 = Pick<User, "name" | "age">;
const u2: User1 = {
  name: "ppx",
  age: 20,
};

// Omit 不要哪个
type User2 = Omit<User, "age">;
const u3: User2 = {
  name: "ppx",
  city: "guangzhou",
};

// Readonly
type User3 = Readonly<User>;
const u4: User3 = {
  name: "ppx",
  age: 20,
  city: "guangzhou",
};

// 无法为“name”赋值，因为它是只读属性。
u4.name = "pc";

// const 和 readonly 区别
// const 定义单独变量
// readonly 定义属性

// 比如这样
interface User4 {
  readonly name: string;
}
