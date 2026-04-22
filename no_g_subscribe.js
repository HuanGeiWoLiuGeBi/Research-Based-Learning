// ==UserScript==
// @name         禁用B站G键关注
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  防止在B站看视频时误触G键关注UP主
// @author       You
// @match        *://www.bilibili.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    window.addEventListener('keydown', function(e) {
        // 检查按下的键是否是G或者g，并且不是在使用输入框（避免影响打字）
        if ((e.key === 'g' || e.key === 'G') && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
            console.log('已阻止G键关注功能');
            e.stopPropagation(); // 阻止事件传播
            e.preventDefault(); // 阻止默认行为（即关注）
        }
    }, true); // 捕获阶段执行，确保先于B站的监听器
})();