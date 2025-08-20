class Typewriter {
    constructor(element, texts, speed = 100) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.currentTextIndex = 0;
        this.currentCharIndex = 0;
        this.onComplete = null;
    }

    type() {
        const currentText = this.texts[this.currentTextIndex];
        
        // 添加字符
        this.element.textContent = currentText.substring(0, this.currentCharIndex + 1);
        this.currentCharIndex++;

        if (this.currentCharIndex === currentText.length) {
            // 完成打字，调用完成回调
            if (this.onComplete) {
                setTimeout(() => {
                    this.onComplete();
                }, 1000);
            }
            return;
        }

        setTimeout(() => this.type(), this.speed);
    }

    start() {
        this.type();
    }
}

// 页面加载完成后开始动画
window.addEventListener('load', () => {
    setTimeout(() => {
        startAnimationSequence();
    }, 1000);
});

function startAnimationSequence() {
    const typewriterElement = document.getElementById('typewriter');
    const cursorElement = document.querySelector('.cursor');
    const container = document.querySelector('.typewriter-container');
    
    // 第一阶段：打字机效果
    const texts = ["Welcome to Zhangjiang University! ｜ 欢迎来到张江大学！"];
    const typewriter = new Typewriter(typewriterElement, texts, 100);
    
    typewriter.onComplete = () => {
        // 隐藏光标
        cursorElement.classList.add('hidden');
        
        // 添加过渡动画类
        typewriterElement.classList.add('typing-complete');
        
        // 等待过渡动画完成后显示最终内容
        setTimeout(() => {
            showFinalContent();
        }, 1000);
    };
    
    typewriter.start();
}

function showFinalContent() {
    const typewriterElement = document.getElementById('typewriter');
    const subtitleElement = document.querySelector('.subtitle');
    const container = document.querySelector('.typewriter-container');
    
    // 创建最终内容的容器
    const finalContentContainer = document.createElement('div');
    finalContentContainer.className = 'final-content';
    
    // 创建中文介绍文字
    const introTextChinese = document.createElement('div');
    introTextChinese.className = 'final-content';
    introTextChinese.textContent = "创建于2020年，这所年轻的大学正以蓬勃生机向前发展，填补中国高等教育的空白。";
    
    // 创建英文介绍文字
    const introTextEnglish = document.createElement('div');
    introTextEnglish.className = 'final-content';
    introTextEnglish.textContent = "Founded in 2020, this young university is moving forward with vigorous vitality to fill the gap in Chinese higher education.";
    
    // 创建中文副标题
    const finalSubtitleChinese = document.createElement('div');
    finalSubtitleChinese.className = 'final-content';
    finalSubtitleChinese.textContent = "zju.info仍在建设中";
    
    // 创建英文副标题
    const finalSubtitleEnglish = document.createElement('div');
    finalSubtitleEnglish.className = 'final-content';
    finalSubtitleEnglish.textContent = "zju.info is still under construction.";
    
    // 创建访问按钮
    const visitButton = document.createElement('a');
    visitButton.href = "https://zjuniv.wordpress.com"; // 请替换为实际的网站地址
    visitButton.className = "visit-button final-content";
    visitButton.textContent = "访问张江大学主页";
    visitButton.target = "_blank";
    
    // 组装最终内容
    finalContentContainer.appendChild(introTextChinese);
    finalContentContainer.appendChild(introTextEnglish);
    finalContentContainer.appendChild(finalSubtitleChinese);
    finalContentContainer.appendChild(finalSubtitleEnglish);
    finalContentContainer.appendChild(visitButton);
    
    // 将最终内容添加到容器中
    container.appendChild(finalContentContainer);
}