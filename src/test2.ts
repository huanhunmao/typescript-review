// any void never unknown  区别

const a: any = 100 // 不限制类型  anyscript 比较危险 ⚠️

// void 和 any 相反  没有类型
function fn(): void {} // 常用于没有返回值 函数

// never 永远不存在的类型
function fn2(): never {
  // 死循环
  while (true) {}
}
// 抛出错误❌
function err(message: string): never {
  throw new Error(message)
}

// unknown 未知类型（更加安全的 any）
const b: unknown = 100
// 100.length  这样写校验报错

;(b as string).length // as 手动类型转化 告诉 TS 编译器 我知道 b 的类型 我对安全负责
