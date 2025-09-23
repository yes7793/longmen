// 页面数据配置
const pageData = {
    "记名处": {
        title: "记名处",
        titleImage: "image/title (3).png",
        description: "记名处是古代科举考试的重要场所，考生在此登记姓名和籍贯。",
        contentImage: "image/jimingchu.png",
        customPage: "jimingchu.html"
    },
    "藏经阁": {
        title: "藏经阁",
        titleImage: "image/title (2).png",
        description: "藏经阁是收藏经典书籍的地方，文人学子常来此研读经典。",
        contentImage: "image/xsm.png",
        customPage: "cangjingge.html"
    },
    "钟鼓楼": {
        title: "钟鼓楼",
        titleImage: "image/钟鼓楼.png",
        description: "钟鼓楼是古代重要的报时建筑，晨钟暮鼓，响彻云霄。",
        contentImage: "image/钟鼓楼主页.png",
        customPage: "zhonggulou.html"
    },
    "功德堂": {
        title: "功德堂",
        titleImage: "image/功德堂主页标识.png",
        description: "功德堂是记录善行功德的场所，供奉功德簿与扬善榜，彰显善举。",
        contentImage: "image/功德堂主页.png",
        customPage: "gongdetang.html"
    },
    "贺辰司": {
        title: "贺辰司",
        titleImage: "image/贺辰司.png",
        description: "贺辰司是负责记录与管理门派重要节日及生辰的机构，传承礼仪文化。",
        contentImage: "image/贺辰司主页.png",
        customPage: "hechensi.html"
    },
    "山门布告": {
        title: "山门布告",
        titleImage: "image/山门布告.png",
        description: "山门布告是公布门派重要通知和公告的地方，包括门禁、活动和重要事项。",
        contentImage: "image/山门布告.png",
        customPage: "shanmenbugao.html"
    },
    "议事堂": {
        title: "议事堂",
        titleImage: "image/议事堂主页标识.png",
        description: "议事堂是门派弟子商议大事、交流心得的重要场所，在此共商门派发展大计。",
        contentImage: "image/议事堂主页.png",
        customPage: "yishitang.html"
    },
    "执事堂": {
        title: "执事堂",
        titleImage: "image/执事堂.png",
        description: "执事堂是门派执事人员办公之所，负责门派日常事务管理。",
        contentImage: "image/执事堂主页.png",
        customPage: "zhishitang.html"
    },
    "珍宝阁": {
        title: "珍宝阁",
        titleImage: "image/珍宝阁.png",
        description: "珍宝阁是收藏门派珍贵器物和宝物的地方，陈列各类稀世珍宝。",
        contentImage: "image/珍宝阁主页.png",
        customPage: "zhenbaoge.html"
    },
    "后山·长老院": {
        title: "后山·长老院",
        titleImage: "image/后山.png",
        description: "后山·长老院是门派长老静修和议事的重要场所，环境清幽雅致。",
        contentImage: "image/后山.png",
        customPage: "houshan.html"
    }
};

// 声明全局变量
let hotspots, secondaryPage, pageTitleImage, pageDescription, contentImage;

// 显示二级页面
function showSecondaryPage(area) {
    const data = pageData[area];
    if (!data) return;

    // 如果有自定义页面，直接跳转
    if (data.customPage) {
        window.location.href = data.customPage;
        return;
    }

    // 更新页面内容
    pageTitleImage.src = data.titleImage;
    pageTitleImage.alt = data.title;
    pageDescription.textContent = data.description;
    contentImage.src = data.contentImage;
    contentImage.alt = data.title;

    // 显示二级页面
    secondaryPage.classList.remove('hidden');
    secondaryPage.classList.add('show');
}



// 打开内院弹窗
function showInnerCourtModal() {
    const modal = document.getElementById('inner-court-modal');
    if (modal) {
        modal.classList.remove('hidden');
        // 阻止背景滚动
        document.body.style.overflow = 'hidden';
    }
}

// 关闭内院弹窗
function closeInnerCourtModal() {
    const modal = document.getElementById('inner-court-modal');
    if (modal) {
        modal.classList.add('hidden');
        // 恢复背景滚动
        document.body.style.overflow = '';
    }
}

