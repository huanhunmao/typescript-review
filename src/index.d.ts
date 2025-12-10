// xx.d.ts 声明文件

declare interface Window {
  test: string;
}

interface Obj {
  [key: string]: any;
}
const o1: Obj = {
  a: 10,
  b: 20,
};
o1.c = 30;
o1.d = "40";

declare module "someModule" {
  function fn(a: number): void {}
  export { fn };
}
