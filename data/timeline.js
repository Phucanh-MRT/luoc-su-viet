/* NẾP VIỆT — DỮ LIỆU DÒNG THỜI GIAN
   Sửa file này để thêm/bớt chương, mốc và khu vực. Giao diện tự vẽ lại.

   NIÊN ĐẠI (date):
     { from: 1009, to: 1225 }            năm; số âm là trước Công nguyên (-700 = 700 TCN)
     { from: -700, to: 100, approx: true } gần đúng → hiện "khoảng 700 TCN – 100"
     { at: 248 }                           một mốc năm
     { century: [1, 7] }                   khoảng thế kỷ → "thế kỷ I – VII" (số âm là TCN)
     { text: "…" }                         ghi tay, khi không quy được ra năm
     Thêm bar: [from, to] nếu muốn vẽ dải trên trục mà nhãn là thế kỷ hoặc chữ.
   TÊN NGẮN (short): tên chương dùng trên thanh lọc của Bộ sưu tập.
   LOẠI MỤC (type): xem NV.entryTypes bên dưới.
   Mục nào có bộ đồ trong data/garments.js (trường entry trùng id) sẽ tự có lối vào phòng ảnh.
*/
window.NV = window.NV || {};

NV.regions = [
  { id: "bac-bo",     name: "Bắc Bộ và Bắc Trung Bộ" },
  { id: "mien-trung", name: "Miền Trung" },
  { id: "nam-bo",     name: "Nam Bộ" },
  { id: "dang-ngoai", name: "Đàng Ngoài" },
  { id: "dang-trong", name: "Đàng Trong" }
];

NV.entryTypes = {
  "van-hoa":    "Văn hoá khảo cổ",
  "thoi-dai":   "Thời đại",
  "nha-nuoc":   "Nhà nước",
  "trieu-dai":  "Triều đại",
  "giai-doan":  "Giai đoạn",
  "khu-vuc":    "Khu vực",
  "nhanh":      "Nhánh tư liệu",
  "phong-trao": "Phong trào",
  "khoi-nghia": "Khởi nghĩa",
  "su-kien":    "Sự kiện",
  "boi-canh":   "Bối cảnh"
};

