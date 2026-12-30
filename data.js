/* KaiQuest Official Website v2.1 — Visual-First Bilingual Data & Universe Catalog */
(function () {
  "use strict";

  window.KAIQUEST_DATA = {
    meta: {
      brand: "KaiQuest",
      version: "v2.7.0",
      defaultLang: "zh-Hant-TW",
      // 上架後填入正式 App ID（數字字串）即自動啟用下載/兌換跳轉；空字串 = 即將上架狀態
      appStoreIds: { kaispeak: "", kaidance: "" },
      redeemAppId: "",
      // 候補名單直接收集端點（Cloudflare Worker，不開郵件 App）
      waitlistEndpoint: "https://kaiquest-preview.honga-ggai.workers.dev/api/waitlist",
      appleRedeemBase: "https://apps.apple.com/redeem?ctx=offercodes"
    },

    i18n: {
      "zh-Hant-TW": {
        "pageTitle.home": "KaiQuest 奇妙星宇宙 — KaiSpeak × KaiDance 兒童 AI 學習與律動 App 官網",
        "pageTitle.redeem": "KaiQuest 優惠碼兌換中心 — /redeem",
        "pageTitle.posters": "KaiQuest Wave 1 官方視覺海報展 — KaiSpeak × KaiDance",
        "pageTitle.tutorials": "KaiQuest 操作教學中心 — KaiDance × KaiSpeak 實機導覽短片",
        "brand.name": "KaiQuest 奇妙星宇宙",
        "brand.masterSlogan": "讓孩子開口說、盡情跳、自由畫、快樂彈、勇敢問",
        "brand.valueSubhead": "3–10 歲的 AI 親子學習 App，KaiSpeak＋KaiDance 即將上架。先留下 Email 加入候補，上架第一時間通知你，現在不收費。",

        "nav.apps": "Wave 1 雙星",
        "nav.universe": "即將登場",
        "nav.pricing": "Family Pass",
        "nav.tutorials": "操作教學",
        "nav.posters": "官方海報",
        "nav.redeem": "優惠碼兌換",
        "nav.download": "即將上架",

        "badges.actual": "實際畫面",
        "badges.actualAnim": "實際動畫",
        "badges.actualAudio": "實際原聲",
        "badges.simulated": "模擬生成",
        "badges.familySim": "模擬生成｜親子使用情境示意",
        "badges.drawStudioSim": "模擬生成｜裝置使用情境示意",
        "badges.pianoSensingSim": "模擬生成｜親子彈琴即時感應示意",
        "badges.futureSim": "模擬生成｜示意畫面・實際畫面以未來開發完成為準",
        "badges.previewOnly": "示意畫面｜實際畫面以最終開發完成為準",
        "badges.previewPiano": "示意畫面｜全新介面開發中・實際畫面以最終開發完成為準",

        "hero.eyebrow": "AI 賦能・即將登場 · 為 3–10 歲孩子設計",
        "hero.ctaDownload": "即將上架・加入候補名單",
        "hero.ctaPlans": "查看 Family Pass",
        "hero.trust1": "🎤 開口說英文",
        "hero.trust2": "💃 全家一起跳",
        "hero.trust3": "🎁 上架後 7 天免費試用",
        "hero.brandIntroBtn": "5 秒品牌花瓣開場",
        "portal.title": "KaiQuest 五瓣奇妙星宇宙",
        "portal.subtitle": "每片花瓣都是一扇探索任意門 — 點選任一花瓣預覽並直達 App",
        "portal.replay": "↺ 重播花瓣綻放",
        "portal.tabFlower": "🌸 互動花瓣任意門",
        "portal.tabVideo": "🎬 5 秒官方開場影片",
        "portal.enter": "前往探索 →",
        "hero.danceSub": "3 歲+ 親子同樂 · AR 彩線挑戰 × 40 首品格舞曲",
        "hero.speakSub": "4–10 歲 · AI 生活對話 × 發音評測",
        "hero.drawSub": "Coming Next · 拍照轉線圖 × 擬真畫筆 AI 畫室",

        "apps.sectionTitle": "動靜雙修，打開 iPad 就能玩的 AI 雙星",
        "apps.sectionSubtitle": "看實景畫面、聽真人原聲。Wave 1 雙星即將上架，先加入候補名單。",

        "kaispeak.ageBadge": "4–10 歲 · 小小孩爸媽陪、大孩子自己練",
        "kaispeak.tagline": "把每天真實生活，變成孩子的英語冒險島",
        "kaispeak.tabScreen": "📱 App 實景畫面",
        "kaispeak.tabMap": "🗺️ 五大冒險島地圖",
        "kaispeak.p1Title": "AI 實境生活對話生成",
        "kaispeak.p1Desc": "日常行程秒變 Mom / Dad / 爺奶 / Kai 全家英文對話",
        "kaispeak.p2Title": "AI 發音評測 × 三階智慧複習",
        "kaispeak.p2Desc": "即時打分，自動分流新詞／易錯高頻加強／熟練喚醒",
        "kaispeak.p3Title": "五大互動闖關島嶼",
        "kaispeak.p3Desc": "隕石擊墜、台北 101、巨獸連擊、糖果迷宮與海皇口語面試",
        "kaispeak.samplerTitle": "一鍵試聽真人原聲發音",
        "kaispeak.playBtn": "試聽原聲",
        "kaispeak.stopBtn": "停止",
        "kaispeak.downloadBtn": "KaiSpeak 即將上架",
        "kaispeak.freeNote": "第 1 島完整免費 ＋ 3 張終身 AI 魔法體驗券",

        "kaidance.ageBadge": "3 歲+ · 親子同樂 AR 體感律動",
        "kaidance.tagline": "打開鏡頭秒變 AR 發光火柴人，邊放電邊學好品格",
        "kaidance.tabAr": "⚡ AR 彩線挑戰對比",
        "kaidance.tabSquad": "🎬 Kai 戰隊引導動畫",
        "kaidance.tabLobby": "🪐 3D 星球畫面",
        "kaidance.squadHint": "👇 點選任一位 Kai 戰隊小隊長，立即播放專屬 3D 舞蹈引導動畫",
        "kaidance.p1Title": "AR 挑戰模式（彩線掉落 × 頭/手/腳得分）",
        "kaidance.p1Desc": "一個人跳也行，全家一起跳更熱鬧——鏡頭自動認得最多 5 個人，幫每個人計分。超過 5 人也能一起跳，只是第 6 位之後不會被辨識計分，輪流上場最好玩。",
        "kaidance.p2Title": "40 首品格英文舞曲 ＋ 黑膠純聽模式",
        "kaidance.p2Desc": "4 大星球 120 BPM 教師語音引導，不開鏡頭也能聽",
        "kaidance.p3Title": "5 人 Kai 舞蹈戰隊 3D 領舞",
        "kaidance.p3Desc": "Kai / Jessie / Tim / Mina / MiMi ＋ 9 款 AR 萌趣頭飾",
        "kaidance.beforeLabel": "真實客廳（實際畫面）",
        "kaidance.afterLabel": "AR 火柴人 × 彩線挑戰（模擬生成）",
        "kaidance.sliderHint": "拖曳對比真實畫面 → AR 彩線挑戰",
        "kaidance.playMusic": "試聽 15 秒",
        "kaidance.pauseMusic": "暫停",
        "kaidance.downloadBtn": "KaiDance 即將上架",
        "kaidance.freeNote": "免費含 2 首全曲（Kai & Jessie）＋ 38 首 30 秒試聽",

        "universe.eyebrow": "INCLUDED IN FAMILY PASS",
        "universe.title": "即將登場 × 未來探索宇宙",
        "universe.subtitle": "現在加入 KaiQuest Family Pass，未來新 App 上架免加價自動解鎖！",
        "universe.includedBadge": "Family Pass 免加價解鎖",
        "universe.drawTag": "Coming Next: KaiDraw 🎨",
        "universe.drawTitle": "KaiDraw AI 創意畫室",
        "universe.drawAge": "3 歲+ 自由塗鴉 · 拍照轉線圖 × 擬真畫筆 × AI 著色",
        "universe.drawP1": "📸 拍照秒轉著色線圖",
        "universe.drawP2": "🖌️ 多款擬真畫筆觸感",
        "universe.drawP3": "✨ AI 優化線圖／著色 × 2 秒動畫",
        "universe.pianoTag": "即將登場 #2 · KaiPiano 🎹",
        "universe.pianoTitle": "KaiPiano 鋼琴大冒險",
        "universe.pianoAge": "4 歲+ 快樂彈琴 · 三重音高辨識 × 動態樂譜",
        "universe.pianoP1": "🎤 真鋼琴／MIDI／觸控三合一",
        "universe.pianoP2": "🎼 即時音階發光階梯",
        "universe.pianoP3": "🦊 4 歲+ 分齡啟蒙",
        "universe.futureHeading": "Wave 2–3 持續擴張的五大天分宇宙",

        "safety.title": "嚴守 Apple Kids Guideline 1.3 家長安全防護盾",

        "paywall.eyebrow": "透明定價 · 隨時可取消",
        "paywall.headline": "一個 Family Pass，解鎖全宇宙",
        "paywall.subheadline": "單品訂閱或超值全家桶年費，上架後 7 天免費試用，隨時可取消。現在加入候補不收費。",
        "paywall.currencyTw": "台灣 (NT$)",
        "paywall.currencyUs": "北美 / 全球 (USD $)",
        "paywall.freeBannerTitle": "Free 免費永久體驗版（NT$0 / $0）",
        "paywall.freeBannerDesc": "KaiSpeak 第 1 島＋3 張 AI 券 ｜ KaiDance 2 首全曲＋38 首 30 秒試聽",
        "paywall.timelineTitle": "透明 3 步驟・上架後 7 天免費試用承諾",
        "paywall.footer": "上架後 7 天免費試用 · 隨時於 Apple ID 一鍵取消",

        "kaidraw.shortTag": "Coming Next: KaiDraw 🎨",
        "kaidraw.teaserFull": "拍照秒轉著色線圖＋多款擬真畫筆觸感＋AI 優化線圖與智能著色＋2 秒塗鴉動畫，Family Pass 會員免加價解鎖。",

        "redeemBanner.title": "已有早鳥碼、親子 KOL 專屬碼或校園碼？",
        "redeemBanner.desc": "前往 /redeem 立即生成 Apple App Store 優惠碼深度連結與 QR Code。",
        "redeemBanner.cta": "前往優惠碼兌換 (/redeem) ↗",

        "redeem.title": "KaiQuest 優惠碼兌換中心",
        "redeem.subtitle": "輸入您收到的優惠碼，生成 Apple App Store 兌換連結與 QR Code。折扣內容以 App Store 顯示為準。",
        "redeem.placeholder": "輸入優惠碼",
        "redeem.applyBtn": "套用優惠碼",
        "redeem.notice": "App Store 正式上架後啟用兌換（目前為連結預覽）",
        "redeem.genericBenefit": "輸入優惠碼後，折扣內容以 App Store 顯示為準。",
        "redeem.invalidError": "請輸入有效的英數字優惠碼（限大寫英數字 A–Z、0–9，最多 12 碼）。",
        "redeem.appleLinkLabel": "Apple App Store Offer Code 深度連結",
        "redeem.ctaBtn": "前往 Apple StoreKit 兌換（需家長門禁）",
        "redeem.qrCaption": "App Store 正式上架後，掃描 QR Code 開啟兌換視窗。",
        "redeem.stepPrefix": "步驟 ",

        "posters.title": "KaiQuest Wave 1 官方海報精選展",
        "posters.subtitle": "完整收錄 KaiSpeak 與 KaiDance 雙語官方海報，每張皆透明標註實際畫面與模擬生成元素。",
        "posters.filterAll": "全部海報",
        "posters.ratioAll": "全部尺寸",
        "posters.ratio16x9": "16:9 橫式",
        "posters.ratio9x16": "9:16 直式",
        "posters.viewFull": "放大檢視",
        "posters.downloadJpg": "下載高解析 JPG",
        "posters.ctaTitle": "喜歡 KaiQuest Wave 1 雙星嗎？",
        "posters.ctaDesc": "回到官網試聽真人母語發音、體驗 AR 彩線挑戰對比，並享 Family Pass 7 天免費試用。",
        "posters.ctaHome": "回到雙星官網 ↗",

        "downloadModal.title": "KaiQuest Wave 1 雙星 App 即將上架",
        "downloadModal.subtitle": "正在 App Store 審核中，上架後即可免費體驗免費島嶼與完整舞曲。先加入候補名單，上架第一時間通知你。",
        "downloadModal.speakDesc": "4–10 歲 · AI 生活對話、發音評測與五大冒險島",
        "downloadModal.danceDesc": "3 歲+ · AR 火柴人彩線挑戰與 40 首品格舞曲",
        "downloadModal.storeBtn": "加入候補名單（需家長門禁）",
        "download.navLaunched": "免費下載",
        "download.heroLaunched": "App Store 免費下載",
        "download.speakLaunched": "免費下載 KaiSpeak",
        "download.danceLaunched": "免費下載 KaiDance",
        "download.modalTitleLaunched": "免費下載 KaiQuest Wave 1 雙星 App",
        "download.modalSubtitleLaunched": "免費下載免綁卡，即可體驗免費島嶼與完整舞曲",
        "download.storeBtnLaunched": "前往 App Store（需家長門禁）",
        "download.comingSoonTitle": "即將上架，先加入候補名單",
        "download.comingSoonDesc": "App 正在 App Store 審核中，還沒有下載頁面。留下 Email，上架第一時間通知你，不用一直回來查看。",
        "download.planComingSoonDesc": "訂閱在 App 內完成，App 正在 App Store 審核中。留下 Email，上架第一時間通知你，創始鎖價一樣保留。",
        "download.waitlistPlaceholder": "家長 Email",
        "download.waitlistBtn": "加入候補名單",
        "download.waitlistNote": "填好 Email 按下加入就完成，不用開郵件 App。",
        "download.waitlistInvalid": "請輸入正確的 Email 格式。",
        "download.waitlistNoMailbox": "候補名單信箱設定中，先追蹤 KaiQuest 社群，上架消息會第一時間發布：",
        "download.waitlistMailOpened": "加入成功！上架第一時間通知你。",
        "download.waitlistSending": "正在加入候補名單…",
        "download.waitlistDuplicate": "這個 Email 已經在候補名單裡了。",
        "download.waitlistFail": "送出失敗，請稍後再試一次。",
        "download.storeLinkLabel": "App Store 連結（點按開啟）",
        "download.qrCaption": "用 iPhone / iPad 掃描 QR Code，直接開啟 App Store 下載頁。",
        "redeem.nextStepPreLaunch": "下一步：App 正式上架後，用同一個優惠碼回到本頁（或 App 內）兌換即可。請先保留這組優惠碼，不要公開分享。",
        "redeem.keepCode": "優惠碼已記錄在畫面上，正式上架後啟用兌換。請保留這組碼，不要公開分享。",
        "downloadModal.close": "關閉",

        "gate.title": "家長安全門禁（Parental Gate）",
        "gate.subtitle": "依 Apple 兒童分類合規規範（Guideline 1.3），前往商店、訂閱與優惠碼兌換需由家長確認",
        "gate.promptPrefix": "請計算下方乘積以確認您是家長：",
        "gate.placeholder": "輸入數字答案",
        "gate.submit": "確認並繼續",
        "gate.cancel": "取消返回",
        "gate.error": "答案不正確，請重新計算後再試一次。",
        "gate.unlockedMsg": "家長安全門禁已通過！已解鎖操作：",

        "roadmap.eyebrow": "FIVE-PETAL UNIVERSE MAP",
        "roadmap.title": "KaiQuest 全系列探索總表與能力導引",
        "roadmap.subtitle": "對應品牌五瓣天分花星，一眼看懂每款 App 培養的孩子核心能力，點擊即可直達介紹。",
        "roadmap.fpBanner": "🌟 一個 Family Pass 全家桶，現有與未來全系列上線皆自動免費解鎖",
        "roadmap.fpBtn": "查看 Family Pass ↗",
        "radar.title": "五瓣美麗人生 × 五維核心能力雷達花圖",
        "radar.hint": "點選花瓣或能力軸，立即探索該領域的實際畫面與培養亮點",
        "radar.jumpBtn": "前往體驗區塊 →",
        "pricingViz.chartTitle": "📊 年度花費與省錢幅度視覺對比",
        "pricingViz.chartSub": "一次看懂為何 85% 家庭直接選擇 Family Pass 全家桶",
        "pricingViz.calcTitle": "⚡ 3 秒找出最適合我們家的方案",
        "pricingViz.qKids": "家裡有幾位孩子會玩？",
        "pricingViz.qApps": "想讓孩子體驗幾款 App？",
        "pricingViz.k1": "👶 1 位孩子",
        "pricingViz.k2": "👧👦 2+ 位孩子",
        "pricingViz.a1": "📱 先玩 1 款",
        "pricingViz.aAll": "🌸 全系列 7 款宇宙",
        "pricingViz.colFeature": "權益項目",
        "pricingViz.colMonthly": "單品月費",
        "pricingViz.colAnnual": "單品年費",
        "pricingViz.colFamily": "Family Pass",
        "pricingViz.rowApps": "解鎖 App 數量",
        "pricingViz.rowKids": "孩子獨立檔案",
        "pricingViz.rowFuture": "未來新 App 免費解鎖",
        "pricingViz.rowTrial": "7 天免費試用",
        "tutStrip.speakTitle": "▶ 觀看 KaiSpeak 操作教學短片（9 支 iPad 直式實機導覽）",
        "tutStrip.speakAll": "查看全部 9 支教學 →",
        "tutStrip.speakP1": "▶ 學員打卡",
        "tutStrip.speakP2": "▶ AI 情境→動態字庫",
        "tutStrip.speakP3": "▶ 5 大冒險島",
        "tutStrip.speakP4": "▶ 榮譽殿堂",
        "tutStrip.danceTitle": "▶ 觀看 KaiDance 操作教學短片（iPad / iPhone 實機導覽）",
        "tutStrip.danceAll": "查看全部 4 支教學 →",
        "tutStrip.danceP1": "▶ 4 大星球",
        "tutStrip.danceP2": "▶ ⚡ 挑戰模式",
        "tutStrip.danceP3": "▶ 5 人戰隊＋排行榜",
        "tutStrip.danceP4": "▶ 黑膠雙語歌詞",
        "tutorials.eyebrow": "INTERACTIVE STEP-BY-STEP GUIDES",
        "tutorials.title": "KaiQuest 操作教學中心",
        "tutorials.subtitle": "涵蓋 KaiDance（iPad / iPhone 雙版本 16:9）、KaiSpeak（iPad 直式 3:4 全貌導覽），以及即將登場的 KaiDraw 與 KaiPiano 教學預告。",
        "tutorials.filterAll": "全部教學",
        "tutorials.filterDance": "🕺 KaiDance 動感星球",
        "tutorials.filterSpeak": "🎙️ KaiSpeak 口說冒險",
        "tutorials.filterDraw": "🎨 KaiDraw AI 畫室 (即將登場)",
        "tutorials.filterPiano": "🎹 KaiPiano 鋼琴冒險 (即將登場)",
        "tutorials.deviceIpad": "📱 iPad 平板版",
        "tutorials.deviceIphone": "📱 iPhone 手機版",
        "tutorials.speakDevicePill": "iPad 直式版 (3:4)",
        "tutorials.subAll": "全部 KaiSpeak (9)",
        "tutorials.subCore": "核心與 AI 動態字庫 (3)",
        "tutorials.subIslands": "五大冒險島 (5)",
        "tutorials.subHonor": "榮譽殿堂 (1)",
        "tutorials.danceHeading": "🕺 KaiDance 奇妙星律動（iPad / iPhone 雙裝置實機導覽）",
        "tutorials.speakCoreHeading": "🎙️ KaiSpeak 核心成長閉環：打卡 × AI 情境 × 動態成長字庫 (3)",
        "tutorials.speakIslandsHeading": "🏝️ KaiSpeak 五大互動英語冒險島實機玩法 (5)",
        "tutorials.speakHonorHeading": "🏆 KaiSpeak 榮譽殿堂與獎盃收集 (1)",
        "tutorials.drawHeading": "🎨 KaiDraw AI 創意畫室（教學預告 · 即將登場）",
        "tutorials.pianoHeading": "🎹 KaiPiano 鋼琴大冒險（教學預告 · 即將登場）",
        "tutorials.comingSoonBadge": "即將上線 · Coming Soon",
        "tutorials.stepsTitle": "本支影片操作重點",
        "tutorials.prevEp": "← 上一支教學",
        "tutorials.nextEp": "下一支教學 →",
        "footer.rights": "KaiQuest 奇妙星宇宙 · 官方網站 v2.7 · Apple Kids Category (Guideline 1.3)",
        "footer.privacyLink": "隱私與家長安全說明"
      },

      "en-US": {
        "pageTitle.home": "KaiQuest Universe — KaiSpeak × KaiDance Kids AI Learning & Dance Apps",
        "pageTitle.redeem": "KaiQuest /redeem — Offer Code Redemption",
        "pageTitle.posters": "KaiQuest Wave 1 Official Poster Gallery — KaiSpeak × KaiDance",
        "pageTitle.tutorials": "KaiQuest Video Tutorials — KaiDance × KaiSpeak Step-by-Step Guides",
        "brand.name": "KaiQuest Universe",
        "brand.masterSlogan": "Speak, Dance, Draw, Play & Ask — AI for Growing Kids",
        "brand.valueSubhead": "AI learning apps for ages 3–10. KaiSpeak + KaiDance are coming soon — leave your email to join the waitlist, free for now.",

        "nav.apps": "Wave 1 Apps",
        "nav.universe": "Coming Next",
        "nav.pricing": "Family Pass",
        "nav.tutorials": "Tutorials",
        "nav.posters": "Posters",
        "nav.redeem": "Redeem Code",
        "nav.download": "Coming Soon",

        "badges.actual": "Actual App Screen",
        "badges.actualAnim": "Actual App Animation",
        "badges.actualAudio": "Actual App Audio",
        "badges.simulated": "Concept Preview",
        "badges.familySim": "Simulated · Family Play Scene",
        "badges.drawStudioSim": "Simulated · iPad Studio Scene",
        "badges.pianoSensingSim": "Simulated · Real-Time Piano Play Scene",
        "badges.futureSim": "Simulated Preview · Final UI subject to future development",
        "badges.previewOnly": "Preview Only · Final UI subject to release",
        "badges.previewPiano": "Preview Only · New UI in dev · Final UI subject to release",

        "hero.eyebrow": "AI-Powered · Coming Soon · Ages 3–10",
        "hero.ctaDownload": "Coming Soon · Join Waitlist",
        "hero.ctaPlans": "View Family Pass",
        "hero.trust1": "🎤 Speak English",
        "hero.trust2": "💃 Dance Together",
        "hero.trust3": "🎁 7-Day Free Trial After Launch",
        "hero.brandIntroBtn": "5s Brand Bloom Intro",
        "portal.title": "KaiQuest Five-Petal Universe",
        "portal.subtitle": "Each petal is a portal to a Kai app — tap any petal to preview & jump in",
        "portal.replay": "↺ Replay Bloom",
        "portal.tabFlower": "🌸 5-Petal Portal",
        "portal.tabVideo": "🎬 5s Official Video",
        "portal.enter": "Explore →",
        "hero.danceSub": "Ages 3+ · AR Challenge × 40 Songs",
        "hero.speakSub": "Ages 4–10 · AI Dialogues × Speech Scoring",
        "hero.drawSub": "Coming Next · Photo-to-Line-Art & AI Studio",

        "apps.sectionTitle": "Two AI Growth Apps Kids Love—Ready on iPad & iPhone",
        "apps.sectionSubtitle": "See real app screens and hear authentic audio. Wave 1 apps are coming soon — join the waitlist.",

        "kaispeak.ageBadge": "Ages 4–10 · Parent-assisted to independent",
        "kaispeak.tagline": "Turn everyday family moments into playful English quests",
        "kaispeak.tabScreen": "📱 Live App Screen",
        "kaispeak.tabMap": "🗺️ 5 Quest Islands",
        "kaispeak.p1Title": "AI Real-Life Dialogue Generator",
        "kaispeak.p1Desc": "Daily outings become Mom, Dad, Grandparents & Kai English scenes",
        "kaispeak.p2Title": "AI Pronunciation × Smart Review Loop",
        "kaispeak.p2Desc": "Real speech scoring routes words into New, Tricky & Mastered",
        "kaispeak.p3Title": "5 Interactive Voice Quest Islands",
        "kaispeak.p3Desc": "Meteors, Skyscrapers, Dragons, Candy Maze & Atlantis 5D Interview",
        "kaispeak.samplerTitle": "1-Click Native Pronunciation Sampler",
        "kaispeak.playBtn": "Play Native Audio",
        "kaispeak.stopBtn": "Stop",
        "kaispeak.downloadBtn": "KaiSpeak Coming Soon",
        "kaispeak.freeNote": "Island 1 100% free + 3 lifetime AI Magic Passes",

        "kaidance.ageBadge": "Ages 3+ · Family AR Motion Dance",
        "kaidance.tagline": "Transform into an AR Glowing Stickman & dance to 40 songs",
        "kaidance.tabAr": "⚡ AR Challenge Before/After",
        "kaidance.tabSquad": "🎬 Kai Squad Guide Animation",
        "kaidance.tabLobby": "🪐 3D Planet Lobby",
        "kaidance.squadHint": "👇 Tap any Kai Dance Squad captain to play their 3D guide animation",
        "kaidance.p1Title": "AR Challenge Mode (Falling Neon Lines × Head/Hand/Foot)",
        "kaidance.p1Desc": "Dance solo or together — the camera recognises up to 5 people and scores each one. More can join in; the 6th person onward just won't be scored, so take turns.",
        "kaidance.p2Title": "40 Character-Building Songs + Vinyl Mode",
        "kaidance.p2Desc": "4 themed planets with 120 BPM voice cues + screen-off vinyl audio",
        "kaidance.p3Title": "5-Kid Kai Dance Squad Captains",
        "kaidance.p3Desc": "Kai, Jessie, Tim, Mina & MiMi + 9 playful AR animal headpieces",
        "kaidance.beforeLabel": "Real Living Room (Actual)",
        "kaidance.afterLabel": "AR Stickman Challenge (Simulated)",
        "kaidance.sliderHint": "Drag to compare real room vs. AR Falling-Line Challenge",
        "kaidance.playMusic": "Play 15s Clip",
        "kaidance.pauseMusic": "Pause",
        "kaidance.downloadBtn": "KaiDance Coming Soon",
        "kaidance.freeNote": "2 full free songs (Kai & Jessie) + 38 × 30s previews",

        "universe.eyebrow": "INCLUDED IN FAMILY PASS",
        "universe.title": "Coming Next & The Expanding KaiQuest Universe",
        "universe.subtitle": "Join KaiQuest Family Pass today—future Kai apps unlock automatically at no extra cost!",
        "universe.includedBadge": "Included with Family Pass",
        "universe.drawTag": "Coming Next: KaiDraw 🎨",
        "universe.drawTitle": "KaiDraw AI Art Studio",
        "universe.drawAge": "Ages 3+ · Photo-to-Line-Art & Realistic Brushes",
        "universe.drawP1": "📸 Photo-to-Line-Art",
        "universe.drawP2": "🖌️ Realistic Brushes & Tactile Strokes",
        "universe.drawP3": "✨ AI Line/Coloring & 2s Doodle Animation",
        "universe.pianoTag": "Coming Next #2 · KaiPiano 🎹",
        "universe.pianoTitle": "KaiPiano Adventure",
        "universe.pianoAge": "Ages 4+ · Triple Pitch Detection & Dynamic Staff",
        "universe.pianoP1": "🎤 Acoustic / MIDI / Touch",
        "universe.pianoP2": "🎼 Glowing Scale Ladder",
        "universe.pianoP3": "🦊 Ages 4+ Guided Path",
        "universe.futureHeading": "Wave 2–3 Expanding 5-Talent Universe",

        "safety.title": "Parent Trust Shield · Apple Kids Guideline 1.3",

        "paywall.eyebrow": "TRANSPARENT PRICING · CANCEL ANYTIME",
        "paywall.headline": "One Family Pass. Every KaiQuest World.",
        "paywall.subheadline": "Pick a single app or unlock the entire universe — 7-day free trial, cancel anytime.",
        "paywall.currencyTw": "Taiwan (NT$)",
        "paywall.currencyUs": "US / Global (USD $)",
        "paywall.freeBannerTitle": "Free Forever Starter Tier ($0 / NT$0)",
        "paywall.freeBannerDesc": "KaiSpeak Island 1 + 3 AI Passes | KaiDance 2 full songs + 38 × 30s previews",
        "paywall.timelineTitle": "Transparent 3-Step 7-Day Free Trial",
        "paywall.footer": "7-Day Free Trial · Cancel in 1 tap via Apple ID",

        "kaidraw.shortTag": "Coming Next: KaiDraw 🎨",
        "kaidraw.teaserFull": "Photo-to-Line-Art, realistic brushes & tactile strokes, AI line refinement & smart coloring, and 2-second doodle animation—included with KaiQuest Family Pass.",

        "redeemBanner.title": "Have an Early-Bird, Creator Partner, or School Promo Code?",
        "redeemBanner.desc": "Visit /redeem to generate your Apple App Store Offer Code deep link & QR code.",
        "redeemBanner.cta": "Go to /redeem Center ↗",

        "redeem.title": "KaiQuest Offer Code Redemption",
        "redeem.subtitle": "Enter the offer code you received to generate your Apple App Store redemption link & QR code. Discount details are shown by the App Store.",
        "redeem.placeholder": "Enter offer code",
        "redeem.applyBtn": "Apply Promo Code",
        "redeem.notice": "Redemption activates after App Store launch (link preview for now)",
        "redeem.genericBenefit": "After entering your code, discount details are shown by the App Store.",
        "redeem.invalidError": "Please enter a valid uppercase alphanumeric code (A–Z, 0–9, max 12 characters).",
        "redeem.appleLinkLabel": "Apple App Store Offer Deep Link",
        "redeem.ctaBtn": "Open Apple StoreKit Redeem (Parental Gate)",
        "redeem.qrCaption": "After App Store launch, scan the QR code to open redemption.",
        "redeem.stepPrefix": "Step ",

        "posters.title": "KaiQuest Wave 1 Official Poster Gallery",
        "posters.subtitle": "Explore official bilingual launch posters for KaiSpeak and KaiDance with transparent asset badges.",
        "posters.filterAll": "All Posters",
        "posters.ratioAll": "All Formats",
        "posters.ratio16x9": "16:9 Landscape",
        "posters.ratio9x16": "9:16 Vertical",
        "posters.viewFull": "Zoom View",
        "posters.downloadJpg": "Download HD JPG",
        "posters.ctaTitle": "Ready to try KaiSpeak & KaiDance?",
        "posters.ctaDesc": "Return to the homepage for native audio samples, AR Challenge previews, and a 7-day Family Pass trial.",
        "posters.ctaHome": "Back to Homepage ↗",

        "downloadModal.title": "KaiQuest Wave 1 Apps Coming Soon",
        "downloadModal.subtitle": "In App Store review now. Join the waitlist and we will notify you at launch.",
        "downloadModal.speakDesc": "Ages 4–10 · AI dialogues, pronunciation scoring & 5 islands",
        "downloadModal.danceDesc": "Ages 3+ · AR Stickman falling-line challenge & 40 songs",
        "downloadModal.storeBtn": "Join Waitlist (Parental Gate)",
        "download.navLaunched": "Download Free",
        "download.heroLaunched": "Download Free on App Store",
        "download.speakLaunched": "Download KaiSpeak Free",
        "download.danceLaunched": "Download KaiDance Free",
        "download.modalTitleLaunched": "Download KaiQuest Wave 1 Apps Free",
        "download.modalSubtitleLaunched": "Start free with zero credit card required",
        "download.storeBtnLaunched": "Open App Store (Parental Gate)",
        "download.comingSoonTitle": "Coming soon — join the waitlist",
        "download.comingSoonDesc": "The app is in App Store review and has no download page yet. Leave your email and we will notify you at launch.",
        "download.planComingSoonDesc": "Subscriptions happen inside the app, which is in App Store review. Leave your email for launch notice; the founder rate stays reserved.",
        "download.waitlistPlaceholder": "Parent email",
        "download.waitlistBtn": "Join Waitlist",
        "download.waitlistNote": "Enter your email and tap join — no mail app needed.",
        "download.waitlistInvalid": "Please enter a valid email address.",
        "download.waitlistNoMailbox": "Waitlist mailbox is being set up. Follow KaiQuest on social media for the launch announcement:",
        "download.waitlistMailOpened": "You are on the waitlist! We will notify you at launch.",
        "download.waitlistSending": "Joining the waitlist…",
        "download.waitlistDuplicate": "This email is already on the waitlist.",
        "download.waitlistFail": "Could not submit. Please try again later.",
        "download.storeLinkLabel": "App Store link (tap to open)",
        "download.qrCaption": "Scan with iPhone / iPad to open the App Store download page.",
        "redeem.nextStepPreLaunch": "Next step: after launch, redeem this same code here or in the app. Keep the code private.",
        "redeem.keepCode": "Your code is shown above; redemption activates at launch. Keep it private.",
        "downloadModal.close": "Close",

        "gate.title": "Parental Gate",
        "gate.subtitle": "Required by Apple Kids Category (Guideline 1.3) before store links, subscriptions, or code redemption",
        "gate.promptPrefix": "Please solve this multiplication to verify you are an adult:",
        "gate.placeholder": "Enter numeric answer",
        "gate.submit": "Verify & Continue",
        "gate.cancel": "Cancel",
        "gate.error": "Incorrect answer. Please try again.",
        "gate.unlockedMsg": "Parental Gate verified! Unlocked action:",

        "roadmap.eyebrow": "FIVE-PETAL UNIVERSE MAP",
        "roadmap.title": "KaiQuest Universe Capability & Roadmap Guide",
        "roadmap.subtitle": "Mapped to our 5 Fixed Talent Domains — see the core skill each app builds and tap any app to jump straight in.",
        "roadmap.fpBanner": "🌟 One Family Pass unlocks every current & upcoming KaiQuest app automatically.",
        "roadmap.fpBtn": "View Family Pass ↗",
        "radar.title": "5-Petal Blossoming Talent Radar",
        "radar.hint": "Tap any petal or skill axis to preview real screens & child growth highlights",
        "radar.jumpBtn": "Jump to Showcase →",
        "pricingViz.chartTitle": "📊 Annual Cost & Savings Visual Comparison",
        "pricingViz.chartSub": "See why 85% of families pick Family Pass on Day 1",
        "pricingViz.calcTitle": "⚡ Find Your Best Plan in 3 Seconds",
        "pricingViz.qKids": "How many kids will play?",
        "pricingViz.qApps": "How many apps do you want?",
        "pricingViz.k1": "👶 1 Child",
        "pricingViz.k2": "👧👦 2+ Kids",
        "pricingViz.a1": "📱 1 App Only",
        "pricingViz.aAll": "🌸 Full 7-App Universe",
        "pricingViz.colFeature": "Included",
        "pricingViz.colMonthly": "Monthly",
        "pricingViz.colAnnual": "Annual",
        "pricingViz.colFamily": "Family Pass",
        "pricingViz.rowApps": "Unlocked Apps",
        "pricingViz.rowKids": "Child Profiles",
        "pricingViz.rowFuture": "Future Apps Free",
        "pricingViz.rowTrial": "7-Day Free Trial",
        "tutStrip.speakTitle": "▶ Watch KaiSpeak Video Tutorials (9 iPad Portrait Guides)",
        "tutStrip.speakAll": "View all 9 tutorials →",
        "tutStrip.speakP1": "▶ Profile & Check-in",
        "tutStrip.speakP2": "▶ AI Scenario → Living DB",
        "tutStrip.speakP3": "▶ 5 Quest Islands",
        "tutStrip.speakP4": "▶ Hall of Honor",
        "tutStrip.danceTitle": "▶ Watch KaiDance Video Tutorials (iPad / iPhone Guides)",
        "tutStrip.danceAll": "View all 4 tutorials →",
        "tutStrip.danceP1": "▶ 4 Planets",
        "tutStrip.danceP2": "▶ ⚡ Challenge Mode",
        "tutStrip.danceP3": "▶ 5-Kid Squad & Rank",
        "tutStrip.danceP4": "▶ Vinyl Bilingual Lyrics",
        "tutorials.eyebrow": "INTERACTIVE STEP-BY-STEP GUIDES",
        "tutorials.title": "KaiQuest Video Tutorial Center",
        "tutorials.subtitle": "Step-by-step walkthroughs for KaiDance (iPad & iPhone 16:9), KaiSpeak (iPad Portrait 3:4 full-view gameplay), plus upcoming KaiDraw & KaiPiano previews.",
        "tutorials.filterAll": "All Guides",
        "tutorials.filterDance": "🕺 KaiDance",
        "tutorials.filterSpeak": "🎙️ KaiSpeak",
        "tutorials.filterDraw": "🎨 KaiDraw (Coming Next)",
        "tutorials.filterPiano": "🎹 KaiPiano (Coming Next)",
        "tutorials.deviceIpad": "📱 iPad Version",
        "tutorials.deviceIphone": "📱 iPhone Version",
        "tutorials.speakDevicePill": "iPad Portrait (3:4)",
        "tutorials.subAll": "All KaiSpeak (9)",
        "tutorials.subCore": "Core & Living AI DB (3)",
        "tutorials.subIslands": "5 Quest Islands (5)",
        "tutorials.subHonor": "Hall of Honor (1)",
        "tutorials.danceHeading": "🕺 KaiDance Guides (iPad & iPhone Walkthroughs)",
        "tutorials.speakCoreHeading": "🎙️ KaiSpeak Core Growth Loop: Check-in × AI Scenarios × Living DB (3)",
        "tutorials.speakIslandsHeading": "🏝️ KaiSpeak 5 Interactive English Quest Islands Gameplay (5)",
        "tutorials.speakHonorHeading": "🏆 KaiSpeak Hall of Honor & Trophy Animations (1)",
        "tutorials.drawHeading": "🎨 KaiDraw AI Creative Studio (Upcoming Tutorial Preview)",
        "tutorials.pianoHeading": "🎹 KaiPiano Adventure (Upcoming Tutorial Preview)",
        "tutorials.comingSoonBadge": "Coming Soon",
        "tutorials.stepsTitle": "Step-by-Step Highlights",
        "tutorials.prevEp": "← Previous Guide",
        "tutorials.nextEp": "Next Guide →",
        "footer.rights": "KaiQuest Universe · Official Website v2.7 · Apple Kids Category (Guideline 1.3)",
        "footer.privacyLink": "Parent Privacy & Safety Info"
      }
    },

    kaispeakSamples: [
      {
        id: "supermarket",
        chip: { "zh-Hant-TW": "🛒 逛超市", "en-US": "🛒 Supermarket" },
        audioSrc: "./assets/audio/kaispeak_supermarket.mp3",
        sentenceEn: "Mom pushes the cart at local supermarket.",
        sentenceZh: "媽媽在明亮的大超市裡推著推車選購商品。",
        score: 96
      },
      {
        id: "giraffe",
        chip: { "zh-Hant-TW": "🦒 動物園", "en-US": "🦒 Zoo" },
        audioSrc: "./assets/audio/kaispeak_giraffe.mp3",
        sentenceEn: "A tall giraffe eats green tree leaves.",
        sentenceZh: "高高的長頸鹿吃著樹頂上的綠葉。",
        score: 94
      },
      {
        id: "brush_teeth",
        chip: { "zh-Hant-TW": "🦷 刷牙", "en-US": "🦷 Brush Teeth" },
        audioSrc: "./assets/audio/kaispeak_brush_teeth.mp3",
        sentenceEn: "Brush your teeth before you sleep.",
        sentenceZh: "晚上上床睡覺前一定要刷牙。",
        score: 92
      },
      {
        id: "park",
        chip: { "zh-Hant-TW": "🛝 去公園", "en-US": "🛝 Park" },
        audioSrc: "./assets/audio/kaispeak_park.mp3",
        sentenceEn: "We ride our bikes in the park.",
        sentenceZh: "我們在綠意盎然的大公園裡騎腳踏車。",
        score: 98
      }
    ],

    kaispeakIslands: [
      { id: 1, image: "./assets/ISL-01.jpeg", name: { "zh-Hant-TW": "隕石擊墜島", "en-US": "Meteor" } },
      { id: 2, image: "./assets/ISL-02.jpeg", name: { "zh-Hant-TW": "摩天大樓島", "en-US": "Skyscraper" } },
      { id: 3, image: "./assets/ISL-03.jpeg", name: { "zh-Hant-TW": "巨獸連擊島", "en-US": "Beast" } },
      { id: 4, image: "./assets/ISL-04.jpeg", name: { "zh-Hant-TW": "糖果迷宮島", "en-US": "Candy" } },
      { id: 5, image: "./assets/ISL-05.jpeg", name: { "zh-Hant-TW": "亞特蘭提斯", "en-US": "Atlantis" } }
    ],

    kaidanceSamples: [
      {
        id: "a1_s01",
        titleZh: "晨光萌芽問候",
        titleEn: "Morning Sunshine Hello",
        captain: "Kai · 122 BPM",
        cover: "./assets/planet1_morning.png",
        audioSrc: "./assets/audio/kaidance_morning_preview.mp3"
      },
      {
        id: "a2_s01",
        titleZh: "預備起步，閃耀光芒！",
        titleEn: "Ready, Set, Shine!",
        captain: "Jessie · 125 BPM",
        cover: "./assets/planet2_groove.png",
        audioSrc: "./assets/audio/kaidance_shine_preview.mp3"
      }
    ],

    kaidanceSquad: [
      {
        id: "kai",
        name: "Kai",
        image: "./assets/coach_team_t1.jpg",
        videoSrc: "./assets/video/squad_kai.mp4",
        action: { "zh-Hant-TW": "托起太陽高高舉", "en-US": "Reach for the Morning Sun" }
      },
      {
        id: "jessie",
        name: "Jessie",
        image: "./assets/coach_team_t2.jpg",
        videoSrc: "./assets/video/squad_jessie.mp4",
        action: { "zh-Hant-TW": "伸指比 1 數蘋果", "en-US": "Count Apples 1 to 10" }
      },
      {
        id: "tim",
        name: "Tim",
        image: "./assets/coach_team_t3.jpg",
        videoSrc: "./assets/video/squad_tim.mp4",
        imgClass: "squad-img--tim",
        action: { "zh-Hant-TW": "繽紛彩虹大塗鴉", "en-US": "Rainbow Color Splash" }
      },
      {
        id: "mina",
        name: "Mina",
        image: "./assets/coach_team_t4.jpg",
        videoSrc: "./assets/video/squad_mina.mp4",
        action: { "zh-Hant-TW": "動物模仿進行曲", "en-US": "Animal Safari March" }
      },
      {
        id: "mimi",
        name: "MiMi",
        image: "./assets/coach_team_t5.jpg",
        videoSrc: "./assets/video/squad_mimi.mp4",
        action: { "zh-Hant-TW": "整理收納小幫手", "en-US": "Clean Up Little Helpers" }
      }
    ],

    kaispeakSlides: [
      { id: "ks-1", badgeType: "actual", badgeKey: "badges.actual", caption: { "zh-Hant-TW": "📱 iPad 實機畫面：每日任務", "en-US": "📱 iPad Actual Screen: Daily Quest" } },
      { id: "ks-2", badgeType: "actual", badgeKey: "badges.actual", caption: { "zh-Hant-TW": "📊 數據分析：發音狀況診斷與音素分析（準確度／流暢度／完整度）", "en-US": "📊 Analytics: Pronunciation Diagnosis & Phoneme Analysis" } },
      { id: "ks-3", badgeType: "actual", badgeKey: "badges.actual", caption: { "zh-Hant-TW": "📚 iPad 實機畫面：分類字卡庫與深度診斷", "en-US": "📚 iPad Actual Screen: Vocabulary & Diagnosis" } },
      { id: "ks-4", badgeType: "actual", badgeKey: "badges.actual", caption: { "zh-Hant-TW": "🗺️ iPad 實機畫面：英語發音探險島", "en-US": "🗺️ iPad Actual Screen: Adventure Island" } },
      { id: "ks-5", badgeType: "actual", badgeKey: "badges.actual", caption: { "zh-Hant-TW": "🎙️ AI 情境語音學聊：親子英文情境對話", "en-US": "🎙️ AI Scenario Voice Chat: Family English Dialogue" } },
      { id: "ks-6", badgeType: "actual", badgeKey: "badges.actual", caption: { "zh-Hant-TW": "🍅 護眼番茄鐘：學習／休息時間家長自訂", "en-US": "🍅 Eye-Care Pomodoro: Parent-Set Study & Break Time" } }
    ],

    kaidanceSlides: [
      {
        id: "kd-1",
        badgeType: "actual",
        badgeKey: "badges.actual",
        caption: {
          "zh-Hant-TW": "🪐 3D 晨光星球主舞台：4 大星球 × 40 首品格英文舞曲",
          "en-US": "🪐 3D Morning Planet Lobby: 4 Planets × 40 Character Dance Songs"
        }
      },
      {
        id: "kd-2",
        badgeType: "actual",
        badgeKey: "badges.actual",
        caption: {
          "zh-Hant-TW": "📷 AR 實機開鏡：入鏡即合成發光火柴人，PERFECT 即時得分",
          "en-US": "📷 Live AR Camera: Step In, Become the Glowing Stickman, Score PERFECT"
        }
      },
      {
        id: "kd-3",
        badgeType: "sim",
        badgeKey: "badges.simulated",
        caption: {
          "zh-Hant-TW": "⚡ AR 彩線掉落挑戰對比：拖曳滑桿感受真實客廳 → 火柴人得分",
          "en-US": "⚡ Interactive AR Split Preview: Drag Slider from Living Room to AR"
        }
      },
      {
        id: "kd-4",
        badgeType: "actual",
        badgeKey: "badges.actualAnim",
        caption: {
          "zh-Hant-TW": "🎬 Kai 戰隊 5 人 3D 引導動畫：點選下方頭像即時切換領舞小隊長",
          "en-US": "🎬 Kai Squad 5-Kid 3D Guide Animations: Tap Any Portrait Below"
        }
      },
      {
        id: "kd-5",
        badgeType: "actual",
        badgeKey: "badges.actual",
        caption: {
          "zh-Hant-TW": "💿 Kai 宇宙唱片機：40 首黑膠 CD 純音樂欣賞廳，不開鏡頭也能聽",
          "en-US": "💿 Kai Cosmic Turntable: 40-Song Vinyl CD Pure Listening Mode"
        }
      },
      {
        id: "kd-6",
        badgeType: "actual",
        badgeKey: "badges.actual",
        caption: {
          "zh-Hant-TW": "🩰 跳舞教室挑戰：跟著教練跳，火柴人彩線即時回饋",
          "en-US": "🩰 Dance Classroom Challenge: Follow the Coach with Live Stickman Feedback"
        }
      }
    ],

    kaidrawSlides: [
      {
        id: "dr-1",
        badgeType: "preview",
        badgeKey: "badges.previewOnly",
        caption: {
          "zh-Hant-TW": "🎨 畫具與畫風工坊：水彩、蠟筆、雙頭馬克筆 12 色擬真切換",
          "en-US": "🎨 Brush & Medium Studio: Realistic Watercolor, Crayon & 12-Color Markers"
        }
      },
      {
        id: "dr-2",
        badgeType: "preview",
        badgeKey: "badges.previewOnly",
        caption: {
          "zh-Hant-TW": "📸 拍照秒轉著色線圖與黑白描摹草稿實驗室（16 大啟蒙主題）",
          "en-US": "📸 Photo-to-Line-Art & Coloring Outline Lab (16 Starter Themes)"
        }
      },
      {
        id: "dr-3",
        badgeType: "preview",
        badgeKey: "badges.previewOnly",
        caption: {
          "zh-Hant-TW": "⊞ 3×3 九宮格構圖輔助線 × 智慧壓感與多圖層擬真筆觸",
          "en-US": "⊞ 3×3 Composition Grid × Smart Pressure & Multi-Layer Brushstrokes"
        }
      },
      {
        id: "dr-4",
        badgeType: "preview",
        badgeKey: "badges.previewOnly",
        caption: {
          "zh-Hant-TW": "✨ AI 優化線圖與智能著色：保留童趣筆觸，一鍵讓塗鴉變 2 秒鐘動畫",
          "en-US": "✨ AI Line Refinement & Smart Coloring: Preserve Strokes & 2-Second Doodle Animation"
        }
      },
      {
        id: "dr-5",
        badgeType: "sim",
        badgeKey: "badges.drawStudioSim",
        caption: {
          "zh-Hant-TW": "🏡 陽光書桌 iPad 創作情境：拿起觸控筆隨時展開藝術啟蒙",
          "en-US": "🏡 Sunlit Desk iPad Studio: Pick Up Apple Pencil & Create Anytime"
        }
      }
    ],

    kaipianoSlides: [
      {
        id: "pi-1",
        badgeType: "preview",
        badgeKey: "badges.previewOnly",
        caption: {
          "zh-Hant-TW": "🗺️ 闖關地圖（躍升節奏島）：Do 到高音 Do 與恐龍、海豚夥伴冒險",
          "en-US": "🗺️ Quest Adventure Map: Do-to-High-Do Stepping Stones & Animal Friends"
        }
      },
      {
        id: "pi-2",
        badgeType: "preview",
        badgeKey: "badges.previewOnly",
        caption: {
          "zh-Hant-TW": "⚡ 遊戲模式（節奏捕捉）：支援真鋼琴麥克風、MIDI 與觸控敲擊",
          "en-US": "⚡ Rhythm Catch Game Mode: Real Piano Mic, USB/BT MIDI & Touch Input"
        }
      },
      {
        id: "pi-3",
        badgeType: "preview",
        badgeKey: "badges.previewOnly",
        caption: {
          "zh-Hant-TW": "🌈 練習與即時感應模式：C 大調發光音階階梯與 -50¢~+50¢ 即時調音感應",
          "en-US": "🌈 Practice & Real-Time Pitch Sensing: Live Illuminated Scale & Concert Keys"
        }
      },
      {
        id: "pi-4",
        badgeType: "preview",
        badgeKey: "badges.previewOnly",
        caption: {
          "zh-Hant-TW": "🎼 教學挑戰模式（魔法樂理劇場）：互動大譜表 × 中央 C 彩虹橋",
          "en-US": "🎼 Guided Music Theory Theater: Interactive Grand Staff & Middle-C Bridge"
        }
      },
      {
        id: "pi-5",
        badgeType: "sim",
        badgeKey: "badges.pianoSensingSim",
        caption: {
          "zh-Hant-TW": "🏡 親子彈琴即時感應情境：把 iPad 放上琴譜架，邊彈真鋼琴邊即時辨音",
          "en-US": "🏡 Real-Time Family Piano Session: Place iPad on Music Stand & Play Live"
        }
      }
    ],

    TUTORIAL_VIDEOS: [
      {
        id: "kd-01",
        app: "kaidance",
        category: "dance",
        aspect: "16:9",
        video: "./assets/tutorials/kd-01.mp4",
        poster: "./assets/tutorials/kd-01.jpg",
        iphoneVideo: "./assets/tutorials/kd-iphone-01.mp4",
        iphonePoster: "./assets/tutorials/kd-iphone-01.jpg",
        duration: "0:16",
        badge: { "zh-Hant-TW": "KaiDance · 16:9 實機導覽", "en-US": "KaiDance · 16:9 Guide" },
        title: { "zh-Hant-TW": "探索 4 大主題星球開跳", "en-US": "Explore 4 Themed Planets & Dance" },
        subtitle: { "zh-Hant-TW": "滑動切換晨光、派對、櫻花、日落 4 大星球，挑選舞曲即刻開跳。", "en-US": "Swipe across 4 themed planets, pick a song card, and enter the dance stage." },
        steps: [
          { "zh-Hant-TW": "左右切換 4 大主題 3D 星球（40 首原創品格舞曲）", "en-US": "Browse 4 themed 3D planets (40 original songs)" },
          { "zh-Hant-TW": "點選任一關卡歌曲卡片檢視舞步與主題", "en-US": "Tap any song card to preview its routine & theme" },
          { "zh-Hant-TW": "進入主舞台跟著 Kai 戰隊 120 BPM 快樂律動", "en-US": "Enter the stage and dance along with Kai Squad" }
        ]
      },
      {
        id: "kd-02",
        app: "kaidance",
        category: "dance",
        aspect: "16:9",
        video: "./assets/tutorials/kd-02.mp4",
        poster: "./assets/tutorials/kd-02.jpg",
        iphoneVideo: "./assets/tutorials/kd-iphone-02.mp4",
        iphonePoster: "./assets/tutorials/kd-iphone-02.jpg",
        duration: "0:16",
        badge: { "zh-Hant-TW": "操作示意｜實機將啟用鏡頭偵測", "en-US": "Demo · Live Camera AR on Device" },
        title: { "zh-Hant-TW": "開啟 ⚡ 挑戰模式彩條互動", "en-US": "Challenge Mode: Camera × Falling Color Bars" },
        subtitle: { "zh-Hant-TW": "一鍵切換 ⚡ 挑戰模式，化身 AR 發光火柴人頭手腳接彩線爆星得分。", "en-US": "Switch to ⚡ Challenge Mode to hit 6-lane neon bars as a glowing AR stickman." },
        steps: [
          { "zh-Hant-TW": "從引導模式一鍵切換至「⚡ 挑戰模式」", "en-US": "Toggle from Guide Mode to ⚡ Challenge Mode" },
          { "zh-Hant-TW": "裝置端骨骼偵測化身發光火柴人，不上傳任何影像", "en-US": "On-device pose sensing turns kids into glowing AR stickmen" },
          { "zh-Hant-TW": "頭、手、腳觸碰 6 軌掉落彩條累積連擊爆星得分", "en-US": "Hit 6-lane falling neon bars with head, hands & feet for combos" }
        ]
      },
      {
        id: "kd-03",
        app: "kaidance",
        category: "dance",
        aspect: "16:9",
        video: "./assets/tutorials/kd-03.mp4",
        poster: "./assets/tutorials/kd-03.jpg",
        iphoneVideo: "./assets/tutorials/kd-iphone-03.mp4",
        iphonePoster: "./assets/tutorials/kd-iphone-03.jpg",
        duration: "0:16",
        badge: { "zh-Hant-TW": "KaiDance · 16:9 實機導覽", "en-US": "KaiDance · 16:9 Guide" },
        title: { "zh-Hant-TW": "5 人戰隊單獨練舞＋排行榜成就", "en-US": "5-Kid Squad Solo + Leaderboard & Achievements" },
        subtitle: { "zh-Hant-TW": "挑選喜愛的小隊長單獨練舞，累積 9 位數總分挑戰排行榜與勳章。", "en-US": "Pick your favorite squad leader for solo tracks and climb the global leaderboard." },
        steps: [
          { "zh-Hant-TW": "從 Kai / Jessie / Tim / Mina / MiMi 挑選專屬領舞小隊長", "en-US": "Choose Kai, Jessie, Tim, Mina, or MiMi as solo coach" },
          { "zh-Hant-TW": "完成獨舞關卡累積 9 位數宇宙總分", "en-US": "Complete solo routines to rack up 9-digit cumulative points" },
          { "zh-Hant-TW": "查看全球 20 強排行榜並解鎖品格律動成就徽章", "en-US": "Check the top-20 leaderboard & unlock achievement badges" }
        ]
      },
      {
        id: "kd-04",
        app: "kaidance",
        category: "dance",
        aspect: "16:9",
        video: "./assets/tutorials/kd-04.mp4",
        poster: "./assets/tutorials/kd-04.jpg",
        iphoneVideo: "./assets/tutorials/kd-iphone-04.mp4",
        iphonePoster: "./assets/tutorials/kd-iphone-04.jpg",
        duration: "0:16",
        badge: { "zh-Hant-TW": "KaiDance · 16:9 實機導覽", "en-US": "KaiDance · 16:9 Guide" },
        title: { "zh-Hant-TW": "4 張專輯黑膠純聽＋雙語品格歌詞", "en-US": "4-Album Vinyl Listening + Bilingual Lyrics" },
        subtitle: { "zh-Hant-TW": "不開鏡頭也能開黑膠唱片機，40 首原創英文品格歌同步中英歌詞。", "en-US": "Open standalone Vinyl Turntable Mode to stream 40 songs with synced bilingual lyrics." },
        steps: [
          { "zh-Hant-TW": "點開「Kai 宇宙唱片機」進入無鏡頭黑膠純聽廳", "en-US": "Launch Kai Cosmic Turntable for screen-light audio play" },
          { "zh-Hant-TW": "自由切換 4 張主題專輯共 40 首原創英文舞曲", "en-US": "Switch seamlessly across 4 albums & 40 original tracks" },
          { "zh-Hant-TW": "同步顯示繁中／英文雙語品格歌詞，車上睡前都能磨耳朵", "en-US": "Follow synced bilingual character lyrics anywhere" }
        ]
      },
      {
        id: "ks-01",
        app: "kaispeak",
        category: "core",
        aspect: "3:4",
        video: "./assets/tutorials/ks-01.mp4",
        poster: "./assets/tutorials/ks-01.jpg",
        duration: "0:15",
        badge: { "zh-Hant-TW": "KaiSpeak · 核心閉環", "en-US": "KaiSpeak · Core Loop" },
        title: { "zh-Hant-TW": "新增學員檔案＋每日打卡", "en-US": "Add Child Profile & Daily Check-in" },
        subtitle: { "zh-Hant-TW": "支援多寶獨立學員檔案，每天 5 分鐘輕鬆完成任務打卡拿連勝獎勵。", "en-US": "Create multi-child profiles and complete 5-minute daily quests for streak rewards." },
        steps: [
          { "zh-Hant-TW": "建立或切換孩子獨立檔案（最多支援 5 位孩童）", "en-US": "Create or switch child profiles (up to 5 kids)" },
          { "zh-Hant-TW": "點選「今日任務」跟讀 10 個動態精選詞句", "en-US": "Start Today's Quest with 10 adaptive words & phrases" },
          { "zh-Hant-TW": "完成打卡點亮連勝天數並領取能量獎勵", "en-US": "Finish check-in to extend streaks & earn energy points" }
        ]
      },
      {
        id: "ks-02",
        app: "kaispeak",
        category: "core",
        aspect: "3:4",
        video: "./assets/tutorials/ks-02.mp4",
        poster: "./assets/tutorials/ks-02.jpg",
        duration: "0:15",
        badge: { "zh-Hant-TW": "KaiSpeak · 核心閉環", "en-US": "KaiSpeak · Core Loop" },
        title: { "zh-Hant-TW": "AI 情境對話生成＋數據分析", "en-US": "AI Scenario Dialogue & Learning Analytics" },
        subtitle: { "zh-Hant-TW": "輸入生活話題秒生全家英文對話，即時發音評分並回饋學習分析。", "en-US": "Type any daily topic to generate family English dialogues with instant pronunciation analytics." },
        steps: [
          { "zh-Hant-TW": "輸入今天發生的生活話題（如逛超市、去動物園）", "en-US": "Enter any real-life topic (e.g., supermarket or zoo)" },
          { "zh-Hant-TW": "AI 秒生 Mom / Dad / 爺奶 / Kai 角色實境對話", "en-US": "AI generates Mom / Dad / Grandparents / Kai dialogues" },
          { "zh-Hant-TW": "即時發音評測打分，自動產出強弱項分析與複習建議", "en-US": "Real-time speech scoring feeds into adaptive learning analytics" }
        ]
      },
      {
        id: "ks-03",
        app: "kaispeak",
        category: "core",
        aspect: "3:4",
        video: "./assets/tutorials/ks-03.mp4",
        poster: "./assets/tutorials/ks-03.jpg",
        duration: "0:15",
        badge: { "zh-Hant-TW": "KaiSpeak · 動態成長字庫", "en-US": "KaiSpeak · Living Curriculum" },
        title: { "zh-Hant-TW": "AI 情境自動長進自由練習／字卡資料庫", "en-US": "AI Scenarios Grow Your Living Flashcard DB" },
        subtitle: { "zh-Hant-TW": "孩子在 AI 對話學到的每個新詞句，都會自動沉澱進專屬字卡庫持續長大！", "en-US": "Words from AI voice scenarios flow straight into your child's ever-growing flashcard library." },
        steps: [
          { "zh-Hant-TW": "每次 AI 語音情境聊完，系統自動萃取重點生活詞句", "en-US": "Key words & phrases are extracted after each AI chat" },
          { "zh-Hant-TW": "新字卡自動匯入「自由練習／個人字卡資料庫」", "en-US": "New cards flow directly into Free Practice & Flashcard DB" },
          { "zh-Hant-TW": "告別死板靜態題庫，打造越用越懂孩子的活教材", "en-US": "A living, growing curriculum tailored to your child's life" }
        ]
      },
      {
        id: "ks-04",
        app: "kaispeak",
        category: "islands",
        aspect: "3:4",
        video: "./assets/tutorials/ks-04.mp4",
        poster: "./assets/tutorials/ks-04.jpg",
        duration: "0:15",
        badge: { "zh-Hant-TW": "冒險島 ① · 免費開放", "en-US": "Island 1 · Free Included" },
        title: { "zh-Hant-TW": "冒險島 ① 隕石語音擊墜島", "en-US": "Island 1: Meteor Voice Strike" },
        subtitle: { "zh-Hant-TW": "大聲唸出目標英文單字發射能量光束，精準擊碎來襲隕石！", "en-US": "Speak target English words clearly to fire energy beams and blast incoming meteors." },
        steps: [
          { "zh-Hant-TW": "登陸第一島「隕石語音擊墜島」查看目標單字", "en-US": "Land on Island 1 and spot incoming word meteors" },
          { "zh-Hant-TW": "對麥克風大聲唸出單字，即時觸發雷射光束", "en-US": "Speak into the mic to trigger voice-powered energy beams" },
          { "zh-Hant-TW": "精準發音擊墜隕石，累積高分點亮島嶼星星", "en-US": "Blast meteors with accurate pronunciation to win stars" }
        ]
      },
      {
        id: "ks-05",
        app: "kaispeak",
        category: "islands",
        aspect: "3:4",
        video: "./assets/tutorials/ks-05.mp4",
        poster: "./assets/tutorials/ks-05.jpg",
        duration: "0:15",
        badge: { "zh-Hant-TW": "冒險島 ② · 台北 101", "en-US": "Island 2 · Taipei 101" },
        title: { "zh-Hant-TW": "冒險島 ② 摩天大樓建造島", "en-US": "Island 2: Skyscraper Builder 101" },
        subtitle: { "zh-Hant-TW": "唸對一句就疊高一層樓，用流利英文一步步蓋出夢幻台北 101！", "en-US": "Each accurate sentence stacks a new floor as kids build Taipei 101 to the sky." },
        steps: [
          { "zh-Hant-TW": "進入第二島「摩天大樓建造島」挑戰主題例句", "en-US": "Enter Island 2 and take on themed sentence prompts" },
          { "zh-Hant-TW": "發音達標立即吊掛並穩穩疊上一層大樓", "en-US": "Accurate pronunciation cranes and stacks the next floor" },
          { "zh-Hant-TW": "連續通關點亮整座台北 101 摩天塔煙火", "en-US": "Complete the tower to light up Taipei 101 fireworks" }
        ]
      },
      {
        id: "ks-06",
        app: "kaispeak",
        category: "islands",
        aspect: "3:4",
        video: "./assets/tutorials/ks-06.mp4",
        poster: "./assets/tutorials/ks-06.jpg",
        duration: "0:15",
        badge: { "zh-Hant-TW": "冒險島 ③ · 連擊 Boss", "en-US": "Island 3 · Boss Combo" },
        title: { "zh-Hant-TW": "冒險島 ③ 巨獸語音連擊島", "en-US": "Island 3: Monster Voice Combo" },
        subtitle: { "zh-Hant-TW": "快速連續開口集氣 Combo，擊破綠角幼龍 Boss 護盾！", "en-US": "Chain rapid voice combos to shatter the green-horned dragon boss shield." },
        steps: [
          { "zh-Hant-TW": "挑戰第三島綠角幼龍 Boss，觀察護盾詞組", "en-US": "Face the green-horned dragon boss on Island 3" },
          { "zh-Hant-TW": "快速連唸觸發 3x / 5x 語音連擊特效", "en-US": "Speak fluently to build 3x / 5x voice combo streaks" },
          { "zh-Hant-TW": "擊碎護盾贏得巨獸馴服徽章與寶箱", "en-US": "Break the shield to claim boss badges & treasure" }
        ]
      },
      {
        id: "ks-07",
        app: "kaispeak",
        category: "islands",
        aspect: "3:4",
        video: "./assets/tutorials/ks-07.mp4",
        poster: "./assets/tutorials/ks-07.jpg",
        duration: "0:15",
        badge: { "zh-Hant-TW": "冒險島 ④ · 聽力迷宮", "en-US": "Island 4 · Audio Maze" },
        title: { "zh-Hant-TW": "冒險島 ④ 糖果聽音尋寶迷宮島", "en-US": "Island 4: Candy Audio Treasure Maze" },
        subtitle: { "zh-Hant-TW": "仔細聆聽母語音檔線索，選出正確糖果路徑直達終點寶箱！", "en-US": "Listen closely to native audio clues and pick the right candy path to the treasure chest." },
        steps: [
          { "zh-Hant-TW": "進入第四島糖果迷宮，聆聽母語線索題目", "en-US": "Enter the Candy Maze and listen to native voice prompts" },
          { "zh-Hant-TW": "點擊正確對應的糖果路標卡片向前探索", "en-US": "Tap the matching candy path card to advance" },
          { "zh-Hant-TW": "一路闖關抵達終點打開閃耀糖果大寶箱", "en-US": "Navigate the maze to unlock the grand treasure chest" }
        ]
      },
      {
        id: "ks-08",
        app: "kaispeak",
        category: "islands",
        aspect: "3:4",
        video: "./assets/tutorials/ks-08.mp4",
        poster: "./assets/tutorials/ks-08.jpg",
        duration: "0:15",
        badge: { "zh-Hant-TW": "冒險島 ⑤ · AI 口語面試", "en-US": "Island 5 · AI Interview" },
        title: { "zh-Hant-TW": "冒險島 ⑤ 亞特蘭提斯海底城", "en-US": "Island 5: Atlantis Underwater City" },
        subtitle: { "zh-Hant-TW": "水晶海豚引導挑戰海皇 AI 口語面試，解鎖五維口語雷達報告。", "en-US": "Follow Crystal Dolphin to the Sea King AI Oral Interview & 5-dimension radar report." },
        steps: [
          { "zh-Hant-TW": "由水晶海豚領航潛入亞特蘭提斯珊瑚神殿", "en-US": "Dive into Atlantis Coral Temple with Crystal Dolphin" },
          { "zh-Hant-TW": "與海皇進行全英文 AI 實戰口語問答面試", "en-US": "Complete the live Sea King AI English oral interview" },
          { "zh-Hant-TW": "獲得專屬 5 維度口語能力雷達圖與星等認證", "en-US": "Receive a 5-dimension speaking radar chart & stars" }
        ]
      },
      {
        id: "ks-09",
        app: "kaispeak",
        category: "honor",
        aspect: "3:4",
        video: "./assets/tutorials/ks-09.mp4",
        poster: "./assets/tutorials/ks-09.jpg",
        duration: "0:15",
        badge: { "zh-Hant-TW": "KaiSpeak · 成就激勵", "en-US": "KaiSpeak · Rewards" },
        title: { "zh-Hant-TW": "榮譽殿堂獎盃與收集動畫", "en-US": "Hall of Honor: Trophies & Unlock Animations" },
        subtitle: { "zh-Hant-TW": "珍藏每一座連勝獎盃與寶藏全景，滿滿成就感讓孩子每天主動想開口。", "en-US": "Browse collected trophies & trigger celebratory unlock animations that keep kids motivated." },
        steps: [
          { "zh-Hant-TW": "進入「連續守護榮譽殿堂」一覽專屬寶藏牆", "en-US": "Open the Hall of Honor trophy & treasure panorama" },
          { "zh-Hant-TW": "點選已收集的島嶼獎盃與進化寵物勳章", "en-US": "Inspect unlocked island trophies & pet badges" },
          { "zh-Hant-TW": "觸發華麗獎盃解鎖慶祝動畫，成就感爆棚", "en-US": "Trigger celebratory trophy unlock animations" }
        ]
      }
    ],

    UPCOMING_TUTORIAL_PREVIEWS: {
      kaidraw: [
        {
          image: "./assets/previews/kaidraw_s1_brushes.jpg",
          title: { "zh-Hant-TW": "多款擬真畫筆與筆觸觸感", "en-US": "Realistic Brushes & Tactile Strokes" },
          desc: { "zh-Hant-TW": "水彩、蠟筆、12 色雙頭馬克筆與智慧壓感，模擬真實紙面混色觸感。", "en-US": "Watercolor, crayon, 12-color markers & pressure sensitivity on real paper grain." }
        },
        {
          image: "./assets/previews/kaidraw_s2_photo_lineart.jpg",
          title: { "zh-Hant-TW": "拍照秒轉著色線圖（拍照轉線稿）", "en-US": "Photo-to-Line-Art Coloring Lab" },
          desc: { "zh-Hant-TW": "拍下生活小物或挑選 16 大啟蒙主題，一秒生成乾淨黑白線稿底圖。", "en-US": "Snap any everyday object or pick 16 themes to generate clean coloring outlines." }
        },
        {
          image: "./assets/previews/kaidraw_s3_brushstrokes.jpg",
          title: { "zh-Hant-TW": "AI 優化線圖與智能著色", "en-US": "AI Line Refinement & Smart Coloring" },
          desc: { "zh-Hant-TW": "智慧平滑抖動線條並提供配色建議，完整保留孩子的原創構圖。", "en-US": "Smooth shaky strokes and guide harmonious coloring while keeping kids' creativity." }
        },
        {
          image: "./assets/previews/kaidraw_s4_ai_animate.jpg",
          title: { "zh-Hant-TW": "AI 塗鴉秒變 2 秒鐘動畫", "en-US": "AI 2-Second Doodle Animation" },
          desc: { "zh-Hant-TW": "畫完一鍵施展 AI 魔法，讓孩子親手畫出的角色活起來動 2 秒鐘！", "en-US": "Tap once to bring your child's finished doodle to life in a joyful 2-second animation." }
        }
      ],
      kaipiano: [
        {
          image: "./assets/previews/kaipiano_s3_practice.jpg",
          title: { "zh-Hant-TW": "互動琴鍵與真鋼琴即時感應", "en-US": "Interactive Keys & Real-Time Pitch Sensing" },
          desc: { "zh-Hant-TW": "支援真鋼琴麥克風收音、MIDI 連線與觸控琴鍵，彈對音符即刻發光！", "en-US": "Supports acoustic piano mic, USB/BT MIDI & touch keys with live pitch feedback." }
        },
        {
          image: "./assets/previews/kaipiano_s1_map.jpg",
          title: { "zh-Hant-TW": "4 歲+ 分齡闖關冒險地圖", "en-US": "Ages 4+ Adventure Quest Map" },
          desc: { "zh-Hant-TW": "跟著小狐狸 Kai 與恐龍海豚夥伴，從 Do 到高音 Do 循序解鎖兒歌關卡。", "en-US": "Follow Kai the Fox across stepping-stone islands from Middle C to full songs." }
        },
        {
          image: "./assets/previews/kaipiano_s2_game.jpg",
          title: { "zh-Hant-TW": "節奏捕捉遊戲 × 魔法樂理大譜表", "en-US": "Rhythm Catch Game & Interactive Grand Staff" },
          desc: { "zh-Hant-TW": "把音符節奏變成趣味掉落挑戰與彩虹大譜表，讓孩子愛上每天練琴。", "en-US": "Turn rhythm & sight-reading into joyful falling-note games and rainbow staff lessons." }
        }
      ]
    },

    roadmapDomains: [
      {
        id: "speak-story",
        color: "#4F46E5",
        dimension: { "zh-Hant-TW": "語言表達", "en-US": "Speaking" },
        thumb: "./assets/previews/lifestyle_kaispeak_family.jpg",
        title: { "zh-Hant-TW": "語言與故事", "en-US": "Speak & Story" },
        apps: [
          {
            name: "KaiSpeak",
            statusType: "live",
            status: { "zh-Hant-TW": "已推出", "en-US": "Live" },
            age: { "zh-Hant-TW": "4–10 歲 · 爸媽陪到自己練", "en-US": "Ages 4–10" },
            ability: { "zh-Hant-TW": "生活口說表達 × AI 發音自信", "en-US": "Daily English speaking & AI pronunciation confidence" },
            href: "#kaispeak"
          },
          {
            name: "KaiStory",
            statusType: "planned",
            status: { "zh-Hant-TW": "未來計畫", "en-US": "Planned" },
            age: { "zh-Hant-TW": "3–8 歲", "en-US": "Ages 3–8" },
            ability: { "zh-Hant-TW": "AI 故事接龍・魔法繪本（陸續登場）", "en-US": "AI story relay & magic picture books (coming soon)" },
            href: "#upcoming"
          }
        ]
      },
      {
        id: "move-dance",
        color: "#EC4899",
        dimension: { "zh-Hant-TW": "體能協調", "en-US": "Movement" },
        thumb: "./assets/previews/lifestyle_kaidance_family.jpg",
        title: { "zh-Hant-TW": "體能與律動", "en-US": "Move & Dance" },
        apps: [
          {
            name: "KaiDance",
            statusType: "live",
            status: { "zh-Hant-TW": "已推出", "en-US": "Live" },
            age: { "zh-Hant-TW": "3 歲+ · 親子同樂", "en-US": "Ages 3+" },
            ability: { "zh-Hant-TW": "大肌肉協調 × 英語品格律動感", "en-US": "Gross-motor coordination & rhythmic character songs" },
            href: "#kaidance"
          }
        ]
      },
      {
        id: "art-draw",
        color: "#FF6B4A",
        dimension: { "zh-Hant-TW": "美感創造", "en-US": "Creativity" },
        thumb: "./assets/previews/lifestyle_kaidraw_family.jpg",
        title: { "zh-Hant-TW": "藝術與創造", "en-US": "Art & Draw" },
        apps: [
          {
            name: "KaiDraw",
            statusType: "next",
            status: { "zh-Hant-TW": "即將登場", "en-US": "Coming Next" },
            age: { "zh-Hant-TW": "3 歲+ · 自由塗鴉", "en-US": "Ages 3+" },
            ability: { "zh-Hant-TW": "觀察構圖美感 × 物理混色與 AI 創作力", "en-US": "Visual composition, realistic color mixing & AI art" },
            href: "#kaidraw-card"
          }
        ]
      },
      {
        id: "music-piano",
        color: "#10B981",
        dimension: { "zh-Hant-TW": "音樂律動", "en-US": "Music" },
        thumb: "./assets/previews/lifestyle_kaipiano_family.jpg",
        title: { "zh-Hant-TW": "音樂與旋律", "en-US": "Music & Piano" },
        apps: [
          {
            name: "KaiPiano",
            statusType: "next",
            status: { "zh-Hant-TW": "即將登場", "en-US": "Coming Next" },
            age: { "zh-Hant-TW": "4 歲+ · 快樂彈琴", "en-US": "Ages 4+" },
            ability: { "zh-Hant-TW": "真實聽音辨譜 × 雙手節奏與樂理力", "en-US": "Real-time pitch sensing, rhythm & music theory" },
            href: "#kaipiano-card"
          },
          {
            name: "KaiMusic",
            statusType: "planned",
            status: { "zh-Hant-TW": "未來計畫", "en-US": "Planned" },
            age: { "zh-Hant-TW": "3–7 歲", "en-US": "Ages 3–7" },
            ability: { "zh-Hant-TW": "英文歌曲學英文（陸續登場）", "en-US": "Learn English through songs (coming soon)" },
            href: "#upcoming"
          }
        ]
      },
      {
        id: "wonder-why",
        color: "#F59E0B",
        dimension: { "zh-Hant-TW": "好奇思辨", "en-US": "Curiosity" },
        thumb: "./assets/previews/concept_kaiwhy_ui.jpg",
        title: { "zh-Hant-TW": "好奇與探索", "en-US": "Wonder & Why" },
        apps: [
          {
            name: "KaiWhy",
            statusType: "planned",
            status: { "zh-Hant-TW": "未來計畫", "en-US": "Planned" },
            age: { "zh-Hant-TW": "4–8 歲", "en-US": "Ages 4–8" },
            ability: { "zh-Hant-TW": "十萬個為什麼好奇心 × 雙語科普思辨", "en-US": "Voice-first curiosity & bilingual science thinking" },
            href: "#upcoming"
          }
        ]
      }
    ],

    portalPetals: [
      {
        id: "speak-story",
        name: { "zh-Hant-TW": "語言表達 × 故事", "en-US": "Speak & Story" },
        shortName: "Speak & Story",
        color: "#4F46E5",
        angle: 0,
        href: "#kaispeak",
        desc: {
          "zh-Hant-TW": "AI 實境英語口說、發音評測與未來互動繪本宇宙",
          "en-US": "AI real-life English speaking, pronunciation & interactive storybooks"
        },
        apps: [
          { name: "KaiSpeak", status: { "zh-Hant-TW": "Wave 1 現正登場", "en-US": "Wave 1 Live" }, href: "#kaispeak" },
          { name: "KaiStory", status: { "zh-Hant-TW": "Wave 3 藍圖", "en-US": "Wave 3" }, href: "#universe" }
        ]
      },
      {
        id: "move-dance",
        name: { "zh-Hant-TW": "肢體律動 × 舞蹈", "en-US": "Move & Dance" },
        shortName: "Move & Dance",
        color: "#EC4899",
        angle: 72,
        href: "#kaidance",
        desc: {
          "zh-Hant-TW": "裝置端 AR 發光火柴人彩線挑戰與 40 首品格英文舞曲",
          "en-US": "On-device AR Stickman falling-line challenge & 40 character songs"
        },
        apps: [
          { name: "KaiDance", status: { "zh-Hant-TW": "Wave 1 現正登場", "en-US": "Wave 1 Live" }, href: "#kaidance" }
        ]
      },
      {
        id: "art-draw",
        name: { "zh-Hant-TW": "藝術創作 × 塗鴉", "en-US": "Art & Draw" },
        shortName: "Art & Draw",
        color: "#FF6B4A",
        angle: 144,
        href: "#universe",
        desc: {
          "zh-Hant-TW": "拍照秒轉著色線圖、多款擬真畫筆觸感、AI 優化線圖與智能著色、AI 塗鴉變 2 秒鐘動畫",
          "en-US": "Photo-to-Line-Art, realistic brushes & tactile strokes, AI line refinement & smart coloring, and 2-second doodle animation"
        },
        apps: [
          { name: "KaiDraw", status: { "zh-Hant-TW": "Coming Next #1", "en-US": "Coming Next #1" }, href: "#universe" }
        ]
      },
      {
        id: "music-piano",
        name: { "zh-Hant-TW": "音樂節奏 × 鋼琴", "en-US": "Music & Piano" },
        shortName: "Music & Piano",
        color: "#10B981",
        angle: 216,
        href: "#universe",
        desc: {
          "zh-Hant-TW": "真鋼琴／MIDI／觸控音高辨識冒險與雙語原創兒歌庫",
          "en-US": "Acoustic/MIDI/touch pitch-detection piano & bilingual kids' songs"
        },
        apps: [
          { name: "KaiPiano", status: { "zh-Hant-TW": "即將登場 #2", "en-US": "Coming Next #2" }, href: "#universe" },
          { name: "KaiMusic", status: { "zh-Hant-TW": "Wave 2 藍圖", "en-US": "Wave 2" }, href: "#universe" }
        ]
      },
      {
        id: "wonder-why",
        name: { "zh-Hant-TW": "好奇探索 × 百科", "en-US": "Wonder & Why" },
        shortName: "Wonder & Why",
        color: "#F59E0B",
        angle: 288,
        href: "#universe",
        desc: {
          "zh-Hant-TW": "語音探索百科：貓頭鷹 Nana 用圖卡秒答孩子的十萬個為什麼",
          "en-US": "Voice-first curiosity encyclopedia guided by Nana the Owl"
        },
        apps: [
          { name: "KaiWhy", status: { "zh-Hant-TW": "Wave 3 藍圖", "en-US": "Wave 3" }, href: "#universe" }
        ]
      }
    ],

    futureUniverse: [
      {
        id: "kaimusic",
        name: "KaiMusic",
        wave: "Wave 2",
        age: { "zh-Hant-TW": "3–7 歲", "en-US": "Ages 3–7" },
        desc: {
          "zh-Hant-TW": "英文歌曲學英文：聽歌、互動歌詞，邊唱邊學英文（陸續登場）",
          "en-US": "Learn English through songs with interactive lyrics (coming soon)"
        }
      },
      {
        id: "kaiwhy",
        name: "KaiWhy",
        wave: "Wave 3",
        age: { "zh-Hant-TW": "4–8 歲", "en-US": "Ages 4–8" },
        desc: {
          "zh-Hant-TW": "語音探索百科：貓頭鷹 Nana 用圖卡秒答十萬個為什麼",
          "en-US": "Voice-first curiosity encyclopedia guided by Nana the Owl"
        }
      },
      {
        id: "kaistory",
        name: "KaiStory",
        wave: "Wave 3",
        age: { "zh-Hant-TW": "3–8 歲", "en-US": "Ages 3–8" },
        desc: {
          "zh-Hant-TW": "AI 創意故事接龍・魔法繪本：給場景開頭，AI 與孩子一段一段接龍，最後整理成中英文完整故事繪本，可社群分享（陸續登場）",
          "en-US": "AI story relay: co-create a bilingual magic picture book and share it (coming soon)"
        }
      }
    ],

    safetyShield: [
      {
        id: "ads",
        emoji: "🛡️",
        title: { "zh-Hant-TW": "100% 零廣告干擾", "en-US": "100% Ad-Free" },
        desc: { "zh-Hant-TW": "零橫幅、零彈窗，孩子純粹玩樂。", "en-US": "Zero banners or popups inside kid play." }
      },
      {
        id: "privacy",
        emoji: "🔒",
        title: { "zh-Hant-TW": "隱私優先 · 0 IDFA", "en-US": "Zero IDFA Privacy" },
        desc: { "zh-Hant-TW": "不嵌入廣告追蹤 SDK 或行為分析。", "en-US": "No Meta Pixel or ad trackers anywhere." }
      },
      {
        id: "ondevice",
        emoji: "📱",
        title: { "zh-Hant-TW": "裝置端 AR 本地運算", "en-US": "On-Device AR" },
        desc: { "zh-Hant-TW": "骨骼追蹤本機完成，不上傳兒童臉部。", "en-US": "Pose tracking runs locally—zero video uploads." }
      },
      {
        id: "gate",
        emoji: "🧮",
        title: { "zh-Hant-TW": "強制家長安全門禁", "en-US": "Parental Gate" },
        desc: { "zh-Hant-TW": "訂閱、兌換與外連皆受乘法門禁保護。", "en-US": "Adult math check guards all paywalls & links." }
      }
    ],

    pricing: {
      tiers: [
        {
          id: "monthly",
          recommended: false,
          name: { "zh-Hant-TW": "單品月費 VIP", "en-US": "Single App Monthly VIP" },
          price: {
            TWD: { "zh-Hant-TW": "NT$320 / 月", "en-US": "NT$320 / mo" },
            USD: { "zh-Hant-TW": "$9.99 / 月", "en-US": "$9.99 / mo" }
          },
          subtext: {
            TWD: { "zh-Hant-TW": "彈性單月 · 單一 App 全解鎖", "en-US": "Flexible monthly · 1 app unlocked" },
            USD: { "zh-Hant-TW": "彈性單月 · 單一 App 全解鎖", "en-US": "Flexible monthly · 1 app unlocked" }
          },
          features: {
            "zh-Hant-TW": ["擇一解鎖 KaiSpeak 或 KaiDance", "無 7 天試用（立即訂閱計費）", "適合短期彈性體驗"],
            "en-US": ["Full VIP for KaiSpeak OR KaiDance", "No free trial (billed immediately)", "Flexible month-to-month access"]
          },
          cta: { "zh-Hant-TW": "選擇月費方案", "en-US": "Choose Monthly" }
        },
        {
          id: "annual",
          recommended: false,
          name: { "zh-Hant-TW": "單品年費 VIP", "en-US": "Single App Annual VIP" },
          price: {
            TWD: { "zh-Hant-TW": "NT$1,590 / 年", "en-US": "NT$1,590 / yr" },
            USD: { "zh-Hant-TW": "$49.99 / 年", "en-US": "$49.99 / yr" }
          },
          subtext: {
            TWD: { "zh-Hant-TW": "折合 NT$133/月（省 59%）· 含 7 天試用", "en-US": "~NT$133/mo (Save 59%) · 7-day trial" },
            USD: { "zh-Hant-TW": "折合 $4.16/月（省 58%）· 含 7 天試用", "en-US": "$4.16/mo (Save 58%) · 7-day trial" }
          },
          features: {
            "zh-Hant-TW": ["擇一解鎖 KaiSpeak 或 KaiDance 全年 VIP", "含 7 天免費試用", "最多 5 位孩子檔案 · 跨裝置同步"],
            "en-US": ["Full year VIP for KaiSpeak OR KaiDance", "Includes 7-day free trial", "Up to 5 kid profiles + cross-device sync"]
          },
          cta: { "zh-Hant-TW": "免費體驗 7 天（單品年費）", "en-US": "Start 7-Day Free Trial" }
        },
        {
          id: "family",
          recommended: true,
          name: { "zh-Hant-TW": "KaiQuest Family Pass 全家桶（創始鎖價）", "en-US": "KaiQuest Family Pass (Founder's Lock)" },
          origPrice: {
            TWD: { "zh-Hant-TW": "原價 NT$3,290", "en-US": "Full Price NT$3,290" },
            USD: { "zh-Hant-TW": "原價 $99.99", "en-US": "Full Price $99.99" }
          },
          lockBadge: {
            "zh-Hant-TW": "🔒 創始早鳥現省 43% · 續約終身鎖價",
            "en-US": "🔒 Save 40% Early-Bird · Price Locked for Life"
          },
          price: {
            TWD: { "zh-Hant-TW": "NT$1,890 / 年", "en-US": "NT$1,890 / yr" },
            USD: { "zh-Hant-TW": "$59.99 / 年", "en-US": "$59.99 / yr" }
          },
          subtext: {
            TWD: { "zh-Hant-TW": "比單品只多 NT$300 · 平均 NT$5.2/天 · 含 7 天試用", "en-US": "Only +NT$300 vs 1 App · ~NT$5.2/day · 7-day trial" },
            USD: { "zh-Hant-TW": "比單品只多 $10 · 平均 $0.16/天 · 含 7 天試用", "en-US": "Only +$10 vs 1 App · $0.16/day · 7-day trial" }
          },
          features: {
            "zh-Hant-TW": [
              "立即解鎖 Wave 1 雙星：KaiSpeak 全 5 島 ＋ KaiDance 全 40 首與派對",
              "未來免加價解鎖 Wave 2（KaiDraw、KaiPiano）、Wave 3（KaiWhy、KaiMusic）與 KaiStory（共 7 款宇宙）",
              "🔒 終身續約鎖價：未來漲回原價 NT$3,290/年，續訂戶永遠維持 NT$1,890/年",
              "🔄 單品隨時無痛升級：Apple／Google 自動按未使用天數比例退還原方案餘額"
            ],
            "en-US": [
              "Instant Wave 1 access: KaiSpeak (5 islands) + KaiDance (40 songs & party)",
              "Free auto-unlock for Wave 2 (KaiDraw, KaiPiano), Wave 3 (KaiWhy, KaiMusic) & KaiStory (7 Apps total)",
              "🔒 Lifetime Price Lock: Keep $59.99/yr forever even when all 7 apps hit $99.99/yr",
              "🔄 Prorated Upgrade: Upgrade from single-app plans anytime with automatic unused-time refund"
            ]
          },
          cta: {
            "zh-Hant-TW": "鎖定創始價 · 免費體驗 7 天（之後 NT$1,890/年）",
            "en-US": "Lock Founder's Rate · 7-Day Free Trial ($59.99/yr)"
          }
        }
      ],
      founderLadder: [
        {
          stage: "Wave 1",
          active: true,
          apps: { "zh-Hant-TW": "2 款上線（KaiSpeak + KaiDance）", "en-US": "2 Live Apps (KaiSpeak + KaiDance)" },
          price: { TWD: "NT$1,890 / 年", USD: "$59.99 / yr" },
          tag: { "zh-Hant-TW": "🔥 現在早鳥鎖價 · 省 43%", "en-US": "🔥 Active Early-Bird · Save 40%" }
        },
        {
          stage: "Wave 2",
          active: false,
          apps: { "zh-Hant-TW": "4 款上線（+ KaiDraw, KaiPiano）", "en-US": "4 Apps (+ KaiDraw, KaiPiano)" },
          price: { TWD: "NT$2,490 / 年", USD: "$79.99 / yr" },
          tag: { "zh-Hant-TW": "成長階梯價", "en-US": "Growth Tier" }
        },
        {
          stage: "Wave 3",
          active: false,
          apps: { "zh-Hant-TW": "6 款上線（+ KaiWhy, KaiMusic）", "en-US": "6 Apps (+ KaiWhy, KaiMusic)" },
          price: { TWD: "NT$2,890 / 年", USD: "$89.99 / yr" },
          tag: { "zh-Hant-TW": "擴充階梯價", "en-US": "Expansion Tier" }
        },
        {
          stage: "Full Universe",
          active: false,
          apps: { "zh-Hant-TW": "7 款完整宇宙（+ KaiStory）", "en-US": "All 7 Apps (+ KaiStory)" },
          price: { TWD: "NT$3,290 / 年", USD: "$99.99 / yr" },
          tag: { "zh-Hant-TW": "正式原價（7 款單買總值 NT$11,130）", "en-US": "Full Price ($349.93 value)" }
        }
      ],
      planDetails: [
        {
          open: true,
          q: { "zh-Hant-TW": "🔒 什麼是「Wave 1 創始早鳥終身鎖價」？未來 5 款新 App 上架真的不漲價嗎？", "en-US": "🔒 How does the Wave 1 Founder's Lifetime Price Lock work?" },
          a: {
            "zh-Hant-TW": "是的！目前 KaiQuest 正處於 Wave 1 首發階段（KaiSpeak 與 KaiDance 兩款先發），因此提供比原價 NT$3,290/年 便宜 NT$1,400 的創始優惠價 NT$1,890/年（北美 $59.99/年）。未來依序推出 Wave 2（KaiDraw、KaiPiano）、Wave 3（KaiWhy、KaiMusic）與完整宇宙（KaiStory）共 7 款 App 時，新訂閱者定價將調漲至 NT$2,490 → NT$2,890 → 原價 NT$3,290；只要您於 Wave 1 加入並維持連續訂閱，透過 Apple / Google 原生「舊戶保留原價」機制，將永遠以 NT$1,890/年 續約，並免費解鎖全部 7 款 App！",
            "en-US": "Yes! During Wave 1 launch (KaiSpeak + KaiDance live), early families lock in $59.99/yr instead of the full 7-app price of $99.99/yr. As Wave 2 (KaiDraw, KaiPiano), Wave 3 (KaiWhy, KaiMusic), and KaiStory launch, pricing rises for new subscribers ($79.99 → $89.99 → $99.99/yr), while active Wave 1 subscribers keep $59.99/yr for life via native App Store & Google Play price-preservation rules and unlock all 7 apps automatically!"
          }
        },
        {
          open: true,
          q: { "zh-Hant-TW": "🔄 如果我先買單品月費或單品年費，之後想升級 Family Pass 全家桶怎麼計算費用？", "en-US": "🔄 What if I start with a Single App plan and upgrade to Family Pass later?" },
          a: {
            "zh-Hant-TW": "完全不用擔心重複扣款！單品月費（NT$320）、單品年費（NT$1,590）與 Family Pass 全家桶（NT$1,890）皆位於同一個 App Store / Google Play 訂閱群組中。當您從單品方案升級為 Family Pass 時，全家桶會立即生效並重新起算一整年，原本單品方案「尚未使用的剩餘天數費用」會由 Apple／Google 自動按比例退回您的原付款卡片（例如月費使用 10 天後升級，會自動退回剩餘 20 天約 NT$213）。",
            "en-US": "No double charging ever! Single Monthly ($9.99), Single Annual ($49.99), and Family Pass ($59.99) share one App Store / Google Play Subscription Group. When you upgrade to Family Pass, full 7-app access starts immediately and Apple / Google automatically issues a prorated refund for the unused days of your previous single-app plan."
          }
        },
        {
          open: false,
          q: { "zh-Hant-TW": "🌸 Family Pass 完整包含哪 7 款 App？買完怎麼下載並同步解鎖其他 App？", "en-US": "🌸 Which 7 apps are included, and how do I unlock the other apps after subscribing?" },
          a: {
            "zh-Hant-TW": "完整 7 款宇宙包含：Wave 1（KaiSpeak AI 英語口說＋KaiDance AI 律動星球）、Wave 2（KaiDraw AI 創意畫室＋KaiPiano 鋼琴冒險）、Wave 3（KaiWhy AI 探索百科＋KaiMusic 兒童音樂）以及 Full Universe（KaiStory AI 雙語品格繪本）。購買成功後，App 內會立即跳出「全宇宙下載導覽視窗」，下載其他 App 後只要使用同一個 Apple ID（點恢復購買）或登入同一組 KaiQuest ID 家長帳號，即可 0 元自動同步解鎖！",
            "en-US": "All 7 apps across 4 waves: Wave 1 (KaiSpeak + KaiDance), Wave 2 (KaiDraw + KaiPiano), Wave 3 (KaiWhy + KaiMusic), and Full Universe (KaiStory). Right after subscribing, an in-app Family Hub pops up with direct download links; simply open the other apps with the same Apple ID (or sign in with your KaiQuest ID) to unlock automatically at $0."
          }
        },
        {
          open: false,
          q: { "zh-Hant-TW": "💡 單品年費（NT$1,590）與 Family Pass（NT$1,890）只差 NT$300，該怎麼選？", "en-US": "💡 Single App Annual ($49.99) vs Family Pass ($59.99) — which is smarter?" },
          a: {
            "zh-Hant-TW": "如果您只想專注使用單一 App，單品年費 NT$1,590/年（省 59%）已非常划算；但只要多加 NT$300/年（平均每個月多 NT$25），就能直接從 1 款升級為全系列 7 款宇宙＋終身鎖價資格，因此超過 85% 家長會直接選擇 Family Pass。",
            "en-US": "For just +$10/year (+$0.83/month) over a single app annual plan ($49.99), Family Pass ($59.99) unlocks both Wave 1 apps immediately plus 5 upcoming apps (7 total) at a permanently locked early-bird rate."
          }
        },
        {
          open: false,
          q: { "zh-Hant-TW": "🛡️ 7 天免費試用怎麼計費？如果孩子不習慣可以隨時取消嗎？", "en-US": "🛡️ How does the 7-day free trial and cancellation work?" },
          a: {
            "zh-Hant-TW": "今日開啟試用 NT$0 / $0 不扣款；若不續訂，隨時可在 Apple ID / Google Play 訂閱管理一鍵取消，絕無隱藏費用。",
            "en-US": "Start today for $0. Cancel anytime in 1 tap via Apple ID or Google Play Subscriptions — no surprise charges."
          }
        }
      ],
      trialTimeline: [
        {
          day: 0,
          badge: { "zh-Hant-TW": "今天 · Day 0", "en-US": "Today · Day 0" },
          cost: { TWD: "NT$0", USD: "$0" },
          title: { "zh-Hant-TW": "立即免費解鎖全功能 VIP", "en-US": "Instant Full VIP Access" },
          desc: {
            TWD: { "zh-Hant-TW": "暢玩雙星全功能，今日 NT$0 不扣款。", "en-US": "Enjoy full access with NT$0 charged today." },
            USD: { "zh-Hant-TW": "暢玩雙星全功能，今日 $0 不扣款。", "en-US": "Enjoy full access with $0 charged today." }
          }
        },
        {
          day: 3,
          badge: { "zh-Hant-TW": "試用期間", "en-US": "During Trial" },
          cost: { TWD: { "zh-Hant-TW": "全功能", "en-US": "Full Access" }, USD: { "zh-Hant-TW": "全功能", "en-US": "Full Access" } },
          title: { "zh-Hant-TW": "陪孩子好好體驗", "en-US": "Enjoy It Together" },
          desc: { "zh-Hant-TW": "7 天內全功能開放，慢慢陪孩子玩、看他開口與律動。", "en-US": "Full access for 7 days — play together and watch them speak and move." }
        },
        {
          day: 7,
          badge: { "zh-Hant-TW": "第 7 天 · Day 7", "en-US": "Day 7" },
          cost: { TWD: { "zh-Hant-TW": "隨時取消", "en-US": "1-Tap Cancel" }, USD: { "zh-Hant-TW": "隨時取消", "en-US": "1-Tap Cancel" } },
          title: { "zh-Hant-TW": "喜歡再續約，或一鍵取消", "en-US": "Continue or Cancel in 1 Tap" },
          desc: { "zh-Hant-TW": "隨時於 Apple ID 訂閱設定免費取消。", "en-US": "Cancel anytime via Apple ID Subscriptions." }
        }
      ]
    },

    promoCodes: {
      regex: "^[A-Z0-9]{1,12}$",
      redeemSteps: [
        {
          step: 1,
          title: { "zh-Hant-TW": "通過家長安全門禁", "en-US": "Pass Parental Gate" },
          desc: { "zh-Hant-TW": "輸入雙位數乘法答案保護孩子不誤觸購買。", "en-US": "Solve the quick adult math check to unlock." }
        },
        {
          step: 2,
          title: { "zh-Hant-TW": "開啟 Apple StoreKit / App Store", "en-US": "Launch App Store Sheet" },
          desc: { "zh-Hant-TW": "點擊按鈕或掃描 QR Code 自動帶入優惠碼。", "en-US": "Tap the link or scan QR to pre-fill in App Store." }
        },
        {
          step: 3,
          title: { "zh-Hant-TW": "登入 KaiQuest ID 跨裝置同步", "en-US": "Sync via KaiQuest ID" },
          desc: { "zh-Hant-TW": "VIP 即時同步至 KaiSpeak、KaiDance 與 5 位孩子。", "en-US": "VIP syncs across KaiSpeak, KaiDance & 5 kids." }
        }
      ]
    },

    posters: [
      { id: "ks_zh_16x9_a", app: "kaispeak", lang: "zh-Hant-TW", ratio: "16x9", src: "./assets/posters/KaiSpeak_zh-Hant-TW_16x9_optA.jpg", title: { "zh-Hant-TW": "KaiSpeak 繁中橫式海報 A（AI 生活對話 × 發音評測）", "en-US": "KaiSpeak ZH-TW 16:9 Poster A" } },
      { id: "ks_zh_16x9_b", app: "kaispeak", lang: "zh-Hant-TW", ratio: "16x9", src: "./assets/posters/KaiSpeak_zh-Hant-TW_16x9_optB.jpg", title: { "zh-Hant-TW": "KaiSpeak 繁中橫式海報 B（五島冒險 × 三階智慧複習）", "en-US": "KaiSpeak ZH-TW 16:9 Poster B" } },
      { id: "ks_zh_9x16_a", app: "kaispeak", lang: "zh-Hant-TW", ratio: "9x16", src: "./assets/posters/KaiSpeak_zh-Hant-TW_9x16_optA.jpg", title: { "zh-Hant-TW": "KaiSpeak 繁中直式海報 A（AI 生活對話 × 發音評測）", "en-US": "KaiSpeak ZH-TW 9:16 Poster A" } },
      { id: "ks_zh_9x16_b", app: "kaispeak", lang: "zh-Hant-TW", ratio: "9x16", src: "./assets/posters/KaiSpeak_zh-Hant-TW_9x16_optB.jpg", title: { "zh-Hant-TW": "KaiSpeak 繁中直式海報 B（五島冒險 × 三階智慧複習）", "en-US": "KaiSpeak ZH-TW 9:16 Poster B" } },
      { id: "ks_en_16x9_a", app: "kaispeak", lang: "en-US", ratio: "16x9", src: "./assets/posters/KaiSpeak_en-US_16x9_optA.jpg", title: { "zh-Hant-TW": "KaiSpeak 英文橫式海報 A", "en-US": "KaiSpeak EN 16:9 Poster A (AI Dialogues & Pronunciation)" } },
      { id: "ks_en_16x9_b", app: "kaispeak", lang: "en-US", ratio: "16x9", src: "./assets/posters/KaiSpeak_en-US_16x9_optB.jpg", title: { "zh-Hant-TW": "KaiSpeak 英文橫式海報 B", "en-US": "KaiSpeak EN 16:9 Poster B (5 Quest Islands & Smart Review)" } },
      { id: "ks_en_9x16_a", app: "kaispeak", lang: "en-US", ratio: "9x16", src: "./assets/posters/KaiSpeak_en-US_9x16_optA.jpg", title: { "zh-Hant-TW": "KaiSpeak 英文直式海報 A", "en-US": "KaiSpeak EN 9:16 Poster A (AI Dialogues & Pronunciation)" } },
      { id: "ks_en_9x16_b", app: "kaispeak", lang: "en-US", ratio: "9x16", src: "./assets/posters/KaiSpeak_en-US_9x16_optB.jpg", title: { "zh-Hant-TW": "KaiSpeak 英文直式海報 B", "en-US": "KaiSpeak EN 9:16 Poster B (5 Quest Islands & Smart Review)" } },
      { id: "kd_zh_16x9_a", app: "kaidance", lang: "zh-Hant-TW", ratio: "16x9", src: "./assets/posters/KaiDance_zh-Hant-TW_16x9_optA.jpg", title: { "zh-Hant-TW": "KaiDance 繁中橫式海報 A（AR 彩線挑戰模式 × 40 首舞曲）", "en-US": "KaiDance ZH-TW 16:9 Poster A" } },
      { id: "kd_zh_16x9_b", app: "kaidance", lang: "zh-Hant-TW", ratio: "16x9", src: "./assets/posters/KaiDance_zh-Hant-TW_16x9_optB.jpg", title: { "zh-Hant-TW": "KaiDance 繁中橫式海報 B（5 人戰隊 × 黑膠純聽模式）", "en-US": "KaiDance ZH-TW 16:9 Poster B" } },
      { id: "kd_zh_9x16_a", app: "kaidance", lang: "zh-Hant-TW", ratio: "9x16", src: "./assets/posters/KaiDance_zh-Hant-TW_9x16_optA.jpg", title: { "zh-Hant-TW": "KaiDance 繁中直式海報 A（AR 彩線挑戰模式 × 40 首舞曲）", "en-US": "KaiDance ZH-TW 9:16 Poster A" } },
      { id: "kd_zh_9x16_b", app: "kaidance", lang: "zh-Hant-TW", ratio: "9x16", src: "./assets/posters/KaiDance_zh-Hant-TW_9x16_optB.jpg", title: { "zh-Hant-TW": "KaiDance 繁中直式海報 B（5 人戰隊 × 黑膠純聽模式）", "en-US": "KaiDance ZH-TW 9:16 Poster B" } },
      { id: "kd_en_16x9_a", app: "kaidance", lang: "en-US", ratio: "16x9", src: "./assets/posters/KaiDance_en-US_16x9_optA.jpg", title: { "zh-Hant-TW": "KaiDance 英文橫式海報 A", "en-US": "KaiDance EN 16:9 Poster A (AR Falling-Line Challenge)" } },
      { id: "kd_en_16x9_b", app: "kaidance", lang: "en-US", ratio: "16x9", src: "./assets/posters/KaiDance_en-US_16x9_optB.jpg", title: { "zh-Hant-TW": "KaiDance 英文橫式海報 B", "en-US": "KaiDance EN 16:9 Poster B (5-Kid Squad & 40 Songs)" } },
      { id: "kd_en_9x16_a", app: "kaidance", lang: "en-US", ratio: "9x16", src: "./assets/posters/KaiDance_en-US_9x16_optA.jpg", title: { "zh-Hant-TW": "KaiDance 英文直式海報 A", "en-US": "KaiDance EN 9:16 Poster A (AR Falling-Line Challenge)" } },
      { id: "kd_en_9x16_b", app: "kaidance", lang: "en-US", ratio: "9x16", src: "./assets/posters/KaiDance_en-US_9x16_optB.jpg", title: { "zh-Hant-TW": "KaiDance 英文直式海報 B", "en-US": "KaiDance EN 9:16 Poster B (5-Kid Squad & 40 Songs)" } }
    ]
  };
})();
