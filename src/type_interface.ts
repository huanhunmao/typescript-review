// interface
interface User {
  name: string;
  age: number;
  getName: () => string;
}

const user: User = {
  name: "ppx",
  age: 20,
  getName() {
    return "xxxx";
  },
};

// type
type UserType = {
  name: string;
  age: number;
  getName: () => string;
};

const user1: UserType = {
  name: "ppx",
  age: 20,
  getName() {
    return "xxxx";
  },
};

class UserClass implements UserType {
  name = "ppx";
  age = 20;
  getName() {
    return "xxxx";
  }
}

// 或者
class UserClass1 implements User {
  name = "ppx";
  age = 20;
  getName() {
    return "xxxx";
  }
}

//------------------
// type 基础类型 interface 不行
type name = string;
type list = Array<string>;

// type 可联合类型 交叉类型  interface 不行
type info = string | number;

type T1 = { name: string };
type T2 = { age: number };
type T3 = T1 | T2;
type T4 = T1 & T2;

const a: T3 = { name: "ppx", age: 20 };

// typeof
type T5 = typeof a;

// 扩展 keyof
type K1 = keyof T4;
const k: K1 = "age";