// 打开天机阁弹窗
function showTianjiPavilionModal() {
    const modal = document.getElementById('tianji-pavilion-modal');
    if (modal) {
        modal.classList.remove('hidden');
        // 阻止背景滚动
        document.body.style.overflow = 'hidden';
    }
}

// 关闭天机阁弹窗
function closeTianjiPavilionModal() {
    const modal = document.getElementById('tianji-pavilion-modal');
    if (modal) {
        modal.classList.add('hidden');
        // 恢复背景滚动
        document.body.style.overflow = '';
    }
}

// 键盘事件监听
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && secondaryPage && !secondaryPage.classList.contains('hidden')) {
        goBack();
    }
});

// 主页按钮快速调整功能
function initButtonAdjuster() {
    // 创建调整面板
    const adjusterPanel = document.createElement('div');
    adjusterPanel.id = 'button-adjuster';
    adjusterPanel.style.cssText = `
        position: fixed;
        top: 20px;
        left: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 15px;
        border-radius: 8px;
        z-index: 1000;
        font-size: 14px;
        max-height: 80vh;
        overflow-y: auto;
        width: 300px;
        min-width: 250px;
        max-width: 500px;
    `;
    
    // 创建调整手柄
    const resizer = document.createElement('div');
    resizer.style.cssText = `
        position: absolute;
        top: 0;
        right: 0;
        width: 5px;
        height: 100%;
        cursor: e-resize;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 0 8px 8px 0;
    `;
    adjusterPanel.appendChild(resizer);
    
    // 添加调整大小的功能
    let isResizing = false;
    
    resizer.addEventListener('mousedown', function(e) {
        isResizing = true;
        document.body.style.userSelect = 'none';
    });
    
    document.addEventListener('mousemove', function(e) {
        if (!isResizing) return;
        
        const panelRect = adjusterPanel.getBoundingClientRect();
        let newWidth = e.clientX - panelRect.left;
        
        // 限制最小和最大宽度
        newWidth = Math.max(250, Math.min(500, newWidth));
        
        adjusterPanel.style.width = `${newWidth}px`;
    });
    
    document.addEventListener('mouseup', function() {
        isResizing = false;
        document.body.style.userSelect = '';
    });
    
    // 创建标题
    const title = document.createElement('h3');
    title.textContent = '主页按钮调整器';
    title.style.marginTop = '0';
    title.style.marginBottom = '15px';
    title.style.textAlign = 'center';
    adjusterPanel.appendChild(title);
    
    // 创建按钮选择器
    const buttonSelector = document.createElement('div');
    buttonSelector.innerHTML = '<label for="button-select">选择按钮：</label><select id="button-select"></select><br><br>';
    adjusterPanel.appendChild(buttonSelector);
    
    // 创建属性调整输入框
    const propertiesDiv = document.createElement('div');
    propertiesDiv.innerHTML = `
        <label for="top-value">Top (%)：</label><input type="number" id="top-value" min="0" max="100" step="1"><br><br>
        <label for="position-type">定位方式：</label><select id="position-type">
            <option value="left">左侧定位 (Left)</option>
            <option value="right">右侧定位 (Right)</option>
        </select><br><br>
        <label for="position-value">定位值 (%)：</label><input type="number" id="position-value" min="0" max="100" step="1"><br><br>
        <label for="width-value">宽度 (px)：</label><input type="number" id="width-value" min="50" max="500" step="10"><br><br>
    `;
    adjusterPanel.appendChild(propertiesDiv);
    
    // 创建调整按钮
    const adjustButton = document.createElement('button');
    adjustButton.textContent = '应用调整';
    adjustButton.style.cssText = `
        width: 100%;
        padding: 8px;
        background: #4CAF50;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        margin-bottom: 10px;
    `;
    adjusterPanel.appendChild(adjustButton);
    
    // 创建导出调整结果按钮
    const exportButton = document.createElement('button');
    exportButton.textContent = '导出调整结果';
    exportButton.style.cssText = `
        width: 100%;
        padding: 8px;
        background: #2196F3;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        margin-bottom: 10px;
    `;
    adjusterPanel.appendChild(exportButton);
    
    // 创建重置按钮
    const resetButton = document.createElement('button');
    resetButton.textContent = '重置选中按钮';
    resetButton.style.cssText = `
        width: 100%;
        padding: 8px;
        background: #f44336;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
    `;
    adjusterPanel.appendChild(resetButton);
    
    // 创建代码显示区域
    const codeDisplayDiv = document.createElement('div');
    codeDisplayDiv.innerHTML = '<h4 style="margin-top: 15px; margin-bottom: 10px; text-align: center;">调整后的HTML代码</h4>';
    
    const codeTextArea = document.createElement('textarea');
    codeTextArea.id = 'adjusted-code';
    codeTextArea.style.cssText = `
        width: 100%;
        height: 150px;
        padding: 8px;
        font-family: monospace;
        font-size: 12px;
        border: 1px solid #ddd;
        border-radius: 4px;
        resize: vertical;
        background: rgba(255, 255, 255, 0.1);
        color: #fff;
    `;
    codeDisplayDiv.appendChild(codeTextArea);
    
    // 创建复制按钮
    const copyButton = document.createElement('button');
    copyButton.textContent = '复制代码';
    copyButton.style.cssText = `
        width: 100%;
        padding: 6px;
        background: #FF9800;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        margin-top: 5px;
        font-size: 12px;
    `;
    codeDisplayDiv.appendChild(copyButton);
    
    adjusterPanel.appendChild(codeDisplayDiv);
    
    // 添加调整面板到页面
    document.body.appendChild(adjusterPanel);
    
    // 获取按钮元素和输入框
    const buttonSelect = document.getElementById('button-select');
    const topInput = document.getElementById('top-value');
    const positionTypeSelect = document.getElementById('position-type');
    const positionValueInput = document.getElementById('position-value');
    const widthInput = document.getElementById('width-value');
    const resizableButtons = document.querySelectorAll('.resizable-button');
    
    // 存储按钮的原始样式，用于重置
    const originalStyles = {};
    
    // 填充按钮选择器
    resizableButtons.forEach(button => {
        const area = button.getAttribute('data-area');
        if (area) {
            const option = document.createElement('option');
            option.value = area;
            option.textContent = area;
            buttonSelect.appendChild(option);
            
            // 保存原始样式
            const style = button.style;
            originalStyles[area] = {
                top: style.top,
                left: style.left,
                right: style.right,
                width: style.width
            };
        }
    });
    
    // 选择按钮时更新输入框
    buttonSelect.addEventListener('change', function() {
        const selectedArea = this.value;
        const selectedButton = Array.from(resizableButtons).find(btn => btn.getAttribute('data-area') === selectedArea);
        
        if (selectedButton) {
            const style = selectedButton.style;
            
            // 更新top值
            const topMatch = style.top.match(/(\d+(?:\.\d+)?)%/);
            if (topMatch) {
                topInput.value = parseFloat(topMatch[1]);
            }
            
            // 更新定位方式和值
            if (style.right && style.right !== 'auto') {
                positionTypeSelect.value = 'right';
                const rightMatch = style.right.match(/(\d+(?:\.\d+)?)%/);
                if (rightMatch) {
                    positionValueInput.value = parseFloat(rightMatch[1]);
                }
            } else if (style.left && style.left !== 'auto') {
                positionTypeSelect.value = 'left';
                const leftMatch = style.left.match(/(\d+(?:\.\d+)?)%/);
                if (leftMatch) {
                    positionValueInput.value = parseFloat(leftMatch[1]);
                }
            }
            
            // 更新宽度值
            const widthMatch = style.width.match(/(\d+(?:\.\d+)?)px/);
            if (widthMatch) {
                widthInput.value = parseInt(widthMatch[1]);
            }
        }
    });
    
    // 应用调整按钮点击事件
            adjustButton.addEventListener('click', function() {
                applyButtonChanges();
            });
            
            // 添加实时更新功能
            topInput.addEventListener('input', function() {
                applyButtonChanges();
            });
            
            positionTypeSelect.addEventListener('change', function() {
                applyButtonChanges();
            });
            
            positionValueInput.addEventListener('input', function() {
                applyButtonChanges();
            });
            
            widthInput.addEventListener('input', function() {
                applyButtonChanges();
            });
            
            // 统一的应用更改函数
    function applyButtonChanges() {
        const selectedArea = buttonSelect.value;
        const selectedButton = Array.from(resizableButtons).find(btn => btn.getAttribute('data-area') === selectedArea);
        
        if (selectedButton && topInput.value && positionValueInput.value && widthInput.value) {
            const topValue = parseFloat(topInput.value);
            const positionValue = parseFloat(positionValueInput.value);
            const widthValue = parseInt(widthInput.value);
            const positionType = positionTypeSelect.value;
            
            // 更新按钮样式
            selectedButton.style.top = `${topValue}%`;
            selectedButton.style[positionType] = `${positionValue}%`;
            
            // 清除另一侧的定位
            if (positionType === 'left') {
                selectedButton.style.right = 'auto';
            } else {
                selectedButton.style.left = 'auto';
            }
            
            selectedButton.style.width = `${widthValue}px`;
            

        }
        
        // 自动更新代码显示区域
        updateCodeDisplay();
            }
    
    // 导出调整结果按钮点击事件
    exportButton.addEventListener('click', function() {
        exportButtonPositions();
    });
    
    // 复制按钮点击事件
    copyButton.addEventListener('click', function() {
        copyCodeToClipboard();
    });
    
    // 复制代码到剪贴板
    function copyCodeToClipboard() {
        try {
            const codeTextArea = document.getElementById('adjusted-code');
            codeTextArea.select();
            codeTextArea.setSelectionRange(0, 99999); // 移动设备兼容
            
            // 优先使用现代API
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(codeTextArea.value)
                    .then(() => {
                        alert('代码已复制到剪贴板！');
                    })
                    .catch(err => {
                        console.error('剪贴板API失败:', err);
                        // 降级方案
                        fallbackCopy(codeTextArea);
                    });
            } else {
                // 降级方案
                fallbackCopy(codeTextArea);
            }
        } catch (err) {
            console.error('复制失败:', err);
            alert('复制失败，请手动选择并复制代码');
        }
    }
    
    // 复制代码的降级方案
    function fallbackCopy(textArea) {
        try {
            document.execCommand('copy');
            alert('代码已复制到剪贴板！');
        } catch (err) {
            console.error('降级复制方案也失败:', err);
            alert('复制失败，请手动选择并复制代码');
        }
    }
    
    // 导出按钮位置配置
    function exportButtonPositions() {
        try {
            updateCodeDisplay();
            
            // 除了更新代码显示，还可以添加额外的导出格式选项
            const codeTextArea = document.getElementById('adjusted-code');
            const codeOutput = codeTextArea.value;
            
            // 为高级用户提供JSON格式的导出
            const jsonData = exportAsJSON();
            
            // 显示导出成功的提示
            alert('代码已生成，请复制下方的HTML代码并替换到index.html文件中！\n\n提示：也可以在控制台查看JSON格式的配置数据。');
            
            // 仅在开发模式下输出JSON数据
            // console.log('按钮位置JSON配置:', jsonData);
        } catch (err) {
            console.error('导出失败:', err);
            alert('导出失败，请稍后重试');
        }
    }
    
    // 导出为JSON格式的数据
    function exportAsJSON() {
        const buttonData = [];
        
        resizableButtons.forEach(button => {
            const area = button.getAttribute('data-area');
            const style = window.getComputedStyle(button);
            
            if (area) {
                buttonData.push({
                    area: area,
                    top: style.top,
                    left: style.left,
                    right: style.right,
                    width: style.width,
                    image: button.querySelector('img')?.getAttribute('src') || ''
                });
            }
        });
        
        return JSON.stringify(buttonData, null, 2);
    }
    
    // 更新代码显示区域的函数
    function updateCodeDisplay() {
        const codeTextArea = document.getElementById('adjusted-code');
        let codeOutput = '';
        
        resizableButtons.forEach(button => {
            const area = button.getAttribute('data-area');
            const style = button.style;
            
            if (area) {
                const top = style.top;
                const left = style.left !== 'auto' ? style.left : '';
                const right = style.right !== 'auto' ? style.right : '';
                const width = style.width;
                
                // 获取按钮内的图片路径
                const img = button.querySelector('img');
                const imgSrc = img ? img.getAttribute('src') : '';
                
                // 生成HTML代码
                let positionAttr = '';
                if (left) {
                    positionAttr = `left: ${left}`;
                } else if (right) {
                    positionAttr = `right: ${right}`;
                }
                
                codeOutput += `<div class="resizable-button" data-area="${area}" style="position: absolute; top: ${top}; ${positionAttr}; width: ${width};">
`;
                codeOutput += `    <img src="${imgSrc}" alt="${area}" class="resizable-button-image">
`;
                codeOutput += `</div>

`;
            }
        });
        
        codeTextArea.value = codeOutput;
    }
    
    // 重置按钮点击事件
    resetButton.addEventListener('click', function() {
        const selectedArea = buttonSelect.value;
        const selectedButton = Array.from(resizableButtons).find(btn => btn.getAttribute('data-area') === selectedArea);
        
        if (selectedButton && originalStyles[selectedArea]) {
            const original = originalStyles[selectedArea];
            
            selectedButton.style.top = original.top;
            selectedButton.style.left = original.left;
            selectedButton.style.right = original.right;
            selectedButton.style.width = original.width;
            
            // 更新输入框
            const topMatch = original.top.match(/(\d+(?:\.\d+)?)%/);
            if (topMatch) {
                topInput.value = parseFloat(topMatch[1]);
            }
            
            if (original.right && original.right !== 'auto') {
                positionTypeSelect.value = 'right';
                const rightMatch = original.right.match(/(\d+(?:\.\d+)?)%/);
                if (rightMatch) {
                    positionValueInput.value = parseFloat(rightMatch[1]);
                }
            } else if (original.left && original.left !== 'auto') {
                positionTypeSelect.value = 'left';
                const leftMatch = original.left.match(/(\d+(?:\.\d+)?)%/);
                if (leftMatch) {
                    positionValueInput.value = parseFloat(leftMatch[1]);
                }
            }
            
            const widthMatch = original.width.match(/(\d+(?:\.\d+)?)px/);
            if (widthMatch) {
                widthInput.value = parseInt(widthMatch[1]);
            }
            
           
        }
    });
    
    // 初始化选择第一个按钮
    if (buttonSelect.options.length > 0) {
        buttonSelect.selectedIndex = 0;
        // 手动触发change事件以更新输入框
        const event = new Event('change');
        buttonSelect.dispatchEvent(event);
    }
    
    // 添加控制面板的显示/隐藏切换功能
    const toggleButton = document.createElement('button');
    toggleButton.id = 'toggle-adjuster';
    toggleButton.textContent = '调整按钮';
    toggleButton.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 8px 12px;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        z-index: 1001;
        font-size: 12px;
    `;
    document.body.appendChild(toggleButton);
    
    toggleButton.addEventListener('click', function() {
        if (adjusterPanel.style.display === 'none') {
            adjusterPanel.style.display = 'block';
            toggleButton.textContent = '隐藏调整器';
        } else {
            adjusterPanel.style.display = 'none';
            toggleButton.textContent = '调整按钮';
        }
    });
    

}

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function() {
    try {
        // 直接显示主内容
        const mainContent = document.getElementById('mainContent');
        if (mainContent) {
            mainContent.style.opacity = '1';
            mainContent.style.filter = 'none';
        }
        
        // 获取DOM元素
        secondaryPage = document.getElementById('secondary-page');
        pageTitleImage = document.getElementById('page-title-image');
        pageDescription = document.getElementById('page-description');
        contentImage = document.querySelector('.content-image');
        
        // 检查热区管理器是否已初始化
        if (typeof window.hotspotManager !== 'undefined' && window.hotspotManager) {

            
            // 为热区管理器提供showSecondaryPage函数的引用
            if (typeof window.hotspotManager.setShowSecondaryPageCallback === 'function') {
                window.hotspotManager.setShowSecondaryPageCallback(showSecondaryPage);
            }
        } else {
            // 降级方案：如果热区管理器未加载，则使用原始方式处理热区

            
            // 获取热区
            hotspots = document.querySelectorAll('.hotspot');
            
            // 为热区添加点击和触摸事件
            if (hotspots && hotspots.length > 0) {
                // 使用事件委托提高性能
                const hotspotsContainer = hotspots[0].parentElement;
                if (hotspotsContainer) {
                    // 点击事件委托
                    hotspotsContainer.addEventListener('click', function(e) {
                        const hotspot = e.target.closest('.hotspot');
                        if (hotspot) {
                            handleHotspotClick.call(hotspot, e);
                        }
                    });
                    
                    // 触摸事件委托
                    hotspotsContainer.addEventListener('touchstart', function(e) {
                        const hotspot = e.target.closest('.hotspot');
                        if (hotspot) {
                            e.preventDefault();
                            hotspot.style.transform = 'scale(0.95)';
                        }
                    });
                    
                    hotspotsContainer.addEventListener('touchend', function(e) {
                        const hotspot = e.target.closest('.hotspot');
                        if (hotspot) {
                            e.preventDefault();
                            hotspot.style.transform = 'scale(1)';
                            // 模拟点击事件
                            const clickEvent = new MouseEvent('click', {
                                bubbles: true,
                                cancelable: true,
                                view: window
                            });
                            hotspot.dispatchEvent(clickEvent);
                        }
                    });
                    
                    hotspotsContainer.addEventListener('touchmove', function(e) {
                        if (e.target.closest('.hotspot')) {
                            e.preventDefault();
                        }
                    });
                }
            }
            
            // 热区点击处理函数
            function handleHotspotClick() {
                // 检查热区是否有禁止弹窗的标记
                const hasNoPopupAttr = this.getAttribute('data-no-popup') === 'true';
                if (hasNoPopupAttr) {
                    
                    return; // 不显示弹窗，直接返回
                }
                
                const area = this.getAttribute('data-area');
                if (area) {
                    showSecondaryPage(area);
                }
            }
        }
        
        // 为可调整大小按钮添加点击和触摸事件
        const resizableButtons = document.querySelectorAll('.resizable-button');
        if (resizableButtons && resizableButtons.length > 0) {
            // 使用事件委托提高性能
            const buttonsContainer = document.querySelector('.resizable-button-container');
            if (buttonsContainer) {
                // 点击事件委托
                buttonsContainer.addEventListener('click', function(e) {
                    const button = e.target.closest('.resizable-button');
                    if (button) {
                        handleButtonClick.call(button, e);
                    }
                });
                
                // 触摸事件委托
                buttonsContainer.addEventListener('touchstart', function(e) {
                    const button = e.target.closest('.resizable-button');
                    if (button) {
                        e.preventDefault();
                        button.style.transform = 'scale(0.95)';
                    }
                });
                
                buttonsContainer.addEventListener('touchend', function(e) {
                    const button = e.target.closest('.resizable-button');
                    if (button) {
                        e.preventDefault();
                        button.style.transform = 'scale(1)';
                        // 模拟点击事件
                        const clickEvent = new MouseEvent('click', {
                            bubbles: true,
                            cancelable: true,
                            view: window
                        });
                        button.dispatchEvent(clickEvent);
                    }
                });
                
                buttonsContainer.addEventListener('touchmove', function(e) {
                    if (e.target.closest('.resizable-button')) {
                        e.preventDefault();
                    }
                });
            }
        }
        
        // 按钮点击处理函数
        function handleButtonClick() {
            const area = this.getAttribute('data-area');
            if (area) {
                // 特殊处理内院和天机阁按钮
                if (area === '内院') {
                    showInnerCourtModal();
                } else if (area === '天机阁') {
                    showTianjiPavilionModal();
                } else {
                    showSecondaryPage(area);
                }
            }
        }
        

    } catch (error) {

    }
});