NV.chapters = [
  {
    id: "i", roman: "I", short: "Tiền sử",
    title: "Tiền sử và buổi đầu luyện kim",
    rangeLabel: "Từ thời đại đá cũ đến Gò Mun",
    scale: null, /* không vẽ trục năm: các mốc cách nhau quá xa */
    entries: [
      { id: "da-cu",       name: "Thời đại đá cũ",      type: "thoi-dai", date: { text: "niên đại sẽ bổ sung" } },
      { id: "hoa-binh",    name: "Văn hoá Hoà Bình",    type: "van-hoa",  date: { text: "niên đại sẽ bổ sung" } },
      { id: "bac-son",     name: "Văn hoá Bắc Sơn",     type: "van-hoa",  date: { text: "niên đại sẽ bổ sung" } },
      { id: "phung-nguyen", name: "Phùng Nguyên",       type: "van-hoa",  region: "bac-bo", date: { from: -2000, to: -1500, approx: true } },
      { id: "dong-dau",    name: "Đồng Đậu",            type: "van-hoa",  region: "bac-bo", date: { from: -1500, to: -1000, approx: true } },
      { id: "go-mun",      name: "Gò Mun",              type: "van-hoa",  region: "bac-bo", date: { from: -1000, to: -700, approx: true } }
    ]
  },
  {
    id: "ii", roman: "II", short: "Dựng nước",
    title: "Thời dựng nước và các trung tâm văn hoá cổ",
    rangeLabel: "Ba khu vực, thời gian giao nhau",
    scale: [-1000, 700], groupBy: "region",
    entries: [
      { id: "dong-son", name: "Văn hoá Đông Sơn", type: "van-hoa",  region: "bac-bo", date: { from: -700, to: 100, approx: true } },
      { id: "van-lang", name: "Văn Lang",         type: "nha-nuoc", region: "bac-bo", date: { text: "khoảng thế kỷ VII – III TCN" }, bar: [-650, -258] },
      { id: "au-lac",   name: "Âu Lạc",           type: "nha-nuoc", region: "bac-bo", date: { text: "thế kỷ III – II TCN" }, bar: [-257, -179] },
      { id: "hong-bang", name: "Thời Hồng Bàng (truyền thuyết)", type: "giai-doan", region: "bac-bo", date: { text: "theo truyền thuyết, từ năm 2879 TCN" }, bar: [-1000, -650], startsBefore: true,
        note: "Truyền thuyết kể Kinh Dương Vương lập nước Xích Quỷ năm 2879 TCN; Lạc Long Quân lấy Âu Cơ sinh trăm con, gốc tích chữ “Bách Việt”. Các tộc Việt sống rải từ nam sông Dương Tử xuống Thanh Hoá, chưa có nhà nước chung." },

      { id: "sa-huynh", name: "Văn hoá Sa Huỳnh", type: "van-hoa", region: "mien-trung", date: { from: -1000, to: 200, approx: true } },
      { id: "cham-pa",  name: "Chăm Pa",          type: "nhanh",   region: "mien-trung", date: { text: "từ cuối thế kỷ II, kéo dài qua nhiều chương" }, bar: [192, 700], continues: true },

      { id: "dong-nai", name: "Văn hoá Đồng Nai", type: "van-hoa", region: "nam-bo", date: { text: "trước Công nguyên" }, bar: [-1000, 0], startsBefore: true },
      { id: "oc-eo",    name: "Văn hoá Óc Eo",    type: "van-hoa", region: "nam-bo", date: { century: [1, 7] }, bar: [1, 650] },
      { id: "phu-nam",  name: "Phù Nam",          type: "nhanh",   region: "nam-bo", date: { century: [1, 7] }, bar: [1, 650] }
    ]
  },
  {
    id: "iii", roman: "III", short: "Bắc thuộc",
    title: "Bắc thuộc và các thời kỳ giành quyền tự chủ",
    rangeLabel: "Đến chiến thắng Bạch Đằng, 938",
    scale: [-179, 938],
    entries: [
      { id: "bac-thuoc",     name: "Thời Bắc thuộc",       type: "giai-doan",  date: { text: "đến năm 938" }, bar: [-179, 938] },
      { id: "trieu", name: "Nhà Triệu, nước Nam Việt", type: "trieu-dai", date: { from: -179, to: -111 },
        note: "Triệu Đà đánh chiếm Âu Lạc năm 179 TCN, sáp nhập vào nước Nam Việt (đô Phiên Ngung, nay là Quảng Châu), chia thành hai quận Giao Chỉ, Cửu Chân. Năm 111 TCN nhà Hán diệt nhà Triệu." },
      { id: "bac-thuoc-1", name: "Bắc thuộc lần thứ nhất", type: "giai-doan", date: { from: -179, to: 40 },
        note: "Sử cũ tính từ khi Triệu Đà chiếm Âu Lạc (179 TCN), nhiều sử gia ngày nay tính từ khi nhà Hán diệt nhà Triệu (111 TCN). Kết thúc khi Hai Bà Trưng khởi nghĩa năm 40." },
      { id: "bac-thuoc-2", name: "Bắc thuộc lần thứ hai", type: "giai-doan", date: { from: 43, to: 544 },
        note: "Từ khi Mã Viện dập tắt khởi nghĩa Hai Bà Trưng (43), qua các triều Đông Hán, Ngô, Tấn, Tống, Tề, Lương; có khởi nghĩa Bà Triệu (248). Kết thúc khi Lý Bí lập nước Vạn Xuân (544)." },
      { id: "bac-thuoc-3", name: "Bắc thuộc lần thứ ba", type: "giai-doan", date: { from: 602, to: 905 },
        note: "Nhà Tuỳ rồi nhà Đường đô hộ, đặt An Nam đô hộ phủ; có các cuộc khởi nghĩa Mai Thúc Loan, Phùng Hưng. Kết thúc khi Khúc Thừa Dụ giành quyền tự chủ (905)." },
      { id: "hai-ba-trung",  name: "Hai Bà Trưng",         type: "khoi-nghia", date: { from: 40, to: 43 } },
      { id: "ba-trieu",      name: "Khởi nghĩa Bà Triệu",  type: "khoi-nghia", date: { at: 248 } },
      { id: "van-xuan",      name: "Nước Vạn Xuân",        type: "nha-nuoc",   date: { from: 544, to: 602 } },
      { id: "mai-thuc-loan", name: "Mai Thúc Loan",        type: "khoi-nghia", date: { century: [8, 8] }, bar: [713, 722] },
      { id: "phung-hung",    name: "Phùng Hưng",           type: "khoi-nghia", date: { century: [8, 8] }, bar: [766, 791] },
      { id: "ho-khuc",       name: "Thời tự chủ của họ Khúc", type: "giai-doan", date: { from: 905, to: 930 } },
      { id: "duong-dinh-nghe", name: "Dương Đình Nghệ",    type: "giai-doan",  date: { from: 931, to: 937 } },
      { id: "bach-dang-938", name: "Chiến thắng Bạch Đằng", type: "su-kien",   date: { at: 938 }, turning: true }
    ]
  },
  {
    id: "iv", roman: "IV", short: "Buổi đầu độc lập",
    title: "Buổi đầu quốc gia độc lập",
    rangeLabel: "939 – 1009",
    scale: [939, 1009],
    entries: [
      { id: "ngo",      name: "Nhà Ngô",                      type: "trieu-dai", date: { from: 939, to: 965 } },
      { id: "su-quan",  name: "Phân tranh các sứ quân",       type: "giai-doan", date: { from: 965, to: 968 } },
      { id: "dinh",     name: "Nhà Đinh",                     type: "trieu-dai", date: { from: 968, to: 980 } },
      { id: "tien-le",  name: "Nhà Tiền Lê",                  type: "trieu-dai", date: { from: 980, to: 1009 } }
    ]
  },
  {
    id: "v", roman: "V", short: "Lý đến Lê sơ",
    title: "Từ nhà Lý đến Lê sơ",
    rangeLabel: "1009 – 1527",
    scale: [1009, 1527],
    compare: ["ly-nam", "tran-nam", "mu"], /* tình huống đối chiếu mặc định: bộ A, bộ B, chi tiết */
    entries: [
      { id: "ly",        name: "Nhà Lý",            type: "trieu-dai",  date: { from: 1009, to: 1225 } },
      { id: "chong-tong", name: "Kháng chiến chống Tống", type: "su-kien", date: { from: 1075, to: 1077 },
        note: "Lý Thường Kiệt đem quân đánh chặn trước ở Ung, Khâm, Liêm (1075), rồi lập phòng tuyến sông Như Nguyệt đẩy lui quân Tống (1077). Bài thơ Nam quốc sơn hà gắn với trận này." },
      { id: "tran",      name: "Nhà Trần",          type: "trieu-dai",  date: { from: 1225, to: 1400 } },
      { id: "ho",        name: "Nhà Hồ",            type: "trieu-dai",  date: { from: 1400, to: 1407 } },
      { id: "thuoc-minh", name: "Giai đoạn thuộc Minh", type: "giai-doan", date: { from: 1407, to: 1427 } },
      { id: "hau-tran",  name: "Nhà Hậu Trần",      type: "trieu-dai",  date: { from: 1407, to: 1414 } },
      { id: "lam-son",   name: "Khởi nghĩa Lam Sơn", type: "khoi-nghia", date: { from: 1418, to: 1427 } },
      { id: "le-so",     name: "Nhà Lê sơ",         type: "trieu-dai",  date: { from: 1428, to: 1527 } },
      { id: "binh-chiem-1471", name: "Lê Thánh Tông đánh Chiêm Thành", type: "su-kien", date: { at: 1471 },
        note: "Năm 1471, Lê Thánh Tông chiếm kinh đô Đồ Bàn (Vijaya), lập thừa tuyên Quảng Nam tới đèo Cù Mông; năm 1479 đánh Lão Qua (Lan Xang), nhập Bồn Man thành phủ Trấn Ninh." }
    ]
  },
  {
    id: "vi", roman: "VI", short: "Mạc, Lê Trung Hưng, Tây Sơn",
    title: "Nhà Mạc, Lê Trung Hưng và Tây Sơn",
    rangeLabel: "1527 – 1802",
    scale: [1527, 1802],
    entries: [
      { id: "mac",           name: "Nhà Mạc ở Thăng Long", type: "trieu-dai", date: { from: 1527, to: 1592 } },
      { id: "mac-cao-bang",  name: "Nhà Mạc ở Cao Bằng",   type: "giai-doan", date: { text: "sau năm 1592, sẽ bổ sung" }, bar: [1592, 1677] },
      { id: "le-trung-hung", name: "Nhà Lê Trung Hưng",    type: "trieu-dai", date: { from: 1533, to: 1788 }, note: "Mốc 1533–1788 theo quy ước trưng bày đã chọn." },
      { id: "dang-ngoai",    name: "Đàng Ngoài: vua Lê, chúa Trịnh", type: "khu-vuc", region: "dang-ngoai", date: { century: [17, 18] }, bar: [1545, 1788] },
      { id: "dang-trong",    name: "Đàng Trong: các chúa Nguyễn",    type: "khu-vuc", region: "dang-trong", date: { century: [17, 18] }, bar: [1558, 1777] },
      { id: "phong-trao-tay-son", name: "Phong trào Tây Sơn", type: "phong-trao", date: { from: 1771, to: 1778 } },
      { id: "tay-son",       name: "Triều Tây Sơn",        type: "trieu-dai", date: { from: 1778, to: 1802 } },
      { id: "nam-bac-trieu", name: "Nam – Bắc triều", type: "giai-doan", date: { from: 1533, to: 1592 },
        note: "Nam triều (vua Lê, Nguyễn Kim rồi Trịnh Kiểm nắm quyền) giữ Thanh Hoá trở vào; Bắc triều nhà Mạc giữ Thăng Long. Giao tranh hơn 50 năm, đến 1592 Trịnh Tùng lấy lại Thăng Long." },
      { id: "trinh-nguyen", name: "Trịnh – Nguyễn phân tranh", type: "su-kien", date: { from: 1627, to: 1672 },
        note: "Bảy lần giao tranh lớn giữa chúa Trịnh và chúa Nguyễn quanh Quảng Bình, Nghệ An; chúa Nguyễn đắp luỹ Trường Dục, luỹ Thầy. Năm 1672 ngưng chiến, lấy sông Gianh làm ranh giới hơn 100 năm." },
      { id: "dang-trong-mo-coi", name: "Đàng Trong mở cõi, Hà Tiên", type: "giai-doan", region: "dang-trong", date: { from: 1658, to: 1757 },
        note: "Chúa Nguyễn lập dinh ở Mô Xoài (1658), trấn Thuận Thành (1693), phủ Gia Định (1698); Mạc Cửu dâng đất Hà Tiên (1708); đến 1757 có trọn đất Nam Bộ." },
      { id: "dai-pha-thanh", name: "Quang Trung đại phá quân Thanh", type: "su-kien", date: { at: 1789 },
        note: "Tết Kỷ Dậu 1789, vua Quang Trung thần tốc ra Bắc, phá 29 vạn quân Thanh ở Ngọc Hồi – Đống Đa, giải phóng Thăng Long." }
    ]
  },
  {
    id: "vii", roman: "VII", short: "Triều Nguyễn",
    title: "Triều Nguyễn và những biến đổi đến năm 1945",
    rangeLabel: "1802 – 1945",
    scale: [1802, 1945],
    entries: [
      { id: "nguyen",    name: "Triều Nguyễn", type: "trieu-dai", date: { from: 1802, to: 1945 } },
      { id: "thuoc-dia", name: "Bối cảnh thuộc địa, đô thị và giao thoa phục trang", type: "boi-canh", date: { text: "nửa sau thế kỷ XIX – 1945" }, bar: [1858, 1945] },
      { id: "tran-tay", name: "Trấn Tây thành", type: "giai-doan", date: { from: 1835, to: 1841 },
        note: "Sau khi đẩy lui quân Xiêm, Minh Mạng đặt Trấn Tây thành ở Chân Lạp (Nam Vang), cai trị trực tiếp; năm 1841 Thiệu Trị rút quân về An Giang." },
      { id: "phap-xam-luoc", name: "Pháp xâm lược", type: "su-kien", date: { from: 1858, to: 1884 },
        note: "Pháp nổ súng ở Đà Nẵng (1858), chiếm Gia Định (1859), ba tỉnh miền Đông (1862), cả Nam Kỳ (1867 – 1874), đánh Bắc Kỳ (1873, 1882); Hoà ước Giáp Thân (1884) đặt nền bảo hộ trên cả nước." },
      { id: "can-vuong", name: "Phong trào Cần Vương", type: "phong-trao", date: { from: 1885, to: 1896 },
        note: "Sau trận kinh thành Huế (1885), vua Hàm Nghi ra chiếu Cần Vương; các cuộc khởi nghĩa Ba Đình, Bãi Sậy, Hương Khê (Phan Đình Phùng, đến 1896)." },
      { id: "dong-duong", name: "Liên bang Đông Dương", type: "giai-doan", date: { from: 1887, to: 1945 },
        note: "Pháp lập Liên bang Đông Dương (1887) gồm Nam Kỳ, Trung Kỳ, Bắc Kỳ, Cao Miên, năm 1899 thêm Lào; vẽ lại ranh giới các xứ và biên giới với nhà Thanh." }
    ]
  },
  {
    id: "viii", roman: "VIII", short: "1945 – 1975",
    title: "Trang phục Việt Nam 1945 – 1975",
    rangeLabel: "1945 – 1975",
    scale: [1945, 1975], last: true,
    entries: [
      { id: "1945-1954", name: "Sau Cách mạng Tháng Tám và kháng chiến chống Pháp", type: "giai-doan", date: { from: 1945, to: 1954 } },
      { id: "1954-1975", name: "Đời sống, vùng miền và kháng chiến", type: "giai-doan", date: { from: 1954, to: 1975 } },
      { id: "vndcch", name: "Việt Nam Dân chủ Cộng hoà", type: "nha-nuoc", date: { from: 1945, to: 1976 },
        note: "Lập ngày 2/9/1945 sau Cách mạng Tháng Tám, thủ đô Hà Nội. Kháng chiến chống Pháp 1946 – 1954; sau Hiệp định Genève quản lý miền Bắc. Năm 1976 thống nhất thành Cộng hoà xã hội chủ nghĩa Việt Nam." },
      { id: "quoc-gia-vn", name: "Quốc gia Việt Nam (Bảo Đại)", type: "nha-nuoc", date: { from: 1949, to: 1955 },
        note: "Pháp lập theo Hiệp định Élysée (1949), Bảo Đại làm quốc trưởng, nằm trong Liên hiệp Pháp. Năm 1955 Ngô Đình Diệm phế Bảo Đại qua trưng cầu dân ý, lập Việt Nam Cộng hoà." },
      { id: "vnch", name: "Việt Nam Cộng hoà", type: "nha-nuoc", date: { from: 1955, to: 1975 },
        note: "Chính quyền ở miền Nam từ vĩ tuyến 17 trở vào, thủ đô Sài Gòn, có Mỹ hậu thuẫn. Kết thúc ngày 30/4/1975." },
      { id: "cmlt", name: "Chính phủ Cách mạng lâm thời Cộng hoà miền Nam Việt Nam", type: "nha-nuoc", date: { from: 1969, to: 1976 },
        note: "Lập tháng 6/1969 từ Mặt trận Dân tộc Giải phóng miền Nam (1960), dự Hội nghị Paris; tiếp quản miền Nam sau 30/4/1975 đến khi thống nhất năm 1976." },
      { id: "dien-bien-phu", name: "Chiến thắng Điện Biên Phủ", type: "su-kien", date: { at: 1954 },
        note: "Ngày 7/5/1954, quân đội nhân dân Việt Nam hạ tập đoàn cứ điểm Điện Biên Phủ, buộc Pháp ký Hiệp định Genève, kết thúc chiến tranh Đông Dương lần thứ nhất." },
      { id: "thong-nhat", name: "Thống nhất đất nước", type: "su-kien", date: { from: 1975, to: 1976 },
        note: "Ngày 30/4/1975 chiến tranh kết thúc; ngày 2/7/1976 Quốc hội đặt tên nước là Cộng hoà xã hội chủ nghĩa Việt Nam." }
    ]
  }
];
