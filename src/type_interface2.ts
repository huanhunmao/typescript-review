// interface 可以多个合并声明为一个  （type 不可以❌）
interface User {
  name: string;
}
interface User {
  age: number;
}
const user1: User = {
  name: "ppx",
  age: 20,
};

// 扩展 interface 和 type 都可以
// interface User1 {
//     name: string
// }

// 或者这样也可以
type User1 = {
  name: string;
};

interface User2 extends User1 {
  age: number;
}
const user2: User2 = {
  name: "cc",
  age: 20,
};

type User3 = {
  name: string;
};
// 或者这样写
// interface User3 {
//     name: string
// }

type User4 = User3 & { age: number };
const user3: User4 = {
  name: "x",
  age: 20,
};
