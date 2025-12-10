// 访问修饰符  public  protected  private
// class Person {
//   public name: string
//   protected age: number
//   private girlfriend: string = '小王'

//   constructor(name: string, age: number) {
//     this.name = name
//     this.age = age
//   }
// }

class Person{
    constructor(
        public name: string,
        protected age: number
        private girlfriend: string = '小王'
    ){}
}

class Employee extends Person {
  constructor(name: string, age: number) {
    super(name, age)
  }

  getInfo() {
    console.log(this.name)
    console.log(this.age) // 属性“age”受保护，只能在类“Person”及其子类中访问
    // console.log(this.girlfriend) “girlfriend”为私有属性，只能在类“Person”中访问
  }
}

const x = new Employee('ppx', 20)
x.name
// x.age  属性“age”受保护，只能在类“Person”及其子类中访问
// x.girlfriend 属性“girlfriend”为私有属性，只能在类“Person”中访问
