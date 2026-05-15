const SurveyI18n = (() => {
  const languages = [
    { code: "zh", label: "中文", short: "中", htmlLang: "zh-CN" },
    { code: "ja", label: "日本語", short: "日", htmlLang: "ja" },
    { code: "en", label: "English", short: "EN", htmlLang: "en" },
    { code: "ko", label: "한국어", short: "한", htmlLang: "ko" }
  ];

  const ui = {
    chooseLanguage: {
      zh: "选择语言",
      ja: "言語を選択",
      en: "Choose language",
      ko: "언어 선택"
    },
    heroCopy: {
      zh: "请根据你的真实使用情况作答。选择正在使用的平台后，会自动展开对应平台问题。",
      ja: "実際の利用状況に基づいて回答してください。利用中のプラットフォームを選ぶと、該当する質問が表示されます。",
      en: "Please answer based on your actual usage. Platform-specific questions will appear after you select the apps you use.",
      ko: "실제 사용 상황에 맞게 응답해 주세요. 사용 중인 플랫폼을 선택하면 해당 플랫폼 질문이 자동으로 표시됩니다."
    },
    landingDescription: {
      zh: "本问卷面向立命馆大学留学生群体，调研AI聊天工具市场现状；参与者需填写自身使用习惯、使用痛点，以及对智能自动化功能的接受度与意愿评估；调研结果仅用于产品开发及人机交互领域学术研究。",
      ja: "本アンケートは立命館大学の留学生を対象に、AIチャットツール市場の現状を調査するものです。利用習慣、利用上の課題、スマート自動化機能への受容度と利用意向を回答してください。調査結果は製品開発およびヒューマンコンピュータインタラクション分野の学術研究にのみ使用します。",
      en: "This survey targets international students at Ritsumeikan University and studies the current AI chat tool market. Participants will answer questions about usage habits, pain points, and acceptance of intelligent automation features. Results are used only for product development and academic research in human-computer interaction.",
      ko: "본 설문은 리쓰메이칸대학교 유학생을 대상으로 AI 채팅 도구 시장 현황을 조사합니다. 참여자는 사용 습관, 사용 불편, 지능형 자동화 기능에 대한 수용도와 이용 의향을 답변합니다. 조사 결과는 제품 개발 및 인간-컴퓨터 상호작용 분야의 학술 연구에만 사용됩니다."
    },
    qrLabel: {
      zh: "扫码访问地址",
      ja: "QRコードでアクセス",
      en: "Scan to open",
      ko: "QR로 접속"
    },
    progress: {
      zh: "完成度",
      ja: "進捗",
      en: "Progress",
      ko: "진행률"
    },
    submit: {
      zh: "提交问卷",
      ja: "回答を送信",
      en: "Submit Survey",
      ko: "설문 제출"
    },
    start: {
      zh: "开始",
      ja: "開始",
      en: "Start",
      ko: "시작"
    },
    previous: {
      zh: "上一页",
      ja: "前へ",
      en: "Previous",
      ko: "이전"
    },
    next: {
      zh: "下一页",
      ja: "次へ",
      en: "Next",
      ko: "다음"
    },
    timeNotice: {
      zh: "预计完成问卷需10分钟",
      ja: "所要時間の目安：10分",
      en: "Estimated completion time: 10 minutes",
      ko: "예상 소요 시간: 10분"
    },
    pageCounter: {
      zh: "第 {current} / {total} 页",
      ja: "{current} / {total} ページ",
      en: "Page {current} of {total}",
      ko: "{current} / {total} 페이지"
    },
    required: {
      zh: "必答",
      ja: "必須",
      en: "Required",
      ko: "필수"
    },
    optional: {
      zh: "选答",
      ja: "任意",
      en: "Optional",
      ko: "선택"
    },
    selectUpTo: {
      zh: "最多选择 {max} 项",
      ja: "最大 {max} 個まで選択",
      en: "Select up to {max}",
      ko: "최대 {max}개 선택"
    },
    successTitle: {
      zh: "\u63d0\u4ea4\u6210\u529f",
      ja: "\u9001\u4fe1\u5b8c\u4e86",
      en: "Submission Complete",
      ko: "\uc81c\ucd9c \uc644\ub8cc"
    },
    successThanks: {
      zh: "\u611f\u8c22\u60a8\u8ba4\u771f\u5b8c\u6210\u672c\u6b21\u95ee\u5377\u8c03\u67e5\uff0c\u60a8\u7684\u53cd\u9988\u5bf9\u6211\u4eec\u975e\u5e38\u91cd\u8981\uff0c\u795d\u60a8\u751f\u6d3b\u6109\u5feb\uff01",
      ja: "\u672c\u30a2\u30f3\u30b1\u30fc\u30c8\u306b\u3054\u56de\u7b54\u3044\u305f\u3060\u304d\u3001\u8aa0\u306b\u3042\u308a\u304c\u3068\u3046\u3054\u3056\u3044\u307e\u3059\u3002\u3044\u305f\u3060\u3044\u305f\u3054\u610f\u898b\u306f\u5927\u5909\u91cd\u8981\u3067\u3059\u3002\u7d20\u6575\u306a\u6bce\u65e5\u3092\u304a\u904e\u3054\u3057\u304f\u3060\u3055\u3044\u3002",
      en: "Thank you for carefully completing this survey. Your feedback is very important to us. We wish you a pleasant day!",
      ko: "\uc124\ubb38\uc870\uc0ac\uc5d0 \uc131\uc2e4\ud788 \ucc38\uc5ec\ud574 \uc8fc\uc154\uc11c \uac10\uc0ac\ud569\ub2c8\ub2e4. \uc5ec\ub7ec\ubd84\uc758 \ud53c\ub4dc\ubc31\uc740 \uc800\ud76c\uc5d0\uac8c \ub9e4\uc6b0 \uc911\uc694\ud569\ub2c8\ub2e4. \uc990\uac70\uc6b4 \ud558\ub8e8 \ub418\uc2dc\uae38 \ubc14\ub78d\ub2c8\ub2e4!"
    },
    submitted: {
      zh: "提交成功，感谢你的作答。",
      ja: "送信が完了しました。ご協力ありがとうございました。",
      en: "Submitted successfully. Thank you for your response.",
      ko: "제출되었습니다. 응답해 주셔서 감사합니다."
    },
    submitError: {
      zh: "提交失败，请稍后再试。",
      ja: "送信に失敗しました。しばらくしてから再試行してください。",
      en: "Submission failed. Please try again later.",
      ko: "제출에 실패했습니다. 잠시 후 다시 시도해 주세요."
    },
    incomplete: {
      zh: "还有必答题未填写，请检查高亮区域。",
      ja: "未回答の必須項目があります。ハイライトされた箇所を確認してください。",
      en: "Some required questions are missing. Please check the highlighted items.",
      ko: "아직 답하지 않은 필수 문항이 있습니다. 표시된 항목을 확인해 주세요."
    },
    maxReached: {
      zh: "这道题最多只能选择 {max} 项。",
      ja: "この質問は最大 {max} 個まで選択できます。",
      en: "You can select up to {max} options for this question.",
      ko: "이 문항은 최대 {max}개까지만 선택할 수 있습니다."
    },
    otherInput: {
      zh: "请补充",
      ja: "補足してください",
      en: "Please specify",
      ko: "직접 입력"
    },
    jumpNotice: {
      zh: "已跳转到对应平台问题。",
      ja: "該当するプラットフォームの質問へ移動しました。",
      en: "Jumped to the matching platform section.",
      ko: "해당 플랫폼 질문으로 이동했습니다."
    },
    speak: {
      zh: "朗读本题",
      ja: "この質問を読み上げる",
      en: "Read this question",
      ko: "이 문항 읽기"
    },
    speechUnavailable: {
      zh: "当前浏览器不支持语音朗读。",
      ja: "このブラウザは音声読み上げに対応していません。",
      en: "This browser does not support speech playback.",
      ko: "현재 브라우저는 음성 읽기를 지원하지 않습니다."
    }
  };

  const dict = {
    "AI 聊天工具市场调研问卷": {
      ja: "AIチャットツール市場調査アンケート",
      en: "AI Chat Tool Market Research Survey",
      ko: "AI 채팅 도구 시장 조사 설문"
    },
    "AI 聊天工具市场调查问卷": {
      ja: "AIチャットツール市場調査アンケート",
      en: "AI Chat Tool Market Survey",
      ko: "AI 채팅 도구 시장 조사 설문"
    },
    "立命馆大学专用 · 最终正式版": {
      ja: "立命館大学専用 · 最終正式版",
      en: "For Ritsumeikan University · Final Version",
      ko: "리쓰메이칸대학교 전용 · 최종 공식판"
    },
    "一、个人基本信息": { ja: "一、基本情報", en: "1. Basic Information", ko: "1. 기본 정보" },
    "二、即时通讯软件使用情况": { ja: "二、メッセージアプリの利用状況", en: "2. Messaging App Usage", ko: "2. 메신저/소셜 앱 사용 현황" },
    "四、使用困扰与需求": { ja: "四、利用上の困りごととニーズ", en: "4. Pain Points and Needs", ko: "4. 사용 불편과 요구" },
    "五、AI 功能与日程习惯": { ja: "五、AI機能とスケジュール習慣", en: "5. AI Features and Scheduling Habits", ko: "5. AI 기능과 일정 관리 습관" },
    "六、AI 助手与自动化": { ja: "六、AIアシスタントと自動化", en: "6. AI Assistant and Automation", ko: "6. AI 비서와 자동화" },
    "七、隐私与技术模式": { ja: "七、プライバシーと技術方式", en: "7. Privacy and Technology Model", ko: "7. 개인정보와 기술 방식" },
    "八、产品意愿与整体评价": { ja: "八、利用意向と総合評価", en: "8. Product Intent and Overall Evaluation", ko: "8. 제품 사용 의향과 종합 평가" },

    "年龄": { ja: "年齢", en: "Age", ko: "나이" },
    "请输入年龄": { ja: "年齢を入力してください", en: "Enter your age", ko: "나이를 입력해 주세요" },
    "在校身份": { ja: "在学区分", en: "Student Status", ko: "재학 신분" },
    "学部生": { ja: "学部生", en: "Undergraduate student", ko: "학부생" },
    "硕士研究生（大学院修士課程）": { ja: "修士課程学生", en: "Master's student", ko: "석사과정생" },
    "博士研究生（大学院博士後期課程）": { ja: "博士後期課程学生", en: "Doctoral student", ko: "박사과정생" },
    "交换留学生": { ja: "交換留学生", en: "Exchange student", ko: "교환학생" },
    "语言学校 / 别科生": { ja: "語学学校 / 別科生", en: "Language school / Bekka student", ko: "어학원 / 별과 학생" },
    "其他": { ja: "その他", en: "Other", ko: "기타" },
    "その他": { ja: "その他", en: "Other", ko: "기타" },
    "【学部生限定】所属学部": { ja: "【学部生限定】所属学部", en: "Undergraduates only: Faculty", ko: "학부생 전용: 소속 학부" },
    "【硕士研究生限定】所属研究科": { ja: "【修士課程限定】所属研究科", en: "Master's students only: Graduate School", ko: "석사과정생 전용: 소속 연구과" },
    "【博士研究生限定】所属博士課程": { ja: "【博士後期課程限定】所属博士課程", en: "Doctoral students only: Doctoral Program", ko: "박사과정생 전용: 소속 박사과정" },
    "性别": { ja: "性別", en: "Gender", ko: "성별" },
    "男": { ja: "男性", en: "Male", ko: "남성" },
    "女": { ja: "女性", en: "Female", ko: "여성" },
    "国籍": { ja: "国籍", en: "Nationality", ko: "국적" },
    "请输入国籍": { ja: "国籍を入力してください", en: "Enter your nationality", ko: "국적을 입력해 주세요" },

    "你正在使用的即时通讯/社交软件有哪些？": {
      ja: "現在利用しているメッセージ/ソーシャルアプリはどれですか？",
      en: "Which messaging or social apps do you currently use?",
      ko: "현재 사용 중인 메신저/소셜 앱은 무엇인가요?"
    },
    "你正在使用的即时通讯社交软件有哪些？": {
      ja: "現在利用しているメッセージ・ソーシャルアプリはどれですか？",
      en: "Which messaging or social apps do you currently use?",
      ko: "현재 사용 중인 메신저/소셜 앱은 무엇인가요?"
    },
    "微信": { ja: "WeChat（微信）", en: "WeChat", ko: "WeChat(위챗)" },
    "Instagram": { ja: "Instagram", en: "Instagram", ko: "Instagram" },
    "Twitter": { ja: "Twitter", en: "Twitter", ko: "Twitter" },
    "WeChat（微信）": { ja: "WeChat（微信）", en: "WeChat", ko: "WeChat(위챗)" },
    "Instagram（DM）": { ja: "Instagram（DM）", en: "Instagram (DM)", ko: "Instagram(DM)" },
    "iMessage（苹果短信）": { ja: "iMessage（Appleメッセージ）", en: "iMessage (Apple Messages)", ko: "iMessage(Apple 메시지)" },
    "请输入其他软件": { ja: "その他のアプリを入力してください", en: "Enter another app", ko: "기타 앱을 입력해 주세요" },
    "你最频繁使用的软件是？": { ja: "最も頻繁に使うアプリはどれですか？", en: "Which app do you use most often?", ko: "가장 자주 사용하는 앱은 무엇인가요?" },
    "你同时使用几款即时通讯软件？": { ja: "同時に何種類のメッセージアプリを使っていますか？", en: "How many messaging apps do you use at the same time?", ko: "동시에 몇 개의 메신저 앱을 사용하나요?" },
    "1个": { ja: "1つ", en: "1", ko: "1개" },
    "2个": { ja: "2つ", en: "2", ko: "2개" },
    "3个": { ja: "3つ", en: "3", ko: "3개" },
    "4个以上": { ja: "4つ以上", en: "4 or more", ko: "4개 이상" },
    "平均每日使用时长": { ja: "1日の平均利用時間", en: "Average daily usage time", ko: "하루 평균 사용 시간" },
    "1小时以下": { ja: "1時間未満", en: "Less than 1 hour", ko: "1시간 미만" },
    "1～3小时": { ja: "1〜3時間", en: "1-3 hours", ko: "1~3시간" },
    "3～5小时": { ja: "3〜5時間", en: "3-5 hours", ko: "3~5시간" },
    "5小时以上": { ja: "5時間以上", en: "More than 5 hours", ko: "5시간 이상" },

    "你使用LINE的主要场景？": { ja: "LINEの主な利用場面は？", en: "What do you mainly use LINE for?", ko: "LINE을 주로 어떤 상황에서 사용하나요?" },
    "一对一私聊": { ja: "1対1の個人チャット", en: "One-on-one private chats", ko: "1:1 개인 채팅" },
    "班级/社团/打工群通知": { ja: "授業/サークル/アルバイトのグループ連絡", en: "Class, club, or part-time job group notices", ko: "수업/동아리/아르바이트 단체 공지" },
    "语音/视频通话": { ja: "音声/ビデオ通話", en: "Voice/video calls", ko: "음성/영상 통화" },
    "官方账号看资讯": { ja: "公式アカウントで情報を見る", en: "Reading updates from official accounts", ko: "공식 계정에서 정보 확인" },
    "贴图/表情包互动": { ja: "スタンプ/絵文字でのやり取り", en: "Sticker/emoji interaction", ko: "스티커/이모티콘 소통" },
    "文件、照片、视频收发": { ja: "ファイル、写真、動画の送受信", en: "Sending and receiving files, photos, and videos", ko: "파일, 사진, 영상 송수신" },
    "日程、提醒、待办管理": { ja: "予定、リマインダー、ToDo管理", en: "Schedule, reminder, and to-do management", ko: "일정, 알림, 할 일 관리" },
    "支付、生活服务": { ja: "決済、生活サービス", en: "Payments and life services", ko: "결제와 생활 서비스" },
    "你最喜欢LINE的功能？": { ja: "LINEで最も好きな機能は？", en: "What is your favorite LINE feature?", ko: "LINE에서 가장 좋아하는 기능은 무엇인가요?" },
    "贴图商店": { ja: "スタンプショップ", en: "Sticker shop", ko: "스티커 스토어" },
    "官方账号通知": { ja: "公式アカウント通知", en: "Official account notifications", ko: "공식 계정 알림" },
    "群公告与日程": { ja: "グループのお知らせと予定", en: "Group announcements and schedules", ko: "그룹 공지와 일정" },
    "语音通话高质量": { ja: "高品質な音声通話", en: "High-quality voice calls", ko: "고품질 음성 통화" },
    "多设备同步": { ja: "複数デバイス同期", en: "Multi-device sync", ko: "여러 기기 동기화" },
    "请输入其他功能": { ja: "その他の機能を入力してください", en: "Enter another feature", ko: "기타 기능을 입력해 주세요" },
    "你在LINE中打字、表情、语音的使用比例？": { ja: "LINEでは文字入力、スタンプ、音声をどの程度使いますか？", en: "In LINE, which do you use most: typing, stickers, or voice?", ko: "LINE에서 텍스트, 이모티콘, 음성 중 무엇을 가장 많이 사용하나요?" },
    "打字最多": { ja: "文字入力が最も多い", en: "Typing most", ko: "텍스트 입력이 가장 많음" },
    "表情/贴图最多": { ja: "絵文字/スタンプが最も多い", en: "Emoji/stickers most", ko: "이모티콘/스티커가 가장 많음" },
    "语音最多": { ja: "音声が最も多い", en: "Voice most", ko: "음성이 가장 많음" },
    "差不多": { ja: "ほぼ同じ", en: "About the same", ko: "비슷함" },
    "在LINE聊天时，你是否觉得打字有负担、想减少输入？": { ja: "LINEでチャットするとき、入力が負担で減らしたいと感じますか？", en: "When chatting on LINE, do you feel typing is burdensome and want to reduce it?", ko: "LINE 채팅 시 입력이 부담스럽고 줄이고 싶다고 느끼나요?" },
    "非常有负担": { ja: "とても負担", en: "Very burdensome", ko: "매우 부담됨" },
    "有点负担": { ja: "少し負担", en: "Somewhat burdensome", ko: "조금 부담됨" },
    "一般": { ja: "普通", en: "Neutral", ko: "보통" },
    "没负担": { ja: "負担ではない", en: "Not burdensome", ko: "부담 없음" },
    "喜欢打字": { ja: "入力するのが好き", en: "I like typing", ko: "타이핑을 좋아함" },
    "你对LINE最不满意的一点是？": { ja: "LINEで最も不満な点は？", en: "What are you most dissatisfied with about LINE?", ko: "LINE에서 가장 불만족스러운 점은 무엇인가요?" },
    "消息太多": { ja: "メッセージが多すぎる", en: "Too many messages", ko: "메시지가 너무 많음" },
    "群聊混乱": { ja: "グループチャットが混乱しやすい", en: "Group chats are chaotic", ko: "단체 채팅이 혼란스러움" },
    "广告多": { ja: "広告が多い", en: "Too many ads", ko: "광고가 많음" },
    "功能复杂": { ja: "機能が複雑", en: "Features are complicated", ko: "기능이 복잡함" },
    "没有不满意": { ja: "不満はない", en: "No dissatisfaction", ko: "불만 없음" },

    "你使用WeChat的主要场景？": { ja: "WeChatの主な利用場面は？", en: "What do you mainly use WeChat for?", ko: "WeChat을 주로 어떤 상황에서 사용하나요?" },
    "私聊": { ja: "個人チャット", en: "Private chats", ko: "개인 채팅" },
    "班级/工作群通知": { ja: "授業/仕事グループの通知", en: "Class/work group notices", ko: "수업/업무 단체 공지" },
    "朋友圈": { ja: "モーメンツ", en: "Moments", ko: "모멘트" },
    "支付/生活服务": { ja: "決済/生活サービス", en: "Payments/life services", ko: "결제/생활 서비스" },
    "文件传输": { ja: "ファイル転送", en: "File transfer", ko: "파일 전송" },
    "翻译": { ja: "翻訳", en: "Translation", ko: "번역" },
    "公众号阅读": { ja: "公式アカウントの記事閲覧", en: "Reading public account articles", ko: "공식 계정 글 읽기" },
    "你最依赖微信的功能？": { ja: "WeChatで最も頼っている機能は？", en: "Which WeChat feature do you rely on most?", ko: "WeChat에서 가장 의존하는 기능은 무엇인가요?" },
    "微信支付": { ja: "WeChat Pay", en: "WeChat Pay", ko: "WeChat Pay" },
    "公众号/小程序": { ja: "公式アカウント/ミニプログラム", en: "Public accounts/mini programs", ko: "공식 계정/미니 프로그램" },
    "文件传输助手": { ja: "ファイル転送アシスタント", en: "File Transfer Assistant", ko: "파일 전송 도우미" },
    "多设备登录": { ja: "複数デバイスログイン", en: "Multi-device login", ko: "여러 기기 로그인" },
    "你在微信中打字、表情、语音的使用比例？": { ja: "WeChatでは文字入力、絵文字、音声をどの程度使いますか？", en: "In WeChat, which do you use most: typing, emoji, or voice?", ko: "WeChat에서 텍스트, 이모티콘, 음성 중 무엇을 가장 많이 사용하나요?" },
    "表情最多": { ja: "絵文字が最も多い", en: "Emoji most", ko: "이모티콘이 가장 많음" },
    "使用微信时，你觉得打字麻烦、影响效率吗？": { ja: "WeChat利用時、文字入力が面倒で効率に影響すると感じますか？", en: "When using WeChat, do you feel typing is troublesome and affects efficiency?", ko: "WeChat 사용 시 타이핑이 번거롭고 효율에 영향을 준다고 느끼나요?" },
    "非常麻烦": { ja: "とても面倒", en: "Very troublesome", ko: "매우 번거로움" },
    "有点麻烦": { ja: "少し面倒", en: "Somewhat troublesome", ko: "조금 번거로움" },
    "不麻烦": { ja: "面倒ではない", en: "Not troublesome", ko: "번거롭지 않음" },
    "你对微信最不满意的是？": { ja: "WeChatで最も不満な点は？", en: "What are you most dissatisfied with about WeChat?", ko: "WeChat에서 가장 불만족스러운 점은 무엇인가요?" },
    "占用空间大": { ja: "容量を多く使う", en: "Takes too much storage", ko: "저장 공간을 많이 차지함" },
    "朋友圈广告多": { ja: "モーメンツの広告が多い", en: "Too many Moments ads", ko: "모멘트 광고가 많음" },
    "文件大小限制": { ja: "ファイルサイズ制限", en: "File size limits", ko: "파일 크기 제한" },
    "界面复杂": { ja: "画面が複雑", en: "Interface is complicated", ko: "화면이 복잡함" },
    "无不满": { ja: "不満はない", en: "No dissatisfaction", ko: "불만 없음" },

    "你使用IG的主要目的？": { ja: "IGの主な利用目的は？", en: "What is your main purpose for using Instagram?", ko: "Instagram을 주로 어떤 목적으로 사용하나요?" },
    "DM私信聊天": { ja: "DMでの個人チャット", en: "DM private chats", ko: "DM 개인 메시지" },
    "浏览动态/新闻": { ja: "投稿/ニュースを見る", en: "Browsing posts/news", ko: "피드/뉴스 보기" },
    "Reels短视频": { ja: "Reels短編動画", en: "Reels short videos", ko: "Reels 숏폼 영상" },
    "关注博主/名人": { ja: "インフルエンサー/有名人をフォロー", en: "Following creators/celebrities", ko: "크리에이터/유명인 팔로우" },
    "分享生活/Stories": { ja: "生活の共有/Stories", en: "Sharing life/Stories", ko: "일상 공유/Stories" },
    "你最喜欢IG的独有特色？": { ja: "IG独自の特徴で最も好きなものは？", en: "Which unique Instagram feature do you like most?", ko: "Instagram만의 특징 중 가장 좋아하는 것은 무엇인가요?" },
    "Stories 24小时限时": { ja: "Stories 24時間限定", en: "Stories disappear after 24 hours", ko: "Stories 24시간 제한" },
    "Reels 短视频": { ja: "Reels短編動画", en: "Reels short videos", ko: "Reels 숏폼 영상" },
    "探索页推荐": { ja: "発見タブのおすすめ", en: "Explore recommendations", ko: "탐색 탭 추천" },
    "滤镜/拍照效果": { ja: "フィルター/撮影効果", en: "Filters/photo effects", ko: "필터/촬영 효과" },
    "社交互动性强": { ja: "交流しやすい", en: "Strong social interaction", ko: "소셜 상호작용이 강함" },
    "你在IG中聊天多还是刷内容多？": { ja: "IGではチャットと閲覧のどちらが多いですか？", en: "On Instagram, do you chat more or browse content more?", ko: "Instagram에서 채팅을 더 많이 하나요, 콘텐츠를 더 많이 보나요?" },
    "聊天为主": { ja: "チャットが中心", en: "Mostly chatting", ko: "채팅 위주" },
    "刷内容为主": { ja: "コンテンツ閲覧が中心", en: "Mostly browsing content", ko: "콘텐츠 보기 위주" },
    "各一半": { ja: "半々", en: "About half and half", ko: "반반" },
    "在IG私信里，你觉得打字麻烦、影响效率吗？": { ja: "IGのDMで、文字入力が面倒で効率に影響すると感じますか？", en: "In Instagram DMs, do you feel typing is troublesome and affects efficiency?", ko: "Instagram DM에서 타이핑이 번거롭고 효율에 영향을 준다고 느끼나요?" },
    "你对IG最不满意的是？": { ja: "IGで最も不満な点は？", en: "What are you most dissatisfied with about Instagram?", ko: "Instagram에서 가장 불만족스러운 점은 무엇인가요?" },
    "广告太多": { ja: "広告が多すぎる", en: "Too many ads", ko: "광고가 너무 많음" },
    "算法推荐乱": { ja: "アルゴリズム推薦が雑", en: "Recommendations are messy", ko: "알고리즘 추천이 혼란스러움" },
    "DM功能弱": { ja: "DM機能が弱い", en: "DM features are weak", ko: "DM 기능이 약함" },
    "容易上瘾": { ja: "依存しやすい", en: "Easy to get addicted", ko: "중독되기 쉬움" },

    "你使用Snapchat的主要目的？": { ja: "Snapchatの主な利用目的は？", en: "What is your main purpose for using Snapchat?", ko: "Snapchat을 주로 어떤 목적으로 사용하나요?" },
    "特效拍照/短视频": { ja: "エフェクト撮影/短編動画", en: "Effect photos/short videos", ko: "효과 사진/숏폼 영상" },
    "阅后即焚聊天": { ja: "消えるチャット", en: "Disappearing chats", ko: "열람 후 사라지는 채팅" },
    "快速好友互动": { ja: "友達との素早いやり取り", en: "Quick friend interactions", ko: "친구와 빠른 소통" },
    "My AI 助手": { ja: "My AIアシスタント", en: "My AI assistant", ko: "My AI 비서" },
    "Stories 动态": { ja: "Stories投稿", en: "Stories", ko: "Stories" },
    "你最喜欢Snap的独有功能？": { ja: "Snap独自の機能で最も好きなものは？", en: "Which unique Snap feature do you like most?", ko: "Snap만의 기능 중 가장 좋아하는 것은 무엇인가요?" },
    "镜头特效(Lenses)": { ja: "レンズ効果(Lenses)", en: "Lens effects (Lenses)", ko: "렌즈 효과(Lenses)" },
    "阅后即焚": { ja: "閲覧後に消える", en: "Disappearing after viewing", ko: "열람 후 삭제" },
    "短视频便捷": { ja: "短編動画が手軽", en: "Convenient short videos", ko: "숏폼 영상이 편리함" },
    "你在Snap里更常用？": { ja: "Snapではどれをより多く使いますか？", en: "What do you use more in Snap?", ko: "Snap에서 무엇을 더 자주 사용하나요?" },
    "拍照/视频": { ja: "写真/動画", en: "Photos/videos", ko: "사진/영상" },
    "聊天打字": { ja: "チャット入力", en: "Typing chats", ko: "채팅 타이핑" },
    "表情/贴纸": { ja: "絵文字/ステッカー", en: "Emoji/stickers", ko: "이모티콘/스티커" },
    "在Snap中，你觉得打字麻烦、影响效率吗？": { ja: "Snapで文字入力が面倒で効率に影響すると感じますか？", en: "In Snap, do you feel typing is troublesome and affects efficiency?", ko: "Snap에서 타이핑이 번거롭고 효율에 영향을 준다고 느끼나요?" },
    "你对Snap最不满意的是？": { ja: "Snapで最も不満な点は？", en: "What are you most dissatisfied with about Snap?", ko: "Snap에서 가장 불만족스러운 점은 무엇인가요?" },
    "占用内存": { ja: "メモリを使う", en: "Uses too much memory", ko: "메모리를 많이 사용함" },
    "功能太多": { ja: "機能が多すぎる", en: "Too many features", ko: "기능이 너무 많음" },

    "你使用Discord的主要场景？": { ja: "Discordの主な利用場面は？", en: "What do you mainly use Discord for?", ko: "Discord를 주로 어떤 상황에서 사용하나요?" },
    "游戏社群聊天": { ja: "ゲームコミュニティのチャット", en: "Gaming community chats", ko: "게임 커뮤니티 채팅" },
    "语音频道": { ja: "音声チャンネル", en: "Voice channels", ko: "음성 채널" },
    "学习/兴趣社区": { ja: "学習/趣味コミュニティ", en: "Study/interest communities", ko: "학습/취미 커뮤니티" },
    "文件共享": { ja: "ファイル共有", en: "File sharing", ko: "파일 공유" },
    "大型群管理": { ja: "大規模グループ管理", en: "Large group management", ko: "대규모 그룹 관리" },
    "你最看重Discord的独有优势？": { ja: "Discord独自の強みで最も重視するものは？", en: "Which unique Discord advantage matters most to you?", ko: "Discord만의 장점 중 가장 중요하게 보는 것은 무엇인가요?" },
    "低延迟语音": { ja: "低遅延の音声", en: "Low-latency voice", ko: "낮은 지연 음성" },
    "频道分类清晰": { ja: "チャンネル分類が明確", en: "Clear channel organization", ko: "채널 분류가 명확함" },
    "机器人功能丰富": { ja: "Bot機能が豊富", en: "Rich bot features", ko: "봇 기능이 풍부함" },
    "支持超大群组": { ja: "超大規模グループ対応", en: "Supports very large groups", ko: "초대형 그룹 지원" },
    "社区自由度高": { ja: "コミュニティの自由度が高い", en: "High community flexibility", ko: "커뮤니티 자유도가 높음" },
    "你在Discord更常用？": { ja: "Discordではどちらをより多く使いますか？", en: "What do you use more in Discord?", ko: "Discord에서 무엇을 더 자주 사용하나요?" },
    "语音": { ja: "音声", en: "Voice", ko: "음성" },
    "文字": { ja: "テキスト", en: "Text", ko: "텍스트" },
    "各半": { ja: "半々", en: "Half and half", ko: "반반" },
    "在Discord聊天时，你觉得打字麻烦、影响效率吗？": { ja: "Discordでチャットするとき、文字入力が面倒で効率に影響すると感じますか？", en: "When chatting on Discord, do you feel typing is troublesome and affects efficiency?", ko: "Discord 채팅 시 타이핑이 번거롭고 효율에 영향을 준다고 느끼나요?" },
    "你对Discord最不满意的是？": { ja: "Discordで最も不満な点は？", en: "What are you most dissatisfied with about Discord?", ko: "Discord에서 가장 불만족스러운 점은 무엇인가요?" },
    "手机端难用": { ja: "スマホ版が使いにくい", en: "Mobile app is hard to use", ko: "모바일 앱이 불편함" },
    "通知杂乱": { ja: "通知が雑多", en: "Notifications are messy", ko: "알림이 복잡함" },

    "你使用Telegram的主要目的？": { ja: "Telegramの主な利用目的は？", en: "What is your main purpose for using Telegram?", ko: "Telegram을 주로 어떤 목적으로 사용하나요?" },
    "隐私加密聊天": { ja: "プライバシー重視の暗号化チャット", en: "Private encrypted chats", ko: "개인정보 보호 암호화 채팅" },
    "超大文件传输": { ja: "大容量ファイル転送", en: "Large file transfer", ko: "대용량 파일 전송" },
    "频道订阅资讯": { ja: "チャンネル購読で情報収集", en: "Subscribing to information channels", ko: "채널 구독 정보 확인" },
    "群组管理": { ja: "グループ管理", en: "Group management", ko: "그룹 관리" },
    "机器人功能": { ja: "Bot機能", en: "Bot features", ko: "봇 기능" },
    "你最看重Telegram的独有优势？": { ja: "Telegram独自の強みで最も重視するものは？", en: "Which unique Telegram advantage matters most to you?", ko: "Telegram만의 장점 중 가장 중요하게 보는 것은 무엇인가요?" },
    "隐私/加密": { ja: "プライバシー/暗号化", en: "Privacy/encryption", ko: "개인정보/암호화" },
    "文件无限制": { ja: "ファイル制限が少ない", en: "Few file limits", ko: "파일 제한이 적음" },
    "频道资讯强": { ja: "チャンネル情報が強い", en: "Strong channel information", ko: "채널 정보력이 강함" },
    "速度快": { ja: "速度が速い", en: "Fast speed", ko: "속도가 빠름" },
    "机器人生态": { ja: "Botエコシステム", en: "Bot ecosystem", ko: "봇 생태계" },
    "你在Telegram里打字、表情、语音的比例？": { ja: "Telegramでは文字入力、絵文字、音声をどの程度使いますか？", en: "In Telegram, which do you use most: typing, emoji, or voice?", ko: "Telegram에서 텍스트, 이모티콘, 음성 중 무엇을 가장 많이 사용하나요?" },
    "使用Telegram时，你希望聊天更智能、更少打字吗？": { ja: "Telegram利用時、よりスマートで入力の少ないチャットを望みますか？", en: "When using Telegram, do you want smarter chatting with less typing?", ko: "Telegram 사용 시 더 스마트하고 타이핑이 적은 채팅을 원하나요?" },
    "非常希望": { ja: "とても望む", en: "Strongly want", ko: "매우 원함" },
    "希望": { ja: "望む", en: "Want", ko: "원함" },
    "无所谓": { ja: "どちらでもよい", en: "Doesn't matter", ko: "상관없음" },
    "不太希望": { ja: "あまり望まない", en: "Do not really want", ko: "별로 원하지 않음" },
    "完全不希望": { ja: "まったく望まない", en: "Do not want at all", ko: "전혀 원하지 않음" },
    "你对Telegram最不满意的是？": { ja: "Telegramで最も不満な点は？", en: "What are you most dissatisfied with about Telegram?", ko: "Telegram에서 가장 불만족스러운 점은 무엇인가요?" },
    "界面普通": { ja: "画面が普通", en: "Interface is plain", ko: "화면이 평범함" },
    "社交弱": { ja: "ソーシャル性が弱い", en: "Weak social features", ko: "소셜 기능이 약함" },
    "身边人用得少": { ja: "周囲の利用者が少ない", en: "Few people around me use it", ko: "주변 사용자가 적음" },

    "你使用WhatsApp的主要场景？": { ja: "WhatsAppの主な利用場面は？", en: "What do you mainly use WhatsApp for?", ko: "WhatsApp을 주로 어떤 상황에서 사용하나요?" },
    "国际聊天": { ja: "海外とのチャット", en: "International chats", ko: "국제 채팅" },
    "家人/朋友联系": { ja: "家族/友人との連絡", en: "Contacting family/friends", ko: "가족/친구 연락" },
    "群通知": { ja: "グループ通知", en: "Group notices", ko: "그룹 공지" },
    "你最喜欢WhatsApp的独有特点？": { ja: "WhatsApp独自の特徴で最も好きなものは？", en: "Which unique WhatsApp trait do you like most?", ko: "WhatsApp만의 특징 중 가장 좋아하는 것은 무엇인가요?" },
    "简洁稳定": { ja: "シンプルで安定", en: "Simple and stable", ko: "간단하고 안정적" },
    "通话清晰": { ja: "通話が明瞭", en: "Clear calls", ko: "통화가 선명함" },
    "隐私保护好": { ja: "プライバシー保護が良い", en: "Good privacy protection", ko: "개인정보 보호가 좋음" },
    "无广告": { ja: "広告がない", en: "No ads", ko: "광고 없음" },
    "在WhatsApp聊天中，你希望减少打字、多用快捷回复吗？": { ja: "WhatsAppでのチャットで、入力を減らしクイック返信を多用したいですか？", en: "In WhatsApp chats, do you want to type less and use quick replies more?", ko: "WhatsApp 채팅에서 타이핑을 줄이고 빠른 답장을 더 많이 사용하고 싶나요?" },
    "你对WhatsApp最不满意的是？": { ja: "WhatsAppで最も不満な点は？", en: "What are you most dissatisfied with about WhatsApp?", ko: "WhatsApp에서 가장 불만족스러운 점은 무엇인가요?" },
    "功能较少": { ja: "機能が少ない", en: "Too few features", ko: "기능이 적음" },
    "云存储有限": { ja: "クラウド保存が限られる", en: "Limited cloud storage", ko: "클라우드 저장이 제한적" },
    "身边用户少": { ja: "周囲のユーザーが少ない", en: "Few users around me", ko: "주변 사용자가 적음" },

    "你使用iMessage的主要场景？": { ja: "iMessageの主な利用場面は？", en: "What do you mainly use iMessage for?", ko: "iMessage를 주로 어떤 상황에서 사용하나요?" },
    "苹果用户之间免费高速聊天": { ja: "Appleユーザー同士の無料で高速なチャット", en: "Free fast chats between Apple users", ko: "Apple 사용자 간 무료 고속 채팅" },
    "短信互通兼容": { ja: "SMSとの互換", en: "SMS compatibility", ko: "문자 메시지 호환" },
    "FaceTime 语音/视频联动": { ja: "FaceTime音声/ビデオ連携", en: "FaceTime voice/video integration", ko: "FaceTime 음성/영상 연동" },
    "Tapback、特效消息互动": { ja: "Tapback、エフェクト付きメッセージ", en: "Tapback and message effects", ko: "Tapback, 특수 효과 메시지" },
    "高清图片/文件传输": { ja: "高画質写真/ファイル転送", en: "High-quality photo/file transfer", ko: "고화질 사진/파일 전송" },
    "端到端加密隐私聊天": { ja: "エンドツーエンド暗号化のプライベートチャット", en: "End-to-end encrypted private chats", ko: "종단 간 암호화 개인 채팅" },
    "iPhone/Mac/iPad 多设备同步": { ja: "iPhone/Mac/iPadの複数デバイス同期", en: "iPhone/Mac/iPad multi-device sync", ko: "iPhone/Mac/iPad 여러 기기 동기화" },
    "你最喜欢iMessage的独有功能？": { ja: "iMessage独自の機能で最も好きなものは？", en: "Which unique iMessage feature do you like most?", ko: "iMessage만의 기능 중 가장 좋아하는 것은 무엇인가요?" },
    "苹果生态全设备同步": { ja: "Appleエコシステム全体の同期", en: "Sync across the Apple ecosystem", ko: "Apple 생태계 전체 동기화" },
    "简洁无广告": { ja: "シンプルで広告なし", en: "Simple with no ads", ko: "간단하고 광고 없음" },
    "加密隐私安全": { ja: "暗号化によるプライバシー保護", en: "Encrypted privacy and security", ko: "암호화 개인정보 보호" },
    "FaceTime 无缝联动": { ja: "FaceTimeとのシームレス連携", en: "Seamless FaceTime integration", ko: "FaceTime과 자연스러운 연동" },
    "Tapback 快捷回复": { ja: "Tapbackクイック返信", en: "Tapback quick replies", ko: "Tapback 빠른 반응" },
    "传输速度快": { ja: "転送速度が速い", en: "Fast transfer speed", ko: "전송 속도가 빠름" },
    "你在iMessage中打字、表情、语音的使用比例？": { ja: "iMessageでは文字入力、Tapback、音声をどの程度使いますか？", en: "In iMessage, which do you use most: typing, Tapback, or voice?", ko: "iMessage에서 텍스트, Tapback, 음성 중 무엇을 가장 많이 사용하나요?" },
    "表情/Tapback最多": { ja: "絵文字/Tapbackが最も多い", en: "Emoji/Tapback most", ko: "이모티콘/Tapback이 가장 많음" },
    "在iMessage聊天时，你希望更省心、尽量少打字吗？": { ja: "iMessageでチャットするとき、より手軽に、できるだけ入力を減らしたいですか？", en: "When chatting in iMessage, do you want it to be easier with less typing?", ko: "iMessage 채팅 시 더 편하고 타이핑을 줄이고 싶나요?" },
    "你对iMessage最不满意的是？": { ja: "iMessageで最も不満な点は？", en: "What are you most dissatisfied with about iMessage?", ko: "iMessage에서 가장 불만족스러운 점은 무엇인가요?" },
    "仅苹果设备可用": { ja: "Appleデバイスでしか使えない", en: "Only available on Apple devices", ko: "Apple 기기에서만 사용 가능" },
    "无群管理工具": { ja: "グループ管理ツールがない", en: "No group management tools", ko: "그룹 관리 도구 없음" },

    "你使用X的主要目的？": { ja: "Xの主な利用目的は？", en: "What is your main purpose for using X?", ko: "X를 주로 어떤 목적으로 사용하나요?" },
    "看新闻/资讯/趋势": { ja: "ニュース/情報/トレンドを見る", en: "Reading news/information/trends", ko: "뉴스/정보/트렌드 보기" },
    "公开发文/互动": { ja: "公開投稿/交流", en: "Public posting/interaction", ko: "공개 게시/소통" },
    "私信聊天": { ja: "DMチャット", en: "Direct message chats", ko: "DM 채팅" },
    "关注博主与话题": { ja: "投稿者や話題をフォロー", en: "Following creators and topics", ko: "크리에이터와 주제 팔로우" },
    "你最喜欢X的独有特色？": { ja: "X独自の特徴で最も好きなものは？", en: "Which unique X feature do you like most?", ko: "X만의 특징 중 가장 좋아하는 것은 무엇인가요?" },
    "信息传播快": { ja: "情報拡散が速い", en: "Fast information spread", ko: "정보 확산이 빠름" },
    "话题与趋势实时": { ja: "話題とトレンドがリアルタイム", en: "Real-time topics and trends", ko: "실시간 주제와 트렌드" },
    "公开社交属性强": { ja: "公開型ソーシャル性が強い", en: "Strong public social nature", ko: "공개 소셜성이 강함" },
    "私信简洁": { ja: "DMがシンプル", en: "Simple DMs", ko: "DM이 간단함" },
    "在X的私信里，你希望打字越少越好吗？": { ja: "XのDMでは、入力が少ないほどよいと思いますか？", en: "In X DMs, do you prefer typing as little as possible?", ko: "X DM에서 타이핑이 적을수록 좋다고 생각하나요?" },
    "你对X最不满意的是？": { ja: "Xで最も不満な点は？", en: "What are you most dissatisfied with about X?", ko: "X에서 가장 불만족스러운 점은 무엇인가요?" },
    "界面混乱": { ja: "画面が分かりにくい", en: "Interface is cluttered", ko: "화면이 혼란스러움" },
    "算法推荐差": { ja: "アルゴリズム推薦が悪い", en: "Poor recommendations", ko: "알고리즘 추천이 좋지 않음" },

    "你在聊天中最烦恼的是？": { ja: "チャットで最も困っていることは？", en: "What bothers you most in chats?", ko: "채팅에서 가장 불편한 점은 무엇인가요?" },
    "打字太麻烦、太慢": { ja: "入力が面倒で遅い", en: "Typing is troublesome and slow", ko: "타이핑이 번거롭고 느림" },
    "外语看不懂、要翻译": { ja: "外国語が分からず翻訳が必要", en: "Foreign languages are hard to understand and need translation", ko: "외국어를 이해하기 어려워 번역이 필요함" },
    "群消息太长、没时间看完": { ja: "グループメッセージが長すぎて読み切れない", en: "Group messages are too long to read fully", ko: "단체 메시지가 너무 길어 다 읽기 어려움" },
    "消息太多、找不到重要内容": { ja: "メッセージが多すぎて重要情報が見つからない", en: "Too many messages and hard to find important content", ko: "메시지가 너무 많아 중요한 내용을 찾기 어려움" },
    "回复消息不知如何措辞": { ja: "返信の言い方に迷う", en: "Not sure how to phrase replies", ko: "답장을 어떻게 써야 할지 모르겠음" },
    "忘记约定、时间、地点": { ja: "約束、時間、場所を忘れる", en: "Forgetting appointments, times, and places", ko: "약속, 시간, 장소를 잊음" },
    "手动查地图、地铁、交通": { ja: "地図、地下鉄、交通を手動で調べる", en: "Manually checking maps, trains, and transportation", ko: "지도, 지하철, 교통을 직접 확인해야 함" },
    "手动设置闹钟、日程、待办": { ja: "アラーム、予定、ToDoを手動で設定する", en: "Manually setting alarms, schedules, and to-dos", ko: "알람, 일정, 할 일을 직접 설정해야 함" },
    "多个APP来回切换": { ja: "複数アプリを行き来する", en: "Switching back and forth between multiple apps", ko: "여러 앱을 오가야 함" },
    "你最想优先解决哪一个？": { ja: "最優先で解決したいものはどれですか？", en: "Which one would you most like to solve first?", ko: "가장 먼저 해결하고 싶은 것은 무엇인가요?" },
    "减少打字，快速回复": { ja: "入力を減らし素早く返信", en: "Reduce typing and reply quickly", ko: "타이핑을 줄이고 빠르게 답장" },
    "自动翻译": { ja: "自動翻訳", en: "Automatic translation", ko: "자동 번역" },
    "自动总结消息": { ja: "メッセージの自動要約", en: "Automatic message summaries", ko: "메시지 자동 요약" },
    "自动提醒时间地点": { ja: "時間と場所の自動リマインド", en: "Automatic time/place reminders", ko: "시간/장소 자동 알림" },
    "自动查地图/交通": { ja: "地図/交通の自動検索", en: "Automatic map/transport lookup", ko: "지도/교통 자동 검색" },
    "自动设置日程闹钟": { ja: "予定/アラームの自動設定", en: "Automatic schedule/alarm setup", ko: "일정/알람 자동 설정" },
    "消息整合，不切换APP": { ja: "メッセージ統合、アプリ切替不要", en: "Integrate messages without switching apps", ko: "메시지 통합, 앱 전환 불필요" },

    "你目前如何管理日程与待办事项？": { ja: "現在、予定やToDoをどのように管理していますか？", en: "How do you currently manage your schedule and to-dos?", ko: "현재 일정과 할 일을 어떻게 관리하나요?" },
    "手机自带日历/提醒事项": { ja: "スマホ標準のカレンダー/リマインダー", en: "Built-in phone calendar/reminders", ko: "휴대폰 기본 캘린더/알림" },
    "纸质手账/便签": { ja: "紙の手帳/付箋", en: "Paper planner/sticky notes", ko: "종이 다이어리/메모지" },
    "Notion/备忘录/滴答清单等工具": { ja: "Notion/メモ/ToDoアプリなど", en: "Tools like Notion, Notes, TickTick, etc.", ko: "Notion/메모/할 일 앱 등" },
    "用聊天软件给自己发消息": { ja: "チャットアプリで自分に送る", en: "Sending messages to myself in chat apps", ko: "채팅 앱에서 나에게 메시지 보내기" },
    "主要靠记忆": { ja: "主に記憶に頼る", en: "Mostly relying on memory", ko: "주로 기억에 의존" },
    "请输入其他方式": { ja: "その他の方法を入力してください", en: "Enter another method", ko: "기타 방법을 입력해 주세요" },
    "你希望AI根据上下文自动推荐回复，点一下就发送吗？": { ja: "AIが文脈に基づいて返信を提案し、タップで送信できることを望みますか？", en: "Do you want AI to suggest replies from context and send them with one tap?", ko: "AI가 맥락에 맞는 답장을 추천하고 한 번 눌러 보낼 수 있기를 원하나요?" },
    "不希望": { ja: "望まない", en: "Do not want", ko: "원하지 않음" },
    "你希望打几个字AI就自动补全完整句子吗？": { ja: "数文字入力するとAIが文全体を補完することを望みますか？", en: "Do you want AI to complete a full sentence after you type a few characters?", ko: "몇 글자만 입력하면 AI가 문장을 자동 완성해 주길 원하나요?" },
    "你希望AI根据聊天内容实时生成表情包吗？": { ja: "AIがチャット内容に基づいてリアルタイムにスタンプ/ミームを生成することを望みますか？", en: "Do you want AI to generate memes/stickers in real time from chat content?", ko: "AI가 채팅 내용에 맞춰 실시간으로 짤/스티커를 만들어 주길 원하나요?" },
    "你希望聊天背景随上下文自动切换，增加趣味性吗？": { ja: "チャット背景が文脈に応じて自動で切り替わり、楽しさが増すことを望みますか？", en: "Do you want the chat background to change automatically with context to make it more fun?", ko: "채팅 배경이 맥락에 따라 자동으로 바뀌어 재미를 더하길 원하나요?" },

    "你希望有独立AI助手窗口，帮你处理信息、辅助聊天吗？": { ja: "情報処理やチャット補助のための独立AIアシスタント画面を望みますか？", en: "Do you want a separate AI assistant window to process information and help with chats?", ko: "정보 처리와 채팅 보조를 위한 독립 AI 비서 창을 원하나요?" },
    "你希望AI记住你的习惯、任务、偏好，像个人助理吗？": { ja: "AIがあなたの習慣、タスク、好みを覚え、個人秘書のように動くことを望みますか？", en: "Do you want AI to remember your habits, tasks, and preferences like a personal assistant?", ko: "AI가 습관, 작업, 선호를 기억해 개인 비서처럼 도와주길 원하나요?" },
    "当聊天提到时间/地点/计划时，AI自动弹出：设置提醒？查地铁？建议起床/出门时间？你希望吗？": { ja: "チャットで時間/場所/予定が出たとき、AIが「リマインダー設定」「電車検索」「起床/出発時間の提案」を自動表示することを望みますか？", en: "When a chat mentions time, place, or plans, do you want AI to pop up actions like setting reminders, checking trains, or suggesting wake-up/departure times?", ko: "채팅에서 시간/장소/계획이 나오면 AI가 알림 설정, 지하철 검색, 기상/출발 시간 제안을 자동으로 띄우길 원하나요?" },
    "你希望AI自动帮你做什么？": { ja: "AIに自動で何をしてほしいですか？", en: "What do you want AI to do automatically for you?", ko: "AI가 자동으로 무엇을 해주길 원하나요?" },
    "查地图、路线、地铁": { ja: "地図、ルート、地下鉄を調べる", en: "Check maps, routes, and trains", ko: "지도, 경로, 지하철 검색" },
    "计算出行时间": { ja: "移動時間を計算する", en: "Calculate travel time", ko: "이동 시간 계산" },
    "设置闹钟、提醒、日程": { ja: "アラーム、リマインダー、予定を設定する", en: "Set alarms, reminders, and schedules", ko: "알람, 알림, 일정 설정" },
    "保存约定、任务": { ja: "約束やタスクを保存する", en: "Save appointments and tasks", ko: "약속과 작업 저장" },
    "翻译对话": { ja: "会話を翻訳する", en: "Translate conversations", ko: "대화 번역" },
    "总结聊天重点": { ja: "チャットの要点を要約する", en: "Summarize key chat points", ko: "채팅 핵심 요약" },
    "提取关键信息（时间/地点/人物）": { ja: "重要情報（時間/場所/人物）を抽出する", en: "Extract key information (time/place/person)", ko: "핵심 정보 추출(시간/장소/사람)" },

    "你在意聊天隐私吗？": { ja: "チャットのプライバシーを気にしますか？", en: "Do you care about chat privacy?", ko: "채팅 개인정보 보호를 중요하게 생각하나요?" },
    "非常在意": { ja: "とても気にする", en: "Care very much", ko: "매우 중요하게 생각함" },
    "在意": { ja: "気にする", en: "Care", ko: "중요하게 생각함" },
    "不在意": { ja: "気にしない", en: "Do not care", ko: "중요하지 않음" },
    "为了AI智能服务，你允许读取聊天上下文吗？": { ja: "AIサービスのために、チャットの文脈を読み取ることを許可できますか？", en: "For AI services, would you allow reading chat context?", ko: "AI 서비스를 위해 채팅 맥락을 읽는 것을 허용할 수 있나요?" },
    "完全接受": { ja: "完全に受け入れる", en: "Fully accept", ko: "완전히 수용" },
    "可以接受": { ja: "受け入れられる", en: "Acceptable", ko: "수용 가능" },
    "有点担心": { ja: "少し心配", en: "A little worried", ko: "조금 걱정됨" },
    "不接受": { ja: "受け入れない", en: "Do not accept", ko: "수용하지 않음" },
    "你是否经常遇到网络差、消息发不出去的情况？（如郊外、地下、club、活动现场等）": { ja: "郊外、地下、クラブ、イベント会場などで、通信が悪くメッセージが送れないことはよくありますか？", en: "Do you often encounter poor network conditions where messages cannot be sent, such as outdoors, underground, clubs, or events?", ko: "교외, 지하, 클럽, 행사장 등에서 네트워크가 나빠 메시지가 전송되지 않는 일을 자주 겪나요?" },
    "经常遇到": { ja: "よくある", en: "Often", ko: "자주 겪음" },
    "偶尔遇到": { ja: "たまにある", en: "Sometimes", ko: "가끔 겪음" },
    "很少遇到": { ja: "ほとんどない", en: "Rarely", ko: "드물게 겪음" },
    "从未遇到": { ja: "一度もない", en: "Never", ko: "전혀 없음" },
    "你是否需要一款在没有网络的情况下，也能正常发送消息的聊天工具？": { ja: "ネットがない状況でも正常にメッセージを送れるチャットツールは必要ですか？", en: "Do you need a chat tool that can send messages normally even without internet?", ko: "인터넷이 없어도 정상적으로 메시지를 보낼 수 있는 채팅 도구가 필요하나요?" },
    "非常需要": { ja: "とても必要", en: "Need very much", ko: "매우 필요" },
    "需要": { ja: "必要", en: "Need", ko: "필요" },
    "不太需要": { ja: "あまり必要ない", en: "Do not really need", ko: "별로 필요하지 않음" },
    "完全不需要": { ja: "まったく必要ない", en: "Do not need at all", ko: "전혀 필요하지 않음" },
    "你希望聊天工具里的AI可以操作你的手机、帮你执行功能吗？（如打开地图、设置闹钟、发送信息）": { ja: "チャットツール内のAIがスマホを操作し、地図を開く、アラームを設定する、メッセージを送るなどを実行することを望みますか？", en: "Do you want AI in a chat tool to operate your phone and perform actions such as opening maps, setting alarms, or sending messages?", ko: "채팅 도구의 AI가 지도 열기, 알람 설정, 메시지 보내기처럼 휴대폰 기능을 대신 실행하길 원하나요?" },
    "你接受AI调用你的手机的日历、定位、相册吗？": { ja: "AIがスマホのカレンダー、位置情報、写真にアクセスすることを受け入れられますか？", en: "Would you accept AI accessing your phone calendar, location, and photos?", ko: "AI가 휴대폰의 캘린더, 위치, 사진에 접근하는 것을 수용할 수 있나요?" },

    "你最看重聊天软件的哪些特质？": { ja: "チャットアプリで最も重視する特徴はどれですか？", en: "Which qualities do you value most in a chat app?", ko: "채팅 앱에서 가장 중요하게 보는 특성은 무엇인가요?" },
    "隐私安全": { ja: "プライバシーと安全性", en: "Privacy and security", ko: "개인정보와 보안" },
    "操作简单": { ja: "操作が簡単", en: "Easy to use", ko: "간단한 조작" },
    "高效率": { ja: "効率が高い", en: "High efficiency", ko: "높은 효율" },
    "趣味、表情、背景": { ja: "楽しさ、絵文字、背景", en: "Fun, emojis, and backgrounds", ko: "재미, 이모티콘, 배경" },
    "语音/视频稳定": { ja: "音声/ビデオが安定", en: "Stable voice/video", ko: "안정적인 음성/영상" },
    "文件传输方便": { ja: "ファイル転送が便利", en: "Convenient file transfer", ko: "편리한 파일 전송" },
    "AI智能辅助": { ja: "AIによるスマート支援", en: "AI smart assistance", ko: "AI 스마트 보조" },
    "如果有这款AI辅助聊天+智能助手+自动化工具，你会使用吗？": { ja: "AIチャット支援、スマートアシスタント、自動化ツールを備えた製品があれば使いますか？", en: "If there were an AI-assisted chat, smart assistant, and automation tool, would you use it?", ko: "AI 채팅 보조, 스마트 비서, 자동화 도구가 있다면 사용할 의향이 있나요?" },
    "一定会": { ja: "必ず使う", en: "Definitely would", ko: "반드시 사용" },
    "可能会": { ja: "たぶん使う", en: "Probably would", ko: "아마 사용" },
    "不确定": { ja: "分からない", en: "Not sure", ko: "잘 모르겠음" },
    "可能不会": { ja: "たぶん使わない", en: "Probably would not", ko: "아마 사용하지 않음" },
    "绝对不会": { ja: "絶対に使わない", en: "Definitely would not", ko: "절대 사용하지 않음" },
    "你最想要哪3个功能？": { ja: "最も欲しい機能を3つ選んでください。", en: "Which 3 features do you want most?", ko: "가장 원하는 기능 3가지를 선택해 주세요." },
    "AI一键回复，少打字": { ja: "AIワンタップ返信で入力を減らす", en: "AI one-tap replies with less typing", ko: "AI 원터치 답장으로 타이핑 줄이기" },
    "AI句子补全": { ja: "AI文補完", en: "AI sentence completion", ko: "AI 문장 자동 완성" },
    "自动生成表情包": { ja: "スタンプ/ミームの自動生成", en: "Automatic meme/sticker generation", ko: "짤/스티커 자동 생성" },
    "智能背景切换": { ja: "スマート背景切替", en: "Smart background switching", ko: "스마트 배경 전환" },
    "独立AI助手": { ja: "独立AIアシスタント", en: "Separate AI assistant", ko: "독립 AI 비서" },
    "记忆习惯与任务": { ja: "習慣とタスクの記憶", en: "Remember habits and tasks", ko: "습관과 작업 기억" },
    "自动查地图/地铁": { ja: "地図/地下鉄の自動検索", en: "Automatic map/train lookup", ko: "지도/지하철 자동 검색" },
    "自动设置日程/闹钟": { ja: "予定/アラームの自動設定", en: "Automatic schedule/alarm setup", ko: "일정/알람 자동 설정" },
    "离线隐私聊天": { ja: "オフラインのプライベートチャット", en: "Offline private chat", ko: "오프라인 개인 채팅" },
    "多APP消息整合": { ja: "複数アプリのメッセージ統合", en: "Multi-app message integration", ko: "여러 앱 메시지 통합" },
    "你对现在的聊天工具最大的意见是什么？": { ja: "現在のチャットツールに対する最大の不満や意見は何ですか？", en: "What is your biggest complaint about current chat tools?", ko: "현재 채팅 도구에 대한 가장 큰 의견이나 불만은 무엇인가요?" },
    "请填写你的想法": { ja: "あなたの考えを入力してください", en: "Enter your thoughts", ko: "생각을 입력해 주세요" },
    "如果出现一个新的聊天工具，你最希望它有哪些功能？": { ja: "新しいチャットツールが登場するなら、どのような機能を最も望みますか？", en: "If a new chat tool appeared, what features would you most want it to have?", ko: "새로운 채팅 도구가 나온다면 어떤 기능을 가장 원하나요?" },
    "请填写你期待的功能": { ja: "期待する機能を入力してください", en: "Enter the features you expect", ko: "기대하는 기능을 입력해 주세요" },
    "如果 AI 被引入即时通讯软件中，你最希望它帮助你完成什么？为什么？": { ja: "AIがメッセージアプリに導入されるなら、何を手伝ってほしいですか？その理由も教えてください。", en: "If AI were added to messaging software, what would you most want it to help you do, and why?", ko: "AI가 메신저 앱에 도입된다면 무엇을 가장 도와주길 바라나요? 그 이유는 무엇인가요?" },
    "请填写具体场景和原因": { ja: "具体的な場面と理由を入力してください", en: "Enter specific scenarios and reasons", ko: "구체적인 상황과 이유를 입력해 주세요" }
  };

  const academicNames = {
    "法学": { ja: "法学", en: "Law", ko: "법학" },
    "政策科学": { ja: "政策科学", en: "Policy Science", ko: "정책과학" },
    "経済学": { ja: "経済学", en: "Economics", ko: "경제학" },
    "経営学": { ja: "経営学", en: "Business Administration", ko: "경영학" },
    "産業社会学": { ja: "産業社会学", en: "Social Sciences", ko: "산업사회학" },
    "社会学": { ja: "社会学", en: "Sociology", ko: "사회학" },
    "国際関係": { ja: "国際関係", en: "International Relations", ko: "국제관계" },
    "国際関係学": { ja: "国際関係学", en: "International Relations", ko: "국제관계학" },
    "文学": { ja: "文学", en: "Letters", ko: "문학" },
    "映像": { ja: "映像", en: "Image Arts and Sciences", ko: "영상학" },
    "映像学": { ja: "映像学", en: "Image Arts and Sciences", ko: "영상학" },
    "映像メディア": { ja: "映像メディア", en: "Image Arts and Media", ko: "영상미디어" },
    "スポーツ健康科学": { ja: "スポーツ健康科学", en: "Sport and Health Science", ko: "스포츠건강과학" },
    "食マネジメント": { ja: "食マネジメント", en: "Gastronomy Management", ko: "식품매니지먼트" },
    "食マネジメント学": { ja: "食マネジメント学", en: "Gastronomy Management", ko: "식품매니지먼트" },
    "理工学": { ja: "理工学", en: "Science and Engineering", ko: "이공학" },
    "生命科学": { ja: "生命科学", en: "Life Sciences", ko: "생명과학" },
    "情報理工学": { ja: "情報理工学", en: "Information Science and Engineering", ko: "정보이공학" },
    "薬学": { ja: "薬学", en: "Pharmaceutical Sciences", ko: "약학" },
    "建築都市デザイン": { ja: "建築都市デザイン", en: "Architecture and Urban Design", ko: "건축도시디자인" },
    "建築都市デザイン学": { ja: "建築都市デザイン学", en: "Architecture and Urban Design", ko: "건축도시디자인" },
    "デザイン": { ja: "デザイン", en: "Design", ko: "디자인" },
    "デザイン学": { ja: "デザイン学", en: "Design", ko: "디자인" },
    "心理学": { ja: "心理学", en: "Psychology", ko: "심리학" },
    "公共政策": { ja: "公共政策", en: "Public Policy", ko: "공공정책" },
    "経営管理": { ja: "経営管理", en: "Management", ko: "경영관리" }
  };

  const platformNames = {
    "LINE": { ja: "LINE", en: "LINE", ko: "LINE" },
    "WeChat（微信）": { ja: "WeChat（微信）", en: "WeChat", ko: "WeChat(위챗)" },
    "WhatsApp": { ja: "WhatsApp", en: "WhatsApp", ko: "WhatsApp" },
    "Instagram（DM）": { ja: "Instagram（DM）", en: "Instagram (DM)", ko: "Instagram(DM)" },
    "Snapchat": { ja: "Snapchat", en: "Snapchat", ko: "Snapchat" },
    "Discord": { ja: "Discord", en: "Discord", ko: "Discord" },
    "Telegram": { ja: "Telegram", en: "Telegram", ko: "Telegram" },
    "iMessage（苹果短信）": { ja: "iMessage（Appleメッセージ）", en: "iMessage (Apple Messages)", ko: "iMessage(Apple 메시지)" },
    "X (Twitter)": { ja: "X (Twitter)", en: "X (Twitter)", ko: "X (Twitter)" }
  };

  function translateAcademic(source, lang) {
    if (lang === "zh") return source;
    if (source === "その他") return dict["その他"][lang];
    const entries = Object.keys(academicNames).sort((a, b) => b.length - a.length);
    for (const key of entries) {
      if (source === `${key}研究科博士課程`) {
        const base = academicNames[key][lang];
        if (lang === "ja") return `${base}研究科博士課程`;
        if (lang === "en") return `Doctoral Program, Graduate School of ${base}`;
        return `${base}연구과 박사과정`;
      }
      if (source === `${key}研究科`) {
        const base = academicNames[key][lang];
        if (lang === "ja") return `${base}研究科`;
        if (lang === "en") return `Graduate School of ${base}`;
        return `${base}연구과`;
      }
      if (source === `${key}部`) {
        const base = academicNames[key][lang];
        if (lang === "ja") return `${base}部`;
        if (lang === "en") return `College of ${base}`;
        return `${base}학부`;
      }
    }
    return null;
  }

  function platformLabel(source, lang) {
    if (lang === "zh") return source;
    return platformNames[source]?.[lang] || source;
  }

  function platformSection(source, lang) {
    const match = source.match(/^三、各平台专属问题：使用【(.+)】请回答$/);
    if (!match) return null;
    const platform = platformLabel(match[1], lang);
    if (lang === "ja") return `三、プラットフォーム別質問：【${platform}】を利用している方`;
    if (lang === "en") return `3. Platform-specific Questions: ${platform} Users`;
    if (lang === "ko") return `3. 플랫폼별 질문: 【${platform}】 사용자`;
    return source;
  }

  function text(source, lang = "zh") {
    if (!source) return "";
    if (lang === "zh") return source;
    const section = platformSection(source, lang);
    if (section) return section;
    const academic = translateAcademic(source, lang);
    if (academic) return academic;
    return dict[source]?.[lang] || platformLabel(source, lang);
  }

  function uiText(key, lang = "zh", vars = {}) {
    let value = ui[key]?.[lang] || ui[key]?.zh || key;
    for (const [name, replacement] of Object.entries(vars)) {
      value = value.replaceAll(`{${name}}`, replacement);
    }
    return value;
  }

  function languageFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const candidate = params.get("lang");
    if (languages.some(item => item.code === candidate)) return candidate;
    return localStorage.getItem("surveyLanguage") || "zh";
  }

  return { languages, text, uiText, languageFromUrl, platformLabel };
})();

if (typeof window !== "undefined") {
  window.SurveyI18n = SurveyI18n;
}

if (typeof module !== "undefined") {
  module.exports = SurveyI18n;
}
