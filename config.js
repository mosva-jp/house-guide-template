// ============================================================
// 🏠 民泊ハウスガイド - 物件設定ファイル (config.js)
// ============================================================
// このファイルを編集して、あなたの物件情報に書き換えてください。
// 他のファイル（index.html, print.html）は変更不要です。
// ============================================================

const PROPERTY_CONFIG = {

  // ===== 物件基本情報 =====
  // 物件名（ゲストに表示される名前）
  name: "Maison Enso Shinjuku",

  // 物件の住所
  address: "東京都新宿区歌舞伎町1-2-3 エンソビル 3F",

  // チェックイン開始時刻
  checkin_time: "15:00",

  // チェックアウト時刻
  checkout_time: "11:00",

  // 最大宿泊人数
  max_guests: 4,

  // 階数
  floor: "3F",

  // ===== WiFi情報 =====
  // WiFiのネットワーク名（SSID）
  wifi_ssid: "MaisonEnso_5G",

  // WiFiのパスワード
  wifi_password: "welcome2024",

  // ===== 緊急連絡先 =====
  // ホスト名またはサポートセンター名
  host_name: "MOSVA サポートセンター",

  // 電話番号（国番号付き）
  host_phone: "+81-3-1234-5678",

  // LINEの友達追加URL（なければ空欄 "" にしてください）
  host_line: "https://line.me/ti/p/@mosva-support",

  // ===== アクセス =====
  // 最寄り駅名
  nearest_station: "新宿駅 東口",

  // 最寄り駅から徒歩何分か
  walk_minutes: 8,

  // Google MapsのURL（物件の場所を示すリンク）
  maps_url: "https://maps.google.com/?q=35.6938,139.7034",

  // ===== 鍵・入館方法 =====
  // 鍵のタイプ: "smartlock"（スマートロック）, "keybox"（キーボックス）, "physical"（物理キー）
  key_type: "smartlock",

  // 鍵の使い方を4言語で記載してください（番号付きステップ形式）
  key_instructions: {
    ja: [
      "① エントランスの自動ドアから入館してください",
      "② エレベーターで3階へ上がります",
      "③ 部屋番号「301」のドア横にあるテンキーに暗証番号【1234#】を入力",
      "④ 緑ランプが点灯したらドアハンドルを下げて入室"
    ],
    en: [
      "① Enter through the automatic door at the entrance",
      "② Take the elevator to the 3rd floor",
      "③ Enter the code [1234#] on the keypad next to room 301",
      "④ When the green light turns on, push down the handle to enter"
    ],
    zh: [
      "① 从入口自动门进入大楼",
      "② 乘电梯到3楼",
      "③ 在301号房门旁的密码锁上输入【1234#】",
      "④ 绿灯亮起后按下门把手进入房间"
    ],
    ko: [
      "① 입구 자동문으로 들어가세요",
      "② 엘리베이터로 3층으로 올라가세요",
      "③ 301호 옆 키패드에 비밀번호 【1234#】를 입력하세요",
      "④ 초록 불이 켜지면 손잡이를 내려 입실하세요"
    ]
  },

  // ===== ハウスルール（追加・削除できます） =====
  // icon: 絵文字アイコン
  // key: i18n.jsに定義された翻訳キー
  rules: [
    { icon: "🔇", key: "noise" },
    { icon: "🚭", key: "smoking" },
    { icon: "🗑️", key: "trash" },
    { icon: "👟", key: "shoes" },
    { icon: "👥", key: "guests" }
  ],

  // ===== 設備一覧（使い方手順） =====
  // key: i18n.jsに定義された設備名キー
  // icon: 絵文字アイコン
  // instructions: 4言語での操作手順
  appliances: [
    {
      key: "aircon",
      icon: "❄️",
      instructions: {
        ja: [
          "リモコンの「運転/停止」ボタンを押して電源ON",
          "温度は冷房20〜26℃ / 暖房22〜28℃を推奨",
          "外出時は必ずOFFにしてください"
        ],
        en: [
          "Press the ON/OFF button on the remote control",
          "Recommended: Cooling 20–26°C / Heating 22–28°C",
          "Please turn off when you leave"
        ],
        zh: [
          "按遥控器上的「运转/停止」按钮开机",
          "建议温度：制冷20〜26°C / 制热22〜28°C",
          "外出时请务必关闭"
        ],
        ko: [
          "리모컨의 「운전/정지」 버튼을 눌러 전원 ON",
          "권장 온도: 냉방 20〜26°C / 난방 22〜28°C",
          "외출 시 반드시 꺼주세요"
        ]
      }
    },
    {
      key: "shower",
      icon: "🚿",
      instructions: {
        ja: [
          "レバーを左に回すとお湯が出ます",
          "温度調節は壁のパネルで設定（40℃推奨）",
          "シャワー後は換気扇をONにしてください"
        ],
        en: [
          "Turn the lever left for hot water",
          "Set temperature on the wall panel (40°C recommended)",
          "Please turn on the ventilation fan after showering"
        ],
        zh: [
          "将手柄向左转即可出热水",
          "在墙上的面板上设置温度（建议40°C）",
          "淋浴后请打开换气扇"
        ],
        ko: [
          "레버를 왼쪽으로 돌리면 온수가 나옵니다",
          "벽면 패널에서 온도 설정 (40°C 권장)",
          "샤워 후 환풍기를 켜주세요"
        ]
      }
    },
    {
      key: "washer",
      icon: "🫧",
      instructions: {
        ja: [
          "洗濯物を入れてドアを閉める",
          "洗剤は自動投入（追加不要）",
          "「スタート」ボタンを押す（約45分で完了）"
        ],
        en: [
          "Put laundry in and close the door",
          "Detergent is auto-dispensed (no need to add)",
          "Press START button (takes about 45 min)"
        ],
        zh: [
          "放入衣物并关上门",
          "洗涤剂自动投放（无需添加）",
          "按「开始」按钮（约45分钟完成）"
        ],
        ko: [
          "세탁물을 넣고 문을 닫으세요",
          "세제는 자동 투입 (추가 불필요)",
          "「시작」 버튼을 누르세요 (약 45분 소요)"
        ]
      }
    },
    {
      key: "wifi_router",
      icon: "📶",
      instructions: {
        ja: [
          "ルーターは靴箱の上にあります",
          "接続できない場合：電源ケーブルを抜き、10秒待ってから再接続",
          "それでも繋がらない場合はホストにご連絡ください"
        ],
        en: [
          "The router is on top of the shoe rack",
          "If unable to connect: unplug the power cable, wait 10 sec, then reconnect",
          "If still not working, please contact the host"
        ],
        zh: [
          "路由器在鞋柜上面",
          "如果无法连接：拔掉电源线，等待10秒后重新插上",
          "如果仍然无法连接，请联系房东"
        ],
        ko: [
          "라우터는 신발장 위에 있습니다",
          "연결이 안 될 경우: 전원 케이블을 뽑고 10초 후 다시 연결",
          "그래도 안 되면 호스트에게 연락해주세요"
        ]
      }
    },
    {
      key: "microwave",
      icon: "🍳",
      instructions: {
        ja: [
          "ドアを開けて食品を入れる",
          "時間をダイヤルで設定（目安：500W）",
          "「スタート」ボタンを押す"
        ],
        en: [
          "Open the door and place food inside",
          "Set the time using the dial (500W)",
          "Press the START button"
        ],
        zh: [
          "打开门放入食物",
          "用旋钮设置时间（500W）",
          "按「开始」按钮"
        ],
        ko: [
          "문을 열고 음식을 넣으세요",
          "다이얼로 시간 설정 (500W)",
          "「시작」 버튼을 누르세요"
        ]
      }
    }
  ],

  // ===== 近隣スポット =====
  // category: "convenience"（コンビニ）, "supermarket"（スーパー）,
  //           "restaurant"（飲食店）, "sightseeing"（観光地）,
  //           "pharmacy"（薬局）, "atm"（ATM）
  // name: 店名
  // walk: 徒歩分数
  // maps_url: Google MapsのURL
  spots: [
    { category: "convenience", name: "セブンイレブン 新宿歌舞伎町店", walk: 1, maps_url: "https://maps.google.com/?q=35.6942,139.7030" },
    { category: "convenience", name: "ファミリーマート 新宿東口店", walk: 3, maps_url: "https://maps.google.com/?q=35.6935,139.7045" },
    { category: "supermarket", name: "成城石井 新宿店", walk: 5, maps_url: "https://maps.google.com/?q=35.6920,139.7010" },
    { category: "restaurant", name: "一蘭ラーメン 新宿中央東口店", walk: 2, maps_url: "https://maps.google.com/?q=35.6930,139.7040" },
    { category: "restaurant", name: "すき家 新宿歌舞伎町店", walk: 3, maps_url: "https://maps.google.com/?q=35.6945,139.7038" },
    { category: "sightseeing", name: "新宿御苑", walk: 10, maps_url: "https://maps.google.com/?q=35.6852,139.7100" },
    { category: "sightseeing", name: "歌舞伎町タワー", walk: 2, maps_url: "https://maps.google.com/?q=35.6948,139.7028" },
    { category: "pharmacy", name: "マツモトキヨシ 新宿東口店", walk: 4, maps_url: "https://maps.google.com/?q=35.6932,139.7035" },
    { category: "atm", name: "セブン銀行ATM（セブンイレブン内）", walk: 1, maps_url: "https://maps.google.com/?q=35.6942,139.7030" }
  ],

  // ===== チェックアウトチェックリスト =====
  // key: i18n.jsに定義された翻訳キー
  checkout_checklist: [
    { key: "checkout_trash" },
    { key: "checkout_aircon" },
    { key: "checkout_windows" },
    { key: "checkout_lights" },
    { key: "checkout_key" },
    { key: "checkout_forgot" },
    { key: "checkout_review" }
  ],

  // ===== トラブル対応フロー =====
  // key: i18n.jsに定義された翻訳キー
  // icon: 絵文字アイコン
  troubles: [
    { key: "trouble_lockout", icon: "🔑" },
    { key: "trouble_appliance", icon: "⚡" },
    { key: "trouble_health", icon: "🏥" },
    { key: "trouble_noise", icon: "🔊" }
  ]
};
