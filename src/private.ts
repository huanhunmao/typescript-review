// # 和 private 区别
class Person {
  #salary: number
  constructor(private name: string, salary: number) {
    this.#salary = salary
  }
}

const p = new Person('xxx', 5000)
console.log(p.name) // 属性“name”为私有属性，只能在类“Person”中访问
console.log((p as any).name) // 这样可以拿到
// console.log(p.#salary) // 属性 "#salary" 在类 "Person" 外部不可访问，因为它具有专用标识符
// console.log((p as any).salary) // 这样也不行
