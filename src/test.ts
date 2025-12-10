const str: string = '123'
const num: number = 123

// 不常用
const a: undefined = undefined
const b: null = null

// 自动类型断言  根据所写类型断言 不用定义类型
const n1 = 100

// js 数组里可以包含多种类型
// const arr = [10, 20, 'x', {}, []]

// ts 数组 定义单一类型
const arr: number[] = [1, 2, 3]
const arr1: Array<string> = ['1', '2', '3'] // 泛型

// 元组 多个类型  用的少容易混乱
const x: [string, number] = ['x', 123]

// 枚举 （本质就是 js 对象 ）
// ts 最终被编译为 js
enum Color {
  Red,
  Green,
  Yellow,
}

const c: Color = Color.Red

// 常见不可枚举的
// 比如外部网站获取的一段 html 格式 <br><p>xxxxx</p></br> 格式可能比较乱

// 对象和函数
interface User {
  name: string
  age: number
  sayHi: (a: string) => string
}

const user: User = {
  name: 'ppx',
  age: 20,
  sayHi(a: string) {
    return 'Hi'
  },
}
