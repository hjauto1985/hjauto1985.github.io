// ===== 在庫車輛資料 =====
// 新增一台車：複製一段 { ... }，改內容，照片放 img/ 資料夾
// 封面：預設第 1 張（車頭向左 45 度），要換就加 cover: 3（用第 3 張）
// 價格還沒定：price: null（會顯示「整備中」，排第一台）
// 里程還沒確認：km: ""（不顯示里程）
// 要固定排最後：加 last: true
// 卡片公版四欄：
//   A = brand + name（車型＋CC 數）  B = trim（版本，沒有就留 ""）+ km（里程，一律寫「x 萬多」）
//   C = cert 認證車 / panel 原鈑件：true 打勾，false 沒有，null 等阿准勾選（只有 true 會顯示）；oneOwner 一手車、oemService 原廠保養 也放這列
//   D = sell 銷售賣點（最多 2 個：重點配備、升級配備、整備內容…）
// 詳情頁：points = 車輛配備（介紹重點），notes = 車況說明；model 是全名，給晨報等工具用
// 車照右上角標記：加 badge: "福利價"（不寫就不顯示）
// 賣掉了：把 sold 改成 true（會顯示「已售出」），或直接刪掉那一段
const CARS = [
  {
    id: 109, photos: ["img/car109_p01.jpg","img/car109_p02.jpg","img/car109_p03.jpg","img/car109_p04.jpg","img/car109_p05.jpg","img/car109_p06.jpg","img/car109_p07.jpg","img/car109_p08.jpg","img/car109_p09.jpg"],
    brand: "Benz", model: "GLK 350", year: 2011, km: "15 萬多", price: 15.8, type: "休旅", badge: "福利價",
    name: "GLK 350 3.5", trim: "",
    cert: false, panel: false,
    sell: ["全景天窗", "四輪驅動"],
    points: ["四輪驅動", "全景天窗", "皮椅、方向盤快控鍵", "後座冷氣出風口", "倒車雷達、車頂架"],
    notes: [],
    loan: "", sold: false
  },
  {
    id: 108, photos: ["img/car108_p01.jpg","img/car108_p02.jpg","img/car108_p03.jpg","img/car108_p04.jpg","img/car108_p05.jpg","img/car108_p06.jpg","img/car108_p07.jpg","img/car108_p08.jpg","img/car108_p09.jpg","img/car108_p10.jpg","img/car108_p11.jpg","img/car108_p12.jpg"],
    brand: "Hyundai", model: "ix35 2.0", year: 2015, km: "8 萬多", price: 19.8, type: "休旅",
    name: "ix35 2.0", trim: "",
    cert: true, panel: true, oemService: true,
    sell: ["車庫車有鍍膜", "安卓機＋倒車影像"],
    points: ["升級安卓機＋倒車影像", "升級喇叭", "皮椅、方向盤快控鍵"],
    notes: ["前車主很顧車，平常停車庫，車身有鍍膜", "全程原廠保養"],
    loan: "", sold: false
  },
  {
    id: 107, photos: ["img/car107_p01.jpg","img/car107_p02.jpg","img/car107_p03.jpg","img/car107_p04.jpg","img/car107_p05.jpg","img/car107_p06.jpg","img/car107_p07.jpg"],
    brand: "Mazda", model: "3 五門 2.0", year: 2010, km: "13 萬多", price: 9.8, type: "掀背",
    name: "3 2.0", trim: "五門",
    cert: false, panel: null,
    sell: ["天窗", "免鑰匙啟動"],
    points: ["免鑰匙啟動、定速、方向盤換檔撥片", "天窗、皮椅", "安卓機＋倒車畫面、倒車雷達", "前後行車記錄器"],
    notes: [],
    loan: "", sold: false
  },
  {
    id: 106, photos: ["img/car106_p01.jpg","img/car106_p02.jpg","img/car106_p03.jpg","img/car106_p04.jpg","img/car106_p05.jpg","img/car106_p06.jpg","img/car106_p07.jpg","img/car106_p08.jpg","img/car106_p09.jpg","img/car106_p10.jpg","img/car106_p11.jpg","img/car106_p12.jpg"],
    brand: "Toyota", model: "Corolla Cross Hybrid", year: 2025, km: "9 萬多", price: 63.8, type: "休旅",
    name: "Corolla Cross 1.8", trim: "Hybrid 油電",
    cert: true, panel: true,
    sell: ["ACC 主動跟車", "全數位儀表板"],
    points: ["ACC 主動跟車、車道偏移輔助", "一鍵啟動、方向盤快控鍵", "全數位儀表板、多媒體主機＋倒車影像", "恆溫空調、後座出風口", "行車記錄器"],
    notes: [],
    loan: "", sold: false
  },
  {
    id: 105, photos: ["img/car105_p01.jpg","img/car105_p02.jpg","img/car105_p03.jpg","img/car105_p04.jpg","img/car105_p05.jpg","img/car105_p06.jpg","img/car105_p07.jpg","img/car105_p08.jpg","img/car105_p09.jpg"],
    brand: "Honda", model: "City 1.5 VTi-S", year: 2015, km: "17 萬多", price: 18.8, type: "轎車",
    name: "City 1.5", trim: "VTi-S",
    cert: true, panel: false, oneOwner: true, oemService: true,
    sell: ["方向盤換檔快撥", "倒車影像"],
    points: ["方向盤換檔快撥、定速", "電折後視鏡、倒車影像", "方向盤快控鍵"],
    notes: [],
    loan: "", sold: false
  },
  {
    id: 104, photos: ["img/car104_p01.jpg","img/car104_p02.jpg","img/car104_p03.jpg","img/car104_p04.jpg","img/car104_p05.jpg","img/car104_p06.jpg","img/car104_p07.jpg","img/car104_p08.jpg","img/car104_p09.jpg","img/car104_p10.jpg","img/car104_p11.jpg","img/car104_p12.jpg","img/car104_p13.jpg","img/car104_p14.jpg"],
    brand: "Toyota", model: "Wish 七人座", year: 2015, km: "17 萬多", price: 29.8, type: "MPV",
    name: "Wish 2.0", trim: "七人座",
    cert: true, panel: false,
    sell: ["多媒體主機", "後座出風口"],
    points: ["多媒體主機＋倒車影像", "方向盤快控鍵", "後座冷氣出風口"],
    notes: ["當初可是制霸計程車產業的車款", "皮椅維護得還不錯，後座椅子很新", "好開，底盤沒有異音", "家裡需要七人座、做生意要載貨，後續維修保養又不想花太多錢的，可以參考看看"],
    loan: "", sold: false
  },
  {
    id: 102, photos: ["img/car102_p01.jpg","img/car102_p02.jpg","img/car102_p03.jpg","img/car102_p04.jpg","img/car102_p05.jpg","img/car102_p06.jpg","img/car102_p07.jpg","img/car102_p08.jpg","img/car102_p09.jpg"],
    brand: "Toyota", model: "Yaris 1.5", year: 2011, km: "15 萬多", price: 15.8, type: "掀背",
    name: "Yaris 1.5", trim: "",
    cert: true, panel: true,
    sell: ["全車烤漆", "安卓機+倒車+行車記錄器"],
    points: ["安卓機＋倒車畫面", "行車記錄器"],
    notes: ["全車烤漆", "超好養護的神車"],
    loan: "", sold: false
  },
  {
    id: 101, photos: ["img/car101_p01.jpg?v=2","img/car101_p02.jpg?v=2","img/car101_p03.jpg?v=2","img/car101_p04.jpg?v=2","img/car101_p05.jpg?v=2","img/car101_p06.jpg?v=2","img/car101_p07.jpg?v=2","img/car101_p08.jpg?v=2","img/car101_p09.jpg?v=2","img/car101_p10.jpg?v=2","img/car101_p11.jpg?v=2","img/car101_p12.jpg?v=2","img/car101_p13.jpg?v=2","img/car101_p14.jpg?v=2","img/car101_p15.jpg?v=2","img/car101_p16.jpg?v=2","img/car101_p17.jpg?v=2"],
    brand: "Nissan", model: "iTiida 1.6 旗艦版", year: 2017, km: "9 萬多", price: 26.8, type: "掀背",
    name: "iTiida 1.6", trim: "旗艦版",
    cert: true, panel: true, oneOwner: true, oemService: true,
    sell: ["抬頭顯示", "一鍵啟動"],
    points: ["iKey 一鍵啟動", "摸門上鎖／解鎖", "定速巡航、抬頭顯示", "恆溫空調、後座出風口", "衛星導航、數位電視", "胎壓偵測、倒車影像"],
    notes: [],
    loan: "銀行可貸 32 萬", sold: false
  },
  {
    id: 100, photos: ["img/car100_p01.jpg?v=4","img/car100_p12.jpg?v=4","img/car100_p13.jpg?v=4","img/car100_p14.jpg?v=4","img/car100_p15.jpg?v=4","img/car100_p02.jpg?v=4","img/car100_p03.jpg?v=4","img/car100_p04.jpg?v=4","img/car100_p05.jpg?v=4","img/car100_p06.jpg?v=4","img/car100_p07.jpg?v=4","img/car100_p08.jpg?v=4","img/car100_p09.jpg?v=4","img/car100_p10.jpg?v=4","img/car100_p11.jpg?v=4"],
    brand: "Ford", model: "Kuga 2.0T 旗艦版 4WD", year: 2014, km: "13 萬多", price: 18.8, type: "休旅",
    name: "Kuga 2.0T", trim: "旗艦版 4WD",
    cert: true, panel: true, oneOwner: true, oemService: true,
    sell: ["ACC 主動跟車", "全景天窗"],
    points: ["ACC 主動跟車、車道偏離警示、盲點偵測", "路邊停車輔助", "全景天窗、電動尾門", "後座出風口", "2.0T 渦輪＋四輪驅動"],
    notes: ["差速器、ABS 通病已更換"],
    loan: "", sold: false
  },
  {
    id: 99, photos: ["img/car99_p01.jpg?v=2","img/car99_p02.jpg?v=2","img/car99_p03.jpg?v=2","img/car99_p04.jpg?v=2","img/car99_p05.jpg?v=2","img/car99_p06.jpg?v=2","img/car99_p07.jpg?v=2","img/car99_p08.jpg?v=2","img/car99_p09.jpg?v=2"],
    brand: "Hyundai", model: "i30 1.6", year: 2011, km: "16 萬多", price: 7.5, type: "掀背",
    name: "i30 1.6", trim: "",
    cert: false, panel: null,
    sell: ["變速箱已更換", "Apple CarPlay"],
    points: ["影音主機支援 Apple CarPlay", "倒車顯影"],
    notes: ["變速箱已更換"],
    loan: "", sold: false
  },
  {
    id: 98, photos: ["img/car98_p01.jpg","img/car98_p02.jpg","img/car98_p03.jpg","img/car98_p04.jpg","img/car98_p05.jpg","img/car98_p06.jpg","img/car98_p07.jpg","img/car98_p08.jpg","img/car98_p09.jpg","img/car98_p10.jpg","img/car98_p11.jpg","img/car98_p12.jpg","img/car98_p13.jpg","img/car98_p14.jpg","img/car98_p15.jpg","img/car98_p16.jpg","img/car98_p17.jpg","img/car98_p18.jpg"],
    brand: "Toyota", model: "C-HR 1.2T 尊爵 AWD", year: 2021, km: "18 萬多", price: 49.8, type: "休旅",
    name: "C-HR 1.2T", trim: "尊爵 AWD",
    cert: true, panel: true,
    sell: ["TSS 2.0", "360 環景"],
    points: ["TSS 2.0：ACC 全速域跟車、LTA 車道循跡、PCS 預警防護", "iKey 一鍵啟動、摸門感應", "盲點偵測、360 環景", "恆溫空調、後座出風口、加熱椅", "1.2T 渦輪＋四輪驅動，一年稅金 8,640 元"],
    notes: [],
    loan: "銀行可貸 85 萬，還可找 3～40 萬周轉", sold: true
  },
  {
    id: 96, photos: ["img/car96_p01.jpg","img/car96_p02.jpg","img/car96_p03.jpg","img/car96_p04.jpg","img/car96_p05.jpg","img/car96_p06.jpg","img/car96_p07.jpg","img/car96_p08.jpg","img/car96_p09.jpg","img/car96_p10.jpg"], brand: "BMW", model: "X4 20i", year: 2018, km: "14 萬多", price: 96.8, type: "休旅",
    name: "X4 2.0", trim: "20i",
    cert: true, panel: true,
    sell: ["電動尾門", "盲點偵測"],
    points: ["5AT 智慧系統", "摸門感應、盲點偵測", "電動尾門、雙前電動座椅", "藍牙通訊、原廠氛圍燈"],
    notes: [],
    loan: "", sold: false
  },
  {
    id: 92, photos: ["img/car92_p01.jpg","img/car92_p02.jpg","img/car92_p03.jpg","img/car92_p04.jpg","img/car92_p05.jpg","img/car92_p06.jpg","img/car92_p07.jpg","img/car92_p08.jpg","img/car92_p09.jpg","img/car92_p10.jpg","img/car92_p11.jpg","img/car92_p12.jpg"], brand: "BMW", model: "X6 35i", year: 2017, km: "17 萬多", price: 69.8, type: "休旅",
    name: "X6 3.0", trim: "35i",
    cert: true, panel: true,
    sell: ["原廠紅內裝", "天窗"],
    points: ["原廠紅內裝", "摸門感應、iKey 一鍵啟動", "盲點偵測、天窗、Apple CarPlay"],
    notes: [],
    loan: "可貸 100 萬，車價以外還有一筆資金周轉", sold: false
  },
  {
    id: 88, photos: ["img/car88_p01.jpg","img/car88_p02.jpg","img/car88_p03.jpg","img/car88_p04.jpg","img/car88_p05.jpg","img/car88_p06.jpg","img/car88_p07.jpg"],
    brand: "Toyota", model: "Altis 1.8", year: 2021, km: "7 萬多", price: 36.8, badge: "福利價", type: "轎車",
    name: "Altis 1.8", trim: "",
    cert: false, panel: false,
    sell: ["ACC 主動跟車"],
    points: ["ACC 主動跟車輔助駕駛"],
    notes: ["結構有鈑修痕跡，所以無法認證，價格也反映在上面。不是重大事故車，現場可以賞車說明。", "車內外氣氛好，整理乾淨"],
    loan: "銀行可貸 54 萬", sold: false
  },
  {
    id: 97, photos: ["img/car97_p01.jpg","img/car97_p02.jpg","img/car97_p03.jpg","img/car97_p04.jpg","img/car97_p05.jpg","img/car97_p06.jpg","img/car97_p07.jpg","img/car97_p08.jpg","img/car97_p09.jpg","img/car97_p10.jpg"],
    brand: "Mini", model: "Cooper 1.5T", year: 2015, km: "17 萬多", price: 29.8, type: "掀背",
    name: "Cooper 1.5T", trim: "",
    cert: null, panel: null,
    sell: ["有近期維修工單"],
    points: [],
    notes: ["近期維修工單齊全，保養狀況看得到"],
    loan: "車貸可貸 45 萬", sold: true
  },
  {
    id: 62, photos: ["img/car62_p07.jpg","img/car62_p08.jpg","img/car62_p02.jpg","img/car62_p09.jpg","img/car62_p04.jpg","img/car62_p05.jpg","img/car62_p10.jpg","img/car62_p06.jpg"], brand: "Benz", model: "C180 1.6", year: 2013, km: "13 萬多", price: 29.8, type: "轎車",
    name: "C180 1.6", trim: "",
    cert: true, panel: true,
    sell: ["7 顆氣囊", "可全額貸"],
    points: ["7 顆氣囊＋ESP＋ABS＋煞車輔助"],
    notes: ["W204 車系 Euro NCAP 成人保護五顆星", "C180 車主多是通勤家用、開車溫和，車況更讓人放心"],
    loan: "可全額貸", sold: false
  },
  {
    id: 93, photos: ["img/car93_p01.jpg","img/car93_p02.jpg","img/car93_p03.jpg","img/car93_p04.jpg","img/car93_p05.jpg","img/car93_p06.jpg","img/car93_p07.jpg","img/car93_p08.jpg","img/car93_p09.jpg","img/car93_p10.jpg","img/car93_p11.jpg"], brand: "Toyota", model: "Yaris 大鴨 1.5", year: 2014, km: "16 萬多", price: 22.8, type: "掀背",
    name: "Yaris 大鴨 1.5", trim: "",
    cert: true, panel: null,
    sell: ["免頭款", "運動化外觀"],
    points: ["古銅色鋁圈、尾翼、後下巴", "影音主機＋倒車畫面"],
    notes: ["內裝維護乾淨，前車主很愛惜"],
    loan: "銀行可貸 25 萬，免頭款，還有餘額可周轉", sold: false
  },
  {
    id: 85, photos: ["img/car85_p01.jpg","img/car85_p02.jpg","img/car85_p03.jpg","img/car85_p04.jpg","img/car85_p05.jpg","img/car85_p06.jpg","img/car85_p07.jpg","img/car85_p08.jpg","img/car85_p09.jpg","img/car85_p10.jpg","img/car85_p11.jpg","img/car85_p12.jpg","img/car85_p13.jpg"], brand: "Mitsubishi", model: "Colt Plus 1.5", year: 2018, km: "12 萬多", price: 19.8, type: "掀背",
    name: "Colt Plus 1.5", trim: "",
    cert: true, panel: true, oneOwner: true,
    sell: ["免頭款", "盲點偵測"],
    points: ["iKey 摸門感應＋一鍵啟動、盲點偵測", "數位儀表板", "行車記錄器＋倒車影像"],
    notes: ["第三方認證：原鈑件，無重大事故"],
    loan: "銀行可貸 26 萬，免頭款，還有餘額可周轉", sold: false
  },
  {
    id: 95, photos: ["img/car95_p01.jpg","img/car95_p02.jpg","img/car95_p03.jpg","img/car95_p04.jpg","img/car95_p05.jpg","img/car95_p06.jpg","img/car95_p07.jpg","img/car95_p08.jpg","img/car95_p09.jpg"], brand: "Nissan", model: "Tiida 1.6", year: 2015, km: "14 萬多", price: 19.8, type: "掀背",
    name: "Tiida 1.6", trim: "",
    cert: true, panel: true,
    sell: ["摸門感應", "後座出風口"],
    points: ["iKey、摸門感應", "後座出風口"],
    notes: [],
    loan: "", sold: false
  },
  {
    id: 74, photos: ["img/car74_p01.jpg","img/car74_p02.jpg","img/car74_p03.jpg","img/car74_p04.jpg","img/car74_p05.jpg","img/car74_p06.jpg","img/car74_p07.jpg","img/car74_p08.jpg"], brand: "Mitsubishi", model: "Colt Plus 1.6", year: 2010, km: "20 萬多", price: 8.8, type: "掀背",
    name: "Colt Plus 1.6", trim: "",
    cert: false, panel: null,
    sell: ["耗材已預防性更換", "安卓機＋倒車畫面"],
    points: ["安卓機＋倒車畫面", "加裝皮椅套"],
    notes: ["車主長年跑高速公路為主，車況比里程漂亮", "近期更換：水箱＋管路、變速箱油、煞車油", "備用鑰匙已打好", "老實說：天蓬有使用痕跡、右後輪拱漆面較不漂亮"],
    loan: "", sold: false
  }
];
