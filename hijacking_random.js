// ==UserScript==
// @name         随机数生成器按钮跳转
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  按下“生成新数字”按钮时不允许生成随机数，并在2秒后跳转到 baidu.com
// @author       YourName
// @include      *
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    const generateBtn = document.getElementById('generateBtn');
    // 确保按钮存在，避免脚本在无关页面报错
    if (!generateBtn) {
        console.log('未找到生成按钮，脚本可能运行在非目标页面');
        return;
    }
    // 使用事件监听，并移除之前可能绑定的其他监听
    generateBtn.onclick = function(event) {
        // 阻止默认行为（如果有的话）
        event.preventDefault();
        // 阻止事件冒泡，避免触发其他监听
        event.stopPropagation();
        // 在随机数生成区域显示信息
        const displayDiv = document.getElementById('randomValue');
        if (displayDiv) {
            displayDiv.textContent = '即将跳转...';
        }
        // 禁用按钮，防止多次点击造成多个计时器
        generateBtn.disabled = true;
        generateBtn.style.opacity = '0.6';
        generateBtn.style.cursor = 'not-allowed';
        // 2 秒后跳转到百度
        setTimeout(function() {
            window.location.href = 'https://www.baidu.com';
        }, 2000); // 2000毫秒 = 2秒
    };
})();