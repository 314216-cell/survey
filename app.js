document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app');
    let currentIndex = -1; // -1 表示歡迎畫面，questions.length 表示結果畫面
    let answers = {};

    function renderWelcome() {
        app.innerHTML = `
            <div class="glass-card fade-in">
                <h1 class="title">${surveyConfig.title}</h1>
                <p class="description">${surveyConfig.description}</p>
                <button id="start-btn" class="btn">開始填寫</button>
            </div>
        `;
        document.getElementById('start-btn').addEventListener('click', () => {
            currentIndex = 0;
            renderQuestion();
        });
    }

    function renderQuestion() {
        if (currentIndex >= surveyConfig.questions.length) {
            renderResult();
            return;
        }

        const q = surveyConfig.questions[currentIndex];
        const progress = (currentIndex / surveyConfig.questions.length) * 100;

        let inputHtml = '';

        if (q.type === 'radio') {
            inputHtml = `<div class="options-list">
                ${q.options.map((opt, i) => `
                    <label class="option-label ${answers[q.id] === opt ? 'selected' : ''}">
                        <input type="radio" class="option-input" name="${q.id}" value="${opt}" ${answers[q.id] === opt ? 'checked' : ''}>
                        ${opt}
                    </label>
                `).join('')}
            </div>`;
        } else if (q.type === 'checkbox') {
            const currentAnswers = answers[q.id] || [];
            inputHtml = `<div class="options-list">
                ${q.options.map((opt, i) => `
                    <label class="option-label ${currentAnswers.includes(opt) ? 'selected' : ''}">
                        <input type="checkbox" class="option-input" name="${q.id}" value="${opt}" ${currentAnswers.includes(opt) ? 'checked' : ''}>
                        ${opt}
                    </label>
                `).join('')}
            </div>`;
        } else if (q.type === 'matching') {
            const currentAnswers = answers[q.id] || {};
            inputHtml = `<div class="matching-list">
                ${q.items.map((item, i) => `
                    <div class="matching-item">
                        <span class="matching-label">${item}</span>
                        <select class="matching-select" name="${q.id}_${i}" data-item="${item}">
                            <option value="">請選擇對應選項...</option>
                            ${q.options.map(opt => `<option value="${opt}" ${currentAnswers[item] === opt ? 'selected' : ''}>${opt}</option>`).join('')}
                        </select>
                    </div>
                `).join('')}
            </div>`;
        } else if (q.type === 'ordering') {
            const currentAnswers = answers[q.id] || {};
            inputHtml = `<div class="ordering-list">
                ${q.items.map((item, i) => `
                    <div class="ordering-item">
                        <select class="ordering-select" name="${q.id}_${i}" data-item="${item}">
                            <option value="">選擇順序</option>
                            ${q.items.map((_, idx) => `<option value="${idx + 1}" ${currentAnswers[item] == (idx + 1) ? 'selected' : ''}>第 ${idx + 1} 步</option>`).join('')}
                        </select>
                        <span class="ordering-label">${item}</span>
                    </div>
                `).join('')}
            </div>`;
        } else if (q.type === 'text') {
            inputHtml = `
                <textarea class="text-input" name="${q.id}" placeholder="請輸入您的回答...">${answers[q.id] || ''}</textarea>
            `;
        }

        app.innerHTML = `
            <div class="glass-card fade-in">
                <div class="progress-container">
                    <div class="progress-bar" style="width: ${progress}%"></div>
                </div>
                <h2 class="question-title">${q.title} ${q.required ? '<span style="color:#ef4444">*</span>' : ''}</h2>
                ${inputHtml}
                <div id="error-msg" class="error-msg">此題為必填，請提供回答。</div>
                <div class="navigation">
                    ${currentIndex > 0 ? `<button id="prev-btn" class="btn btn-secondary">上一題</button>` : '<div></div>'}
                    <button id="next-btn" class="btn">${currentIndex === surveyConfig.questions.length - 1 ? '送出' : '下一題'}</button>
                </div>
            </div>
        `;

        // 綁定選項點擊事件來更新 UI 及資料
        if (q.type === 'radio' || q.type === 'checkbox') {
            const inputs = document.querySelectorAll('.option-input');
            inputs.forEach(input => {
                input.addEventListener('change', (e) => {
                    document.getElementById('error-msg').style.display = 'none'; // 隱藏錯誤訊息
                    if (q.type === 'radio') {
                        document.querySelectorAll('.option-label').forEach(l => l.classList.remove('selected'));
                        e.target.closest('.option-label').classList.add('selected');
                        answers[q.id] = e.target.value;
                    } else if (q.type === 'checkbox') {
                        e.target.closest('.option-label').classList.toggle('selected', e.target.checked);
                        if (!answers[q.id]) answers[q.id] = [];
                        if (e.target.checked) {
                            answers[q.id].push(e.target.value);
                        } else {
                            answers[q.id] = answers[q.id].filter(v => v !== e.target.value);
                        }
                    }
                });
            });
        }
        
        if (q.type === 'matching' || q.type === 'ordering') {
            const selects = document.querySelectorAll(q.type === 'matching' ? '.matching-select' : '.ordering-select');
            selects.forEach(select => {
                select.addEventListener('change', (e) => {
                    document.getElementById('error-msg').style.display = 'none';
                    if (!answers[q.id]) answers[q.id] = {};
                    answers[q.id][e.target.dataset.item] = e.target.value;
                });
            });
        }

        if (q.type === 'text') {
            const textarea = document.querySelector('.text-input');
            textarea.addEventListener('input', (e) => {
                document.getElementById('error-msg').style.display = 'none'; // 隱藏錯誤訊息
                answers[q.id] = e.target.value;
            });
        }

        if (currentIndex > 0) {
            document.getElementById('prev-btn').addEventListener('click', () => {
                currentIndex--;
                renderQuestion();
            });
        }

        document.getElementById('next-btn').addEventListener('click', () => {
            // 驗證必填
            if (q.required) {
                let isValid = false;
                let customErrorMsg = "此題為必填，請提供回答。";
                
                if (q.type === 'radio' && answers[q.id]) isValid = true;
                if (q.type === 'checkbox' && answers[q.id] && answers[q.id].length > 0) isValid = true;
                if (q.type === 'text' && answers[q.id] && answers[q.id].trim() !== '') isValid = true;
                if (q.type === 'matching') {
                    if (answers[q.id] && Object.keys(answers[q.id]).length === q.items.length && Object.values(answers[q.id]).every(v => v !== '')) isValid = true;
                }
                if (q.type === 'ordering') {
                    if (answers[q.id] && Object.keys(answers[q.id]).length === q.items.length && Object.values(answers[q.id]).every(v => v !== '')) {
                        const vals = Object.values(answers[q.id]);
                        const uniqueVals = new Set(vals);
                        if (uniqueVals.size === q.items.length) {
                            isValid = true;
                        } else {
                            customErrorMsg = "順序不得重複，請確認！";
                        }
                    }
                }

                if (!isValid) {
                    const errorMsgEl = document.getElementById('error-msg');
                    errorMsgEl.innerText = customErrorMsg;
                    errorMsgEl.style.display = 'block';
                    return;
                }
            }

            currentIndex++;
            renderQuestion();
        });
    }

    async function renderResult() {
        console.log("Survey completed with answers:", answers);

        // TODO: 請將這裡替換成你的 Google Apps Script 網頁應用程式部屬網址
        const scriptUrl = "https://script.google.com/macros/s/AKfycbyJqkax8vKLKeOyIcmMb-P9SS8MxC1bpX6hcSU8ivMcdW23A4qSz0XkkryDIRQYbMXeEQ/exec"; 

        app.innerHTML = `
            <div class="glass-card fade-in" style="text-align: center;">
                <div class="progress-container">
                    <div class="progress-bar" style="width: 100%"></div>
                </div>
                <h1 class="title">資料傳送中...</h1>
                <p class="description">請稍候，正在將您的問卷資料儲存至 Google 試算表。</p>
            </div>
        `;

        try {
            if (scriptUrl !== "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL") {
                const formBody = new URLSearchParams();
                formBody.append("data", JSON.stringify(answers));

                await fetch(scriptUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded'
                    },
                    body: formBody.toString()
                });
            } else {
                console.warn("未設定 Google Apps Script Web App URL，僅在本地顯示結果。");
            }
            showSuccessMessage();
        } catch (error) {
            console.error("Error submitting survey:", error);
            showSuccessMessage(true);
        }
    }

    function showSuccessMessage(hasError = false) {
        app.innerHTML = `
            <div class="glass-card fade-in" style="text-align: center;">
                <div class="progress-container">
                    <div class="progress-bar" style="width: 100%"></div>
                </div>
                <h1 class="title">${hasError ? '傳送發生錯誤' : surveyConfig.successMessage}</h1>
                <p class="description">
                    ${hasError ? '無法連線至 Google 表單，請檢查開發者工具(Console)。<br>' : ''}
                    感謝您的填寫！您的回饋已記錄下來。<br>
                    <small style="opacity: 0.6; display: block; margin-top: 10px;">(開發人員可於瀏覽器 Console 查看記錄的資料)</small>
                </p>
                <button id="restart-btn" class="btn btn-secondary" style="width: auto; padding: 10px 24px; display: inline-block;">再填寫一次</button>
            </div>
        `;

        document.getElementById('restart-btn').addEventListener('click', () => {
            currentIndex = -1;
            answers = {};
            renderWelcome();
        });
    }

    renderWelcome();
});
