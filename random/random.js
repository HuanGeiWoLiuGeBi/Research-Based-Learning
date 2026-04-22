// DOM 元素（Document Object Model Element）是 HTML 文档中的节点对象，代表页面上的一个具体标签。
const randomValueEl = document.getElementById('randomValue');
const minInput = document.getElementById('minInput');
const maxInput = document.getElementById('maxInput');
const generateBtn = document.getElementById('generateBtn');

// 随机函数
function generateRandomNumber() {
    // 获取输入值
    let min = Number(minInput.value);
    let max = Number(maxInput.value);
    // 验证输入是否有效
    if (!Number.isInteger(min) || !Number.isInteger(max) || isNaN(min) || isNaN(max)
    || minInput.value === '' || maxInput.value === '' || min > max) {
        randomValueEl.textContent = '输入不规范';
        return;
    }
    // 生成随机整数，包含两端
    const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
    // 更新显示
    randomValueEl.textContent = randomNum;
}

// 绑定事件：当 generateBtn 这个元素被点击，执行 generateRandomNumber
generateBtn.addEventListener('click', generateRandomNumber);