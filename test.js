// ==================== 1. 变量声明 ====================
console.log("=== 1. 变量声明 ===");

// var (旧式声明，函数作用域)
var oldVariable = "我是var变量";
console.log("var变量:", oldVariable);

// let (现代声明，块级作用域)
let modernVariable = "我是let变量";
modernVariable = "我可以重新赋值";
console.log("let变量:", modernVariable);

// const (常量，不可重新赋值)
const constantVariable = "我是常量";
// constantVariable = "错误！不能重新赋值"; // 这会报错
console.log("常量:", constantVariable);

// ==================== 2. 数据类型 ====================
console.log("\n=== 2. 数据类型 ===");

// 数字类型
let number = 42;
let float = 3.14;
let infinity = Infinity;
let notANumber = NaN;
console.log("数字:", number, float, infinity, notANumber);

// 字符串类型
let singleQuotes = '单引号字符串';
let doubleQuotes = "双引号字符串";
let backticks = `模板字符串，可以嵌入变量 ${number}`;
console.log("字符串:", singleQuotes, doubleQuotes, backticks);

// 布尔类型
let isTrue = true;
let isFalse = false;
console.log("布尔值:", isTrue, isFalse);

// null 和 undefined
let emptyValue = null;
let notDefined = undefined;
console.log("null和undefined:", emptyValue, notDefined);

// Symbol (ES6新增)
let symbol1 = Symbol("唯一标识");
let symbol2 = Symbol("唯一标识");
console.log("Symbol是否相等:", symbol1 === symbol2); // false

// BigInt (ES2020新增)
let bigNumber = 9007199254740991n;
console.log("BigInt:", bigNumber);

// 对象类型
let person = {
    name: "张三",
    age: 25,
    hobbies: ["读书", "编程"]
};
console.log("对象:", person);

// 数组类型
let fruits = ["苹果", "香蕉", "橙子"];
console.log("数组:", fruits);

// 函数类型
function greet(name) {
    return `你好，${name}！`;
}
console.log("函数:", greet("李四"));

// ==================== 3. 运算符 ====================
console.log("\n=== 3. 运算符 ===");

// 算术运算符
let a = 10, b = 3;
console.log("算术运算:");
console.log(`加法: ${a} + ${b} = ${a + b}`);
console.log(`减法: ${a} - ${b} = ${a - b}`);
console.log(`乘法: ${a} * ${b} = ${a * b}`);
console.log(`除法: ${a} / ${b} = ${a / b}`);
console.log(`取余: ${a} % ${b} = ${a % b}`);
console.log(`幂运算: ${a} ** ${b} = ${a ** b}`);

// 比较运算符
console.log("\n比较运算:");
console.log(`相等(==): ${a == 10}`);
console.log(`严格相等(===): ${a === "10"}`);
console.log(`不相等(!=): ${a != b}`);
console.log(`严格不相等(!==): ${a !== "10"}`);
console.log(`大于: ${a > b}, 小于: ${a < b}`);

// 逻辑运算符
console.log("\n逻辑运算:");
let x = true, y = false;
console.log(`AND(&&): ${x && y}`);
console.log(`OR(||): ${x || y}`);
console.log(`NOT(!): ${!x}`);

// 三元运算符
let age = 18;
let canVote = age >= 18 ? "可以投票" : "不能投票";
console.log("\n三元运算符:", canVote);

// ==================== 4. 控制流程 ====================
console.log("\n=== 4. 控制流程 ===");

// if-else语句
let score = 85;
console.log("if-else语句:");
if (score >= 90) {
    console.log("成绩等级: A");
} else if (score >= 80) {
    console.log("成绩等级: B");
} else {
    console.log("成绩等级: C");
}

// switch语句
let day = "Monday";
console.log("\nswitch语句:");
switch(day) {
    case "Monday":
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
    case "Friday":
        console.log("工作日");
        break;
    case "Saturday":
    case "Sunday":
        console.log("周末");
        break;
    default:
        console.log("无效的星期");
}

// for循环
console.log("\nfor循环:");
for (let i = 0; i < 5; i++) {
    console.log(`循环次数: ${i}`);
}

// while循环
console.log("\nwhile循环:");
let count = 0;
while (count < 3) {
    console.log(`while计数: ${count}`);
    count++;
}

// do-while循环
console.log("\ndo-while循环:");
let j = 0;
do {
    console.log(`do-while计数: ${j}`);
    j++;
} while (j < 3);

