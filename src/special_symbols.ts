// ts 中的一些特殊符号

// ? 可选符号
interface User {
  name: string;
  age?: number; // 可选
}

const u: User = {
  name: "ppx",
};

function fn(a: number, b?: number) {
  // b可选
  console.log(a, b);
}
fn(10);

// ?. 可选链
const user: any = {
  info: {
    city: "北京",
  },
};
// 如果 user或者info 不存在 会报错
const city = user.info.city;
// 一般会写成
const city1 = user && user.info && user.info.city;
// 可以写成这样 简单些
const city2 = user?.info?.city;

// ?? 空值合并符号 （只有左侧是  undefined / null 才会返回右侧）
const user1: any = {
  name: "ppx",
  index: 0,
};
const u1 = user1.name || "暂无"; // 可以

// 但对于 index 会出现问题
const order = user1.index || "暂无"; // 如果这样写会展示 '暂无'

const order1 = user1.index ?? "暂无"; // 这样会展示 0

// ！ 非空断言 (表示你已经知道 目标值不会为 undefined)
function fn1(a?: string) {
  return a!.length; // a 可能为 undefined 会报错
}

// _ 数字分隔符  打印结果 不带分隔符号
const million = 1_000_000;
const phone = 135_2222_3333;
console.log(million);
console.log(phone);
