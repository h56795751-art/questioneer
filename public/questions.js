const SURVEY_SCHEMA = {
  title: "AI 聊天工具市场调研问卷",
  subtitle: "立命馆大学专用 · 最终正式版",
  platformQuestionId: "q_current_apps",
  platformSections: {
    "LINE": "platform-line",
    "WeChat（微信）": "platform-wechat",
    "Instagram（DM）": "platform-instagram",
    "Snapchat": "platform-snapchat",
    "Discord": "platform-discord",
    "Telegram": "platform-telegram",
    "WhatsApp": "platform-whatsapp",
    "iMessage（苹果短信）": "platform-imessage",
    "X (Twitter)": "platform-x"
  },
  jumpOptions: ["LINE", "WeChat（微信）", "Instagram（DM）"],
  sections: [
    {
      id: "basic",
      title: "一、个人基本信息",
      questions: [
        { id: "q_age", text: "年龄", type: "text", placeholder: "请输入年龄", required: true },
        { id: "q_identity", text: "在校身份", type: "radio", required: true, options: ["学部生", "硕士研究生（大学院修士課程）", "博士研究生（大学院博士後期課程）", "交换留学生", "语言学校 / 别科生", "其他"] },
        { id: "q_undergrad_faculty", text: "【学部生限定】所属学部", type: "radio", required: true, showWhen: { questionId: "q_identity", equals: "学部生" }, options: ["法学部", "政策科学部", "経済学部", "経営学部", "産業社会学部", "国際関係学部", "文学部", "映像学部", "スポーツ健康科学部", "食マネジメント学部", "理工学部", "生命科学部", "情報理工学部", "薬学部", "建築都市デザイン学部", "デザイン学部", "心理学部", "その他"] },
        { id: "q_master_school", text: "【硕士研究生限定】所属研究科", type: "radio", required: true, showWhen: { questionId: "q_identity", equals: "硕士研究生（大学院修士課程）" }, options: ["法学研究科", "経済学研究科", "経営学研究科", "社会学研究科", "国際関係研究科", "文学研究科", "映像メディア研究科", "スポーツ健康科学研究科", "食マネジメント研究科", "理工学研究科", "生命科学研究科", "情報理工学研究科", "薬学研究科", "建築都市デザイン研究科", "デザイン研究科", "心理学研究科", "公共政策研究科", "経営管理研究科", "その他"] },
        { id: "q_doctor_school", text: "【博士研究生限定】所属博士課程", type: "radio", required: true, showWhen: { questionId: "q_identity", equals: "博士研究生（大学院博士後期課程）" }, options: ["法学研究科博士課程", "経済学研究科博士課程", "経営学研究科博士課程", "社会学研究科博士課程", "国際関係研究科博士課程", "文学研究科博士課程", "映像メディア研究科博士課程", "スポーツ健康科学研究科博士課程", "理工学研究科博士課程", "生命科学研究科博士課程", "情報理工学研究科博士課程", "薬学研究科博士課程", "建築都市デザイン研究科博士課程", "デザイン研究科博士課程", "心理学研究科博士課程", "その他"] },
        { id: "q_gender", text: "性别", type: "radio", required: true, options: ["男", "女", "其他"] },
        { id: "q_nationality", text: "国籍", type: "text", placeholder: "请输入国籍", required: true }
      ]
    },
    {
      id: "usage",
      title: "二、即时通讯软件使用情况",
      questions: [
        { id: "q_current_apps", text: "你正在使用的即时通讯社交软件有哪些？", type: "checkbox", required: true, options: ["微信", "Instagram", "Discord", "Snapchat", "LINE", "WhatsApp", "Twitter"] },
        { id: "q_most_frequent", text: "你最频繁使用的软件是？", type: "radio", required: true, options: ["微信", "Instagram", "Discord", "Snapchat", "LINE", "WhatsApp", "Twitter"] },
        { id: "q_app_count", text: "你同时使用几款即时通讯软件？", type: "radio", required: true, options: ["1个", "2个", "3个", "4个以上"] },
        { id: "q_daily_usage", text: "平均每日使用时长", type: "radio", required: true, options: ["1小时以下", "1～3小时", "3～5小时", "5小时以上"] }
      ]
    },
    {
      id: "platform-line",
      title: "三、各平台专属问题：使用【LINE】请回答",
      platform: "LINE",
      questions: [
        { id: "q_line_scenes", text: "你使用LINE的主要场景？", type: "checkbox", required: true, options: ["一对一私聊", "班级/社团/打工群通知", "语音/视频通话", "官方账号看资讯", "贴图/表情包互动", "文件、照片、视频收发", "日程、提醒、待办管理", "支付、生活服务"] },
        { id: "q_line_favorite", text: "你最喜欢LINE的功能？", type: "radio", required: true, options: ["贴图商店", "官方账号通知", "群公告与日程", "语音通话高质量", "多设备同步", { label: "其他", other: true, placeholder: "请输入其他功能" }] },
        { id: "q_line_input_ratio", text: "你在LINE中打字、表情、语音的使用比例？", type: "radio", required: true, options: ["打字最多", "表情/贴图最多", "语音最多", "差不多"] },
        { id: "q_line_typing_burden", text: "在LINE聊天时，你是否觉得打字有负担、想减少输入？", type: "radio", required: true, options: ["非常有负担", "有点负担", "一般", "没负担", "喜欢打字"] },
        { id: "q_line_dislike", text: "你对LINE最不满意的一点是？", type: "radio", required: true, options: ["消息太多", "群聊混乱", "广告多", "功能复杂", "没有不满意"] }
      ]
    },
    {
      id: "platform-wechat",
      title: "三、各平台专属问题：使用【WeChat 微信】请回答",
      platform: "微信",
      questions: [
        { id: "q_wechat_scenes", text: "你使用WeChat的主要场景？", type: "checkbox", required: true, options: ["私聊", "班级/工作群通知", "朋友圈", "支付/生活服务", "文件传输", "翻译", "公众号阅读"] },
        { id: "q_wechat_rely", text: "你最依赖微信的功能？", type: "radio", required: true, options: ["朋友圈", "微信支付", "公众号/小程序", "文件传输助手", "多设备登录"] },
        { id: "q_wechat_input_ratio", text: "你在微信中打字、表情、语音的使用比例？", type: "radio", required: true, options: ["打字最多", "表情最多", "语音最多", "差不多"] },
        { id: "q_wechat_typing_burden", text: "使用微信时，你觉得打字麻烦、影响效率吗？", type: "radio", required: true, options: ["非常麻烦", "有点麻烦", "一般", "不麻烦", "喜欢打字"] },
        { id: "q_wechat_dislike", text: "你对微信最不满意的是？", type: "radio", required: true, options: ["占用空间大", "朋友圈广告多", "文件大小限制", "界面复杂", "无不满"] }
      ]
    },
    {
      id: "platform-instagram",
      title: "三、各平台专属问题：使用【Instagram】请回答",
      platform: "Instagram",
      questions: [
        { id: "q_instagram_purpose", text: "你使用IG的主要目的？", type: "checkbox", required: true, options: ["DM私信聊天", "浏览动态/新闻", "Reels短视频", "关注博主/名人", "分享生活/Stories"] },
        { id: "q_instagram_favorite", text: "你最喜欢IG的独有特色？", type: "radio", required: true, options: ["Stories 24小时限时", "Reels 短视频", "探索页推荐", "滤镜/拍照效果", "社交互动性强"] },
        { id: "q_instagram_chat_or_content", text: "你在IG中聊天多还是刷内容多？", type: "radio", required: true, options: ["聊天为主", "刷内容为主", "各一半"] },
        { id: "q_instagram_typing_burden", text: "在IG私信里，你觉得打字麻烦、影响效率吗？", type: "radio", required: true, options: ["非常麻烦", "有点麻烦", "一般", "不麻烦", "喜欢打字"] },
        { id: "q_instagram_dislike", text: "你对IG最不满意的是？", type: "radio", required: true, options: ["广告太多", "算法推荐乱", "DM功能弱", "容易上瘾", "无不满"] }
      ]
    },
    {
      id: "platform-snapchat",
      title: "三、各平台专属问题：使用【Snapchat】请回答",
      platform: "Snapchat",
      questions: [
        { id: "q_snapchat_purpose", text: "你使用Snapchat的主要目的？", type: "checkbox", required: true, options: ["特效拍照/短视频", "阅后即焚聊天", "快速好友互动", "My AI 助手", "Stories 动态"] },
        { id: "q_snapchat_favorite", text: "你最喜欢Snap的独有功能？", type: "radio", required: true, options: ["镜头特效(Lenses)", "阅后即焚", "Snap Map", "My AI", "短视频便捷"] },
        { id: "q_snapchat_more_used", text: "你在Snap里更常用？", type: "radio", required: true, options: ["拍照/视频", "聊天打字", "表情/贴纸"] },
        { id: "q_snapchat_typing_burden", text: "在Snap中，你觉得打字麻烦、影响效率吗？", type: "radio", required: true, options: ["非常麻烦", "有点麻烦", "一般", "不麻烦", "喜欢打字"] },
        { id: "q_snapchat_dislike", text: "你对Snap最不满意的是？", type: "radio", required: true, options: ["界面复杂", "占用内存", "功能太多", "无不满"] }
      ]
    },
    {
      id: "platform-discord",
      title: "三、各平台专属问题：使用【Discord】请回答",
      platform: "Discord",
      questions: [
        { id: "q_discord_scenes", text: "你使用Discord的主要场景？", type: "checkbox", required: true, options: ["游戏社群聊天", "语音频道", "学习/兴趣社区", "文件共享", "大型群管理"] },
        { id: "q_discord_advantage", text: "你最看重Discord的独有优势？", type: "radio", required: true, options: ["低延迟语音", "频道分类清晰", "机器人功能丰富", "支持超大群组", "社区自由度高"] },
        { id: "q_discord_more_used", text: "你在Discord更常用？", type: "radio", required: true, options: ["语音", "文字", "各半"] },
        { id: "q_discord_typing_burden", text: "在Discord聊天时，你觉得打字麻烦、影响效率吗？", type: "radio", required: true, options: ["非常麻烦", "有点麻烦", "一般", "不麻烦", "喜欢打字"] },
        { id: "q_discord_dislike", text: "你对Discord最不满意的是？", type: "radio", required: true, options: ["界面复杂", "手机端难用", "通知杂乱", "无不满"] }
      ]
    },
    {
      id: "platform-telegram",
      title: "三、各平台专属问题：使用【Telegram】请回答",
      platform: "Telegram",
      questions: [
        { id: "q_telegram_purpose", text: "你使用Telegram的主要目的？", type: "checkbox", required: true, options: ["隐私加密聊天", "超大文件传输", "频道订阅资讯", "群组管理", "机器人功能"] },
        { id: "q_telegram_advantage", text: "你最看重Telegram的独有优势？", type: "radio", required: true, options: ["隐私/加密", "文件无限制", "频道资讯强", "速度快", "机器人生态"] },
        { id: "q_telegram_input_ratio", text: "你在Telegram里打字、表情、语音的比例？", type: "radio", required: true, options: ["打字最多", "表情最多", "语音最多", "差不多"] },
        { id: "q_telegram_smart_chat", text: "使用Telegram时，你希望聊天更智能、更少打字吗？", type: "radio", required: true, options: ["非常希望", "希望", "无所谓", "不太希望", "完全不希望"] },
        { id: "q_telegram_dislike", text: "你对Telegram最不满意的是？", type: "radio", required: true, options: ["界面普通", "社交弱", "身边人用得少", "无不满"] }
      ]
    },
    {
      id: "platform-whatsapp",
      title: "三、各平台专属问题：使用【WhatsApp】请回答",
      platform: "WhatsApp",
      questions: [
        { id: "q_whatsapp_scenes", text: "你使用WhatsApp的主要场景？", type: "checkbox", required: true, options: ["国际聊天", "家人/朋友联系", "群通知", "语音/视频通话"] },
        { id: "q_whatsapp_favorite", text: "你最喜欢WhatsApp的独有特点？", type: "radio", required: true, options: ["简洁稳定", "通话清晰", "隐私保护好", "无广告", "多设备同步"] },
        { id: "q_whatsapp_quick_reply", text: "在WhatsApp聊天中，你希望减少打字、多用快捷回复吗？", type: "radio", required: true, options: ["非常希望", "希望", "一般", "不太希望", "完全不希望"] },
        { id: "q_whatsapp_dislike", text: "你对WhatsApp最不满意的是？", type: "radio", required: true, options: ["功能较少", "云存储有限", "身边用户少", "无不满"] }
      ]
    },
    {
      id: "platform-imessage",
      title: "三、各平台专属问题：使用【iMessage】请回答",
      platform: "iMessage（苹果短信）",
      questions: [
        { id: "q_imessage_scenes", text: "你使用iMessage的主要场景？", type: "checkbox", required: true, options: ["苹果用户之间免费高速聊天", "短信互通兼容", "FaceTime 语音/视频联动", "Tapback、特效消息互动", "高清图片/文件传输", "端到端加密隐私聊天", "iPhone/Mac/iPad 多设备同步"] },
        { id: "q_imessage_favorite", text: "你最喜欢iMessage的独有功能？", type: "radio", required: true, options: ["苹果生态全设备同步", "简洁无广告", "加密隐私安全", "FaceTime 无缝联动", "Tapback 快捷回复", "传输速度快"] },
        { id: "q_imessage_input_ratio", text: "你在iMessage中打字、表情、语音的使用比例？", type: "radio", required: true, options: ["打字最多", "表情/Tapback最多", "语音最多", "差不多"] },
        { id: "q_imessage_less_typing", text: "在iMessage聊天时，你希望更省心、尽量少打字吗？", type: "radio", required: true, options: ["非常希望", "希望", "一般", "不太希望", "完全不希望"] },
        { id: "q_imessage_dislike", text: "你对iMessage最不满意的是？", type: "radio", required: true, options: ["仅苹果设备可用", "功能较少", "无群管理工具", "无不满"] }
      ]
    },
    {
      id: "platform-x",
      title: "三、各平台专属问题：使用【X (Twitter)】请回答",
      platform: "Twitter",
      questions: [
        { id: "q_x_purpose", text: "你使用X的主要目的？", type: "checkbox", required: true, options: ["看新闻/资讯/趋势", "公开发文/互动", "私信聊天", "关注博主与话题"] },
        { id: "q_x_favorite", text: "你最喜欢X的独有特色？", type: "radio", required: true, options: ["信息传播快", "话题与趋势实时", "公开社交属性强", "私信简洁"] },
        { id: "q_x_less_typing", text: "在X的私信里，你希望打字越少越好吗？", type: "radio", required: true, options: ["非常希望", "希望", "一般", "不太希望", "完全不希望"] },
        { id: "q_x_dislike", text: "你对X最不满意的是？", type: "radio", required: true, options: ["界面混乱", "广告多", "算法推荐差", "无不满"] }
      ]
    },
    {
      id: "pain-needs",
      title: "四、使用困扰与需求",
      questions: [
        { id: "q_chat_pain", text: "你在聊天中最烦恼的是？", type: "checkbox", required: true, options: ["打字太麻烦、太慢", "外语看不懂、要翻译", "群消息太长、没时间看完", "消息太多、找不到重要内容", "回复消息不知如何措辞", "忘记约定、时间、地点", "手动查地图、地铁、交通", "手动设置闹钟、日程、待办", "多个APP来回切换", "通知杂乱"] },
        { id: "q_priority_problem", text: "你最想优先解决哪一个？", type: "radio", required: true, options: ["减少打字，快速回复", "自动翻译", "自动总结消息", "自动提醒时间地点", "自动查地图/交通", "自动设置日程闹钟", "消息整合，不切换APP"] }
      ]
    },
    {
      id: "ai-schedule",
      title: "五、AI 功能与日程习惯",
      questions: [
        { id: "q_schedule_management", text: "你目前如何管理日程与待办事项？", type: "checkbox", required: true, options: ["手机自带日历/提醒事项", "纸质手账/便签", "Notion/备忘录/滴答清单等工具", "用聊天软件给自己发消息", "主要靠记忆", { label: "其他", other: true, placeholder: "请输入其他方式" }] },
        { id: "q_ai_reply_suggestion", text: "你希望AI根据上下文自动推荐回复，点一下就发送吗？", type: "radio", required: true, options: ["非常希望", "希望", "一般", "不希望", "完全不希望"] },
        { id: "q_ai_sentence_complete", text: "你希望打几个字AI就自动补全完整句子吗？", type: "radio", required: true, options: ["非常希望", "希望", "一般", "不希望", "完全不希望"] },
        { id: "q_ai_meme", text: "你希望AI根据聊天内容实时生成表情包吗？", type: "radio", required: true, options: ["非常希望", "希望", "一般", "不希望", "完全不希望"] },
        { id: "q_ai_background", text: "你希望聊天背景随上下文自动切换，增加趣味性吗？", type: "radio", required: true, options: ["非常希望", "希望", "一般", "不希望", "完全不希望"] }
      ]
    },
    {
      id: "ai-automation",
      title: "六、AI 助手与自动化",
      questions: [
        { id: "q_ai_assistant_window", text: "你希望有独立AI助手窗口，帮你处理信息、辅助聊天吗？", type: "radio", required: true, options: ["非常希望", "希望", "一般", "不希望", "完全不希望"] },
        { id: "q_ai_memory", text: "你希望AI记住你的习惯、任务、偏好，像个人助理吗？", type: "radio", required: true, options: ["非常希望", "希望", "一般", "不希望", "完全不希望"] },
        { id: "q_ai_context_popup", text: "当聊天提到时间/地点/计划时，AI自动弹出：设置提醒？查地铁？建议起床/出门时间？你希望吗？", type: "radio", required: true, options: ["非常希望", "希望", "一般", "不希望", "完全不希望"] },
        { id: "q_ai_auto_actions", text: "你希望AI自动帮你做什么？", type: "checkbox", required: true, options: ["查地图、路线、地铁", "计算出行时间", "设置闹钟、提醒、日程", "保存约定、任务", "翻译对话", "总结聊天重点", "提取关键信息（时间/地点/人物）"] }
      ]
    },
    {
      id: "privacy-tech",
      title: "七、隐私与技术模式",
      questions: [
        { id: "q_privacy_care", text: "你在意聊天隐私吗？", type: "radio", required: true, options: ["非常在意", "在意", "一般", "不在意"] },
        { id: "q_allow_context", text: "为了AI智能服务，你允许读取聊天上下文吗？", type: "radio", required: true, options: ["完全接受", "可以接受", "有点担心", "不接受"] },
        { id: "q_bad_network", text: "你是否经常遇到网络差、消息发不出去的情况？（如郊外、地下、club、活动现场等）", type: "radio", required: true, options: ["经常遇到", "偶尔遇到", "很少遇到", "从未遇到"] },
        { id: "q_need_offline_chat", text: "你是否需要一款在没有网络的情况下，也能正常发送消息的聊天工具？", type: "radio", required: true, options: ["非常需要", "需要", "一般", "不太需要", "完全不需要"] },
        { id: "q_ai_operate_phone", text: "你希望聊天工具里的AI可以操作你的手机、帮你执行功能吗？（如打开地图、设置闹钟、发送信息）", type: "radio", required: true, options: ["非常希望", "希望", "一般", "不太希望", "完全不希望"] },
        { id: "q_accept_phone_data", text: "你接受AI调用你的手机的日历、定位、相册吗？", type: "radio", required: true, options: ["完全接受", "可以接受", "有点担心", "不接受"] }
      ]
    },
    {
      id: "product-intent",
      title: "八、产品意愿与整体评价",
      questions: [
        { id: "q_software_traits", text: "你最看重聊天软件的哪些特质？", type: "checkbox", required: true, options: ["隐私安全", "操作简单", "高效率", "趣味、表情、背景", "语音/视频稳定", "多设备同步", "文件传输方便", "AI智能辅助"] },
        { id: "q_product_use_intent", text: "如果有这款AI辅助聊天+智能助手+自动化工具，你会使用吗？", type: "radio", required: true, options: ["一定会", "可能会", "不确定", "可能不会", "绝对不会"] },
        { id: "q_top_three_features", text: "你最想要哪3个功能？", type: "checkbox", required: true, max: 3, options: ["AI一键回复，少打字", "AI句子补全", "自动生成表情包", "智能背景切换", "独立AI助手", "记忆习惯与任务", "自动查地图/地铁", "自动设置日程/闹钟", "离线隐私聊天", "多APP消息整合"] },
        { id: "q_biggest_complaint", text: "你对现在的聊天工具最大的意见是什么？", type: "textarea", placeholder: "请填写你的想法", required: true },
        { id: "q_new_tool_features", text: "如果出现一个新的聊天工具，你最希望它有哪些功能？", type: "textarea", placeholder: "请填写你期待的功能", required: true },
        { id: "q_ai_im_expectation", text: "如果 AI 被引入即时通讯软件中，你最希望它帮助你完成什么？为什么？", type: "textarea", placeholder: "请填写具体场景和原因", required: true }
      ]
    }
  ]
};

if (typeof window !== "undefined") {
  window.SURVEY_SCHEMA = SURVEY_SCHEMA;
}

if (typeof module !== "undefined") {
  module.exports = SURVEY_SCHEMA;
}