// for...of循环 (遍历可迭代对象)
console.log("\nfor...of循环:");
let colors = ["红", "绿", "蓝"];
for (let color of colors) {
    console.log(`颜色: ${color}`);
}

// for...in循环 (遍历对象属性)
console.log("\nfor...in循环:");
let car = {brand: "丰田", model: "凯美瑞", year: 2023};
for (let key in car) {
    console.log(`${key}: ${car[key]}`);
}

// ==================== 5. 函数 ====================
console.log("\n=== 5. 函数 ===");

// 函数声明
function add(x, y) {
    return x + y;
}
console.log("函数声明:", add(5, 3));

// 函数表达式
const subtract = function(x, y) {
    return x - y;
};
console.log("函数表达式:", subtract(10, 4));

// 箭头函数 (ES6)
const multiply = (x, y) => x * y;
console.log("箭头函数:", multiply(6, 7));

// 默认参数
function greetWithDefault(name = "朋友") {
    return `你好，${name}！`;
}
console.log("默认参数:", greetWithDefault());

// 剩余参数
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
console.log("剩余参数:", sum(1, 2, 3, 4, 5));

// ==================== 6. 数组方法 ====================
console.log("\n=== 6. 数组方法 ===");

let numbers = [1, 2, 3, 4, 5];
console.log("原数组:", numbers);

// map
let doubled = numbers.map(num => num * 2);
console.log("map(翻倍):", doubled);

// filter
let evens = numbers.filter(num => num % 2 === 0);
console.log("filter(偶数):", evens);

// reduce
let sum_all = numbers.reduce((acc, num) => acc + num, 0);
console.log("reduce(求和):", sum_all);

// forEach
console.log("forEach遍历:");
numbers.forEach(num => console.log(`数字: ${num}`));

// find
let found = numbers.find(num => num > 3);
console.log("find(第一个大于3的数):", found);

// ==================== 7. 对象操作 ====================
console.log("\n=== 7. 对象操作 ===");

// 对象字面量增强 (ES6)
let name = "王五";
let user = {
    name,  // 相当于 name: name
    age: 30,
    sayHello() {  // 方法简写
        return `你好，我是${this.name}`;
    }
};
console.log("对象增强:", user);
console.log("对象方法:", user.sayHello());

// 解构赋值
let {name: userName, age: userAge} = user;
console.log("解构赋值:", userName, userAge);

// 展开运算符
let newUser = {...user, city: "北京"};
console.log("展开运算符:", newUser);

// ==================== 8. 错误处理 ====================
console.log("\n=== 8. 错误处理 ===");

try {
    // 尝试执行可能出错的代码
    let result = 10 / 0;
    console.log("计算结果:", result);

    // 抛出自定义错误
    if (result === Infinity) {
        throw new Error("除以零错误");
    }
} catch (error) {
    console.log("捕获到错误:", error.message);
} finally {
    console.log("finally块总是执行");
}

// ==================== 9. 类和面向对象 ====================
console.log("\n=== 9. 类和面向对象 ===");

class Animal {
    constructor(name) {
        this.name = name;
    }

    speak() {
        return `${this.name}发出声音`;
    }
}

class Dog extends Animal { // 继承Animal的特性（name和speak）
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }

    speak() {
        return `${this.name}汪汪叫`;
    }

    static info() {
        return "狗是人类最好的朋友";
    }
}

let dog = new Dog("旺财", "金毛");
console.log("类实例:", dog);
console.log("方法调用:", dog.speak());
console.log("静态方法:", Dog.info());

// ==================== 10. 异步编程 ====================
console.log("\n=== 10. 异步编程 ===");

// Promise
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// async/await
async function asyncExample() {
    console.log("开始异步操作...");
    await delay(1000);
    console.log("1秒后执行完成");
    return "异步结果";
}

// 执行异步函数
asyncExample().then(result => {
    console.log("Promise结果:", result);
});

// 定时器
console.log("设置定时器...");
setTimeout(() => {
    console.log("定时器执行");
}, 500);

// ==================== 11. 模块导入导出 (概念演示) ====================
console.log("\n=== 11. 模块导入导出 ===");
console.log(`
// 导出模块 (math.js)
export const PI = 3.14159;
export function square(x) { return x * x; }

// 导入模块 (main.js)
import { PI, square } from './math.js';
`);

console.log("\n=== 示例程序结束 ===");