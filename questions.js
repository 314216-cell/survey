// 藍染（客家傳統技藝）問卷題目設計
const surveyConfig = {
    title: "藍染（客家傳統技藝）問卷調查",
    description: "這是一份關於客家藍染傳統技藝的問卷調查，感謝您的熱心參與。",
    successMessage: "感謝您的填寫！您的寶貴意見我們已經收到。",
    questions: [
        {
            id: "q_identity",
            type: "radio",
            title: "您的身分是？",
            options: ["國中生", "高中職學生", "大學生", "社會人士"],
            required: true
        },
        {
            id: "q_hakka",
            type: "radio",
            title: "您是否為客家族群？",
            options: ["是", "否"],
            required: true
        },
        {
            id: "q_heard_of",
            type: "radio",
            title: "您是否聽過「客家藍染」這項傳統技藝？",
            options: ["有聽過", "沒聽過"],
            required: true
        },
        {
            id: "q_understanding",
            type: "radio",
            title: "您對客家藍染文化的了解程度？",
            options: ["非常了解", "有一些了解", "聽過但不太了解", "完全不了解"],
            required: true
        },
        {
            id: "q_contact_source",
            type: "checkbox",
            title: "您有在這些地方接觸/聽過藍染文化嗎（可複選）",
            options: ["學校課程", "文化活動 / 展覽", "網路 / 社群媒體", "旅遊景點", "朋友或家人介紹", "沒接觸過"],
            required: true
        },
        {
            id: "q_willing_pay",
            type: "radio",
            title: "您願意支付較高的價格購買天然手工藍染嗎",
            options: ["願意", "不確定", "不願意"],
            required: true
        },
        {
            id: "q_disappear_reason",
            type: "checkbox",
            title: "您認為傳統技藝逐漸消失的原因可能是？（可複選）",
            options: ["年輕人興趣不高", "宣傳不足", "製作過程複雜", "商品價格較高", "其他"],
            required: true
        },
        {
            id: "q_willing_diy",
            type: "radio",
            title: "如果有客家藍染DIY體驗活動，您會想參加嗎？",
            options: ["非常想", "有點想", "普通", "不太想", "完全不想"],
            required: true
        },
        {
            id: "q_diy_attraction",
            type: "checkbox",
            title: "您參加藍染體驗活動最吸引您的原因是？（可複選）",
            options: ["體驗客家文化", "手作活動有趣", "可以自己設計圖案", "可以帶回紀念品", "和朋友一起參加"],
            required: true
        },
        {
            id: "q_willing_buy",
            type: "radio",
            title: "您會願意購買藍染相關商品嗎？",
            options: ["會", "可能會", "不確定", "不會"],
            required: true
        },
        {
            id: "q_product_types",
            type: "checkbox",
            title: "您認為藍染可以做成哪些產品較吸引人？（可複選）",
            options: ["服飾", "包包", "手帕", "文創商品", "家居用品"],
            required: true
        },
        {
            id: "q_match_color",
            type: "matching",
            title: "經過活動後請找出 不同天然染料 分別可以染出甚麼顏色?(連連看)",
            items: ["藍草", "茜草", "薑黃", "薯榔", "五倍子"],
            options: ["藍色系", "紅色系", "黃色系", "茶褐色系", "黑色系"],
            required: true
        },
        {
            id: "q_match_pattern",
            type: "matching",
            title: "經過活動後請幫我找出這些綁法可以染出甚麼圖案(連連看)?",
            items: ["愛心", "圓形", "幾何", "小圓(彈珠)"],
            options: ["圖1", "圖2", "圖3", "圖4"],
            required: true
        },
        {
            id: "q_order_steps",
            type: "ordering",
            title: "經過活動後，請幫我排出這些步驟",
            items: ["調製染劑", "綁布", "泡染料", "鹼劑", "還原劑", "放置氧化"],
            required: true
        }
    ]
};
