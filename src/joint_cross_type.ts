interface U1 {
  name: string;
  age: number;
}

interface U2 {
  name: string;
  city: string;
}

// 交叉类型
type UserType1 = U1 & U2;
const user1: UserType1 = {
  name: "x",
  city: "beijing",
  age: 20,
}; // 可以获取 U1 U2 所有属性（并级）
// 如果属性类型冲突  那么该属性类型是 never

// 基础类型 不能交叉 type T1 = never
type T1 = string & number;

// 联合类型 或 的关系
function fn(): U1 | U2 {
  return {
    name: "x",
    // age: 20,
    city: "guangzhou",
  };
}

type T = string | number;
const a: T = 100;

function fn1(a: number | string) {
  //   console.log(a.length); // 类型“number”上不存在属性“length”
}
