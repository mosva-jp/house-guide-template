// ============================================================
// 🌐 民泊ハウスガイド - 多言語テキスト定義 (i18n.js)
// ============================================================
// 4言語（日本語・英語・中国語・韓国語）の固定テキストを管理します。
// config.js の key に対応する翻訳テキストはここに集約されています。
// 新しいルールや設備を追加した場合、ここにも翻訳を追加してください。
// ============================================================

const I18N = {

  // ===== ナビゲーションメニュー =====
  nav: {
    welcome:  { ja: "ようこそ", en: "Welcome", zh: "欢迎", ko: "환영합니다" },
    wifi:     { ja: "WiFi", en: "WiFi", zh: "WiFi", ko: "WiFi" },
    access:   { ja: "アクセス", en: "Access", zh: "交通", ko: "교통" },
    rules:    { ja: "ルール", en: "Rules", zh: "规则", ko: "규칙" },
    appliances: { ja: "設備", en: "Appliances", zh: "设备", ko: "시설" },
    spots:    { ja: "周辺情報", en: "Nearby", zh: "周边", ko: "주변" },
    checkout: { ja: "チェックアウト", en: "Checkout", zh: "退房", ko: "체크아웃" },
    emergency:{ ja: "緊急連絡", en: "Emergency", zh: "紧急联系", ko: "긴급연락" }
  },

  // ===== セクションタイトル =====
  section_titles: {
    welcome:    { ja: "ようこそ", en: "Welcome", zh: "欢迎光临", ko: "환영합니다" },
    wifi:       { ja: "WiFi 接続情報", en: "WiFi Connection", zh: "WiFi 连接信息", ko: "WiFi 연결 정보" },
    access:     { ja: "アクセス・入館方法", en: "Access & Entry", zh: "交通与入住方式", ko: "교통 및 입실 방법" },
    rules:      { ja: "ハウスルール", en: "House Rules", zh: "住宿规则", ko: "하우스 룰" },
    appliances: { ja: "設備の使い方", en: "How to Use Appliances", zh: "设备使用方法", ko: "시설 사용법" },
    spots:      { ja: "近隣スポット", en: "Nearby Spots", zh: "周边设施", ko: "주변 정보" },
    checkout:   { ja: "チェックアウト", en: "Checkout", zh: "退房手续", ko: "체크아웃" },
    emergency:  { ja: "緊急連絡先", en: "Emergency Contact", zh: "紧急联系方式", ko: "긴급 연락처" }
  },

  // ===== ウェルカムメッセージ =====
  welcome_message: {
    ja: "この度はご宿泊いただきありがとうございます。快適にお過ごしいただけるよう、このガイドをご用意しました。ご不明点はいつでもお気軽にご連絡ください。",
    en: "Thank you for choosing to stay with us. We've prepared this guide to help you enjoy a comfortable stay. Please don't hesitate to contact us if you have any questions.",
    zh: "感谢您选择入住我们的房源。我们准备了这份指南，希望能帮助您度过一个舒适的住宿体验。如有任何问题，请随时与我们联系。",
    ko: "저희 숙소를 선택해 주셔서 감사합니다. 편안한 숙박을 위해 이 가이드를 준비했습니다. 궁금한 점이 있으시면 언제든지 연락해 주세요."
  },

  // ===== 共通ラベル =====
  labels: {
    checkin:      { ja: "チェックイン", en: "Check-in", zh: "入住", ko: "체크인" },
    checkout:     { ja: "チェックアウト", en: "Checkout", zh: "退房", ko: "체크아웃" },
    max_guests:   { ja: "最大宿泊人数", en: "Max Guests", zh: "最多入住人数", ko: "최대 숙박 인원" },
    floor:        { ja: "階数", en: "Floor", zh: "楼层", ko: "층수" },
    address:      { ja: "住所", en: "Address", zh: "地址", ko: "주소" },
    ssid:         { ja: "ネットワーク名", en: "Network Name", zh: "网络名称", ko: "네트워크 이름" },
    password:     { ja: "パスワード", en: "Password", zh: "密码", ko: "비밀번호" },
    copy:         { ja: "コピー", en: "Copy", zh: "复制", ko: "복사" },
    copied:       { ja: "コピーしました！", en: "Copied!", zh: "已复制！", ko: "복사됨!" },
    nearest_station: { ja: "最寄り駅", en: "Nearest Station", zh: "最近车站", ko: "가장 가까운 역" },
    walk_minutes: { ja: "徒歩約{min}分", en: "About {min} min walk", zh: "步行约{min}分钟", ko: "도보 약 {min}분" },
    open_maps:    { ja: "Google Mapsで開く", en: "Open in Google Maps", zh: "在Google Maps中打开", ko: "Google Maps에서 열기" },
    how_to_enter: { ja: "入室方法", en: "How to Enter", zh: "入室方法", ko: "입실 방법" },
    key_smartlock:{ ja: "スマートロック", en: "Smart Lock", zh: "智能锁", ko: "스마트록" },
    key_keybox:   { ja: "キーボックス", en: "Key Box", zh: "钥匙盒", ko: "키 박스" },
    key_physical: { ja: "物理キー", en: "Physical Key", zh: "实体钥匙", ko: "물리적 열쇠" },
    important:    { ja: "⚠️ 重要", en: "⚠️ Important", zh: "⚠️ 重要", ko: "⚠️ 중요" },
    phone:        { ja: "電話", en: "Phone", zh: "电话", ko: "전화" },
    line:         { ja: "LINE", en: "LINE", zh: "LINE", ko: "LINE" },
    checkout_time_notice: {
      ja: "チェックアウト時刻：{time} までにご退室ください",
      en: "Checkout time: Please leave by {time}",
      zh: "退房时间：请在{time}之前退房",
      ko: "체크아웃 시간: {time}까지 퇴실해 주세요"
    },
    persons:      { ja: "名", en: "guests", zh: "人", ko: "명" },
    walk_unit:    { ja: "徒歩{min}分", en: "{min} min walk", zh: "步行{min}分钟", ko: "도보 {min}분" },
    trouble_title:{ ja: "困ったときは", en: "Troubleshooting", zh: "遇到问题时", ko: "문제 발생 시" }
  },

  // ===== ハウスルール =====
  rules: {
    noise: {
      ja: "22:00〜翌8:00は静かにお過ごしください。近隣へのご配慮をお願いします。",
      en: "Please keep quiet between 22:00–8:00. Be considerate of neighbors.",
      zh: "请在22:00至次日8:00之间保持安静，请体谅邻居。",
      ko: "22:00~08:00 사이에는 조용히 해주세요. 이웃에 대한 배려를 부탁드립니다."
    },
    smoking: {
      ja: "室内・ベランダともに全面禁煙です。喫煙は1Fの指定喫煙所をご利用ください。",
      en: "No smoking inside or on the balcony. Please use the designated area on 1F.",
      zh: "室内及阳台全面禁烟。请使用1楼的指定吸烟区。",
      ko: "실내 및 발코니 전면 금연입니다. 1층 지정 흡연소를 이용해주세요."
    },
    trash: {
      ja: "ゴミは分別して、キッチン横の指定ゴミ箱に捨ててください。",
      en: "Please separate trash and dispose in the designated bins next to the kitchen.",
      zh: "请将垃圾分类后放入厨房旁的指定垃圾桶。",
      ko: "쓰레기는 분리하여 주방 옆 지정 쓰레기통에 버려주세요."
    },
    shoes: {
      ja: "玄関で靴を脱いでください。スリッパをご用意しています。",
      en: "Please remove shoes at the entrance. Slippers are provided.",
      zh: "请在玄关脱鞋。我们为您准备了拖鞋。",
      ko: "현관에서 신발을 벗어주세요. 슬리퍼를 준비해두었습니다."
    },
    guests: {
      ja: "予約人数以外の方の宿泊・入室はお断りしております。",
      en: "Only registered guests may stay overnight or enter the property.",
      zh: "谢绝非预订客人入住或进入房间。",
      ko: "예약 인원 외의 숙박 및 입실은 금지되어 있습니다."
    }
  },

  // ===== 設備名 =====
  appliances: {
    aircon:      { ja: "エアコン", en: "Air Conditioner", zh: "空调", ko: "에어컨" },
    shower:      { ja: "シャワー・お風呂", en: "Shower / Bath", zh: "淋浴/浴室", ko: "샤워/욕실" },
    washer:      { ja: "洗濯機", en: "Washing Machine", zh: "洗衣机", ko: "세탁기" },
    wifi_router: { ja: "WiFiルーター", en: "WiFi Router", zh: "WiFi路由器", ko: "WiFi 라우터" },
    microwave:   { ja: "電子レンジ", en: "Microwave", zh: "微波炉", ko: "전자레인지" }
  },

  // ===== 近隣スポットカテゴリ =====
  spot_categories: {
    convenience: { ja: "🏪 コンビニ", en: "🏪 Convenience Store", zh: "🏪 便利店", ko: "🏪 편의점" },
    supermarket: { ja: "🛒 スーパー", en: "🛒 Supermarket", zh: "🛒 超市", ko: "🛒 슈퍼마켓" },
    restaurant:  { ja: "🍜 飲食店", en: "🍜 Restaurant", zh: "🍜 餐厅", ko: "🍜 음식점" },
    sightseeing: { ja: "⛩️ 観光スポット", en: "⛩️ Sightseeing", zh: "⛩️ 景点", ko: "⛩️ 관광지" },
    pharmacy:    { ja: "💊 薬局", en: "💊 Pharmacy", zh: "💊 药店", ko: "💊 약국" },
    atm:         { ja: "🏧 ATM", en: "🏧 ATM", zh: "🏧 ATM", ko: "🏧 ATM" }
  },

  // ===== チェックアウトチェックリスト =====
  checkout: {
    checkout_trash:   { ja: "ゴミをまとめてゴミ箱に入れる", en: "Gather trash and put in bins", zh: "将垃圾收集放入垃圾桶", ko: "쓰레기를 모아 쓰레기통에 넣기" },
    checkout_aircon:  { ja: "エアコンの電源をOFFにする", en: "Turn off the air conditioner", zh: "关闭空调", ko: "에어컨 전원 끄기" },
    checkout_windows: { ja: "すべての窓を閉める", en: "Close all windows", zh: "关闭所有窗户", ko: "모든 창문 닫기" },
    checkout_lights:  { ja: "すべての照明を消す", en: "Turn off all lights", zh: "关闭所有灯", ko: "모든 조명 끄기" },
    checkout_key:     { ja: "鍵をロックして退出（オートロック確認）", en: "Lock the door and leave (check auto-lock)", zh: "锁门离开（确认自动上锁）", ko: "문을 잠그고 퇴실 (자동잠금 확인)" },
    checkout_forgot:  { ja: "忘れ物がないか確認する", en: "Check for forgotten items", zh: "确认没有遗忘物品", ko: "분실물이 없는지 확인" },
    checkout_review:  { ja: "⭐ レビューを書いていただけると嬉しいです！", en: "⭐ We'd love it if you left a review!", zh: "⭐ 如果您能留下评价我们将非常感谢！", ko: "⭐ 리뷰를 남겨주시면 감사하겠습니다!" }
  },

  // ===== トラブル対応フロー =====
  troubles: {
    trouble_lockout: {
      title: { ja: "鍵が開かない", en: "Can't open the door", zh: "门打不开", ko: "문이 안 열려요" },
      steps: {
        ja: ["暗証番号を再度ゆっくり入力してください", "電池切れの可能性 → ドア下部の非常用端子にモバイルバッテリーを接続", "解決しない場合はホストに電話"],
        en: ["Try entering the code again slowly", "Battery may be dead → connect a power bank to the emergency port under the door", "If unresolved, call the host"],
        zh: ["请再次慢慢输入密码", "可能是电池没电 → 将充电宝连接到门下方的应急端子", "如果无法解决，请致电房东"],
        ko: ["비밀번호를 다시 천천히 입력해주세요", "배터리 방전 가능성 → 문 하단의 비상 단자에 보조 배터리 연결", "해결되지 않으면 호스트에게 전화"]
      }
    },
    trouble_appliance: {
      title: { ja: "設備が故障した", en: "Appliance malfunction", zh: "设备故障", ko: "시설 고장" },
      steps: {
        ja: ["コンセントが抜けていないか確認", "一度電源をOFF→ONにして再起動", "改善しない場合はホストに写真付きでLINEまたは電話"],
        en: ["Check if the plug is connected", "Try turning it OFF then ON again", "If not fixed, send a photo via LINE or call the host"],
        zh: ["检查插头是否松动", "尝试关闭后重新打开", "如果仍未解决，请拍照通过LINE或电话联系房东"],
        ko: ["플러그가 빠져있지 않은지 확인", "전원을 OFF→ON으로 재시작", "개선되지 않으면 사진과 함께 LINE 또는 전화로 호스트에게 연락"]
      }
    },
    trouble_health: {
      title: { ja: "体調が悪い", en: "Feeling unwell", zh: "身体不舒服", ko: "몸이 안 좋아요" },
      steps: {
        ja: ["救急の場合は119番に電話（日本語対応）", "多言語対応救急ダイヤル：#7119", "近くの薬局：マツモトキヨシ（徒歩4分）", "ホストにも一報ください"],
        en: ["For emergencies, call 119 (Japanese only)", "Multilingual emergency: #7119", "Nearby pharmacy: Matsumoto Kiyoshi (4 min walk)", "Please also inform the host"],
        zh: ["紧急情况请拨打119（仅日语）", "多语言急救电话：#7119", "附近药店：松本清（步行4分钟）", "请同时通知房东"],
        ko: ["응급 시 119에 전화 (일본어만 가능)", "다국어 응급 다이얼: #7119", "근처 약국: 마츠모토키요시 (도보 4분)", "호스트에게도 연락해주세요"]
      }
    },
    trouble_noise: {
      title: { ja: "近隣の騒音がうるさい", en: "Noise from neighbors", zh: "邻居太吵", ko: "이웃 소음이 시끄러워요" },
      steps: {
        ja: ["深夜の場合は警察（110番）に通報可能です", "ホストに状況をLINEでお知らせください", "耳栓はクローゼットにご用意しています"],
        en: ["You can call police (110) for late-night noise", "Please inform the host via LINE", "Earplugs are available in the closet"],
        zh: ["深夜可以拨打110报警", "请通过LINE告知房东情况", "衣柜里有耳塞可供使用"],
        ko: ["심야의 경우 경찰(110)에 신고 가능", "호스트에게 LINE으로 상황을 알려주세요", "귀마개는 옷장에 준비되어 있습니다"]
      }
    }
  },

  // ===== 言語切替ボタンラベル =====
  lang_labels: {
    ja: "🇯🇵 日本語",
    en: "🇺🇸 English",
    zh: "🇨🇳 中文",
    ko: "🇰🇷 한국어"
  }
};
