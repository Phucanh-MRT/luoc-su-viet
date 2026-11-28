/* NẾP VIỆT — DỮ LIỆU BỘ SƯU TẬP (bộ đồ, hiện vật, ảnh)
   Mỗi phần tử là MỘT bộ có thẻ riêng, ảnh riêng, đường dẫn riêng (#/bo/<id>).

   id        đường dẫn, không dấu, không trùng
   chapter   id chương trong data/timeline.js      entry  id mốc/triều đại trong chương đó
   kind      "nam" | "nu" | "hien-vat"
   region    (tuỳ chọn) id khu vực trong NV.regions
   pair      (tuỳ chọn) id bộ đi cặp, để đổi Nam/Nữ ngay trong trang xem
   ratio     [rộng, cao] của ảnh toàn thân. Khung ảnh giữ đúng tỷ lệ này và KHÔNG cắt ảnh.
   tint      sắc vải chủ đạo (hex). Giao diện lấy màu này làm dấu hiệu của bộ đang xem.
   motif     kiểu đường diềm giữ chỗ: "cheo" | "cham" | "song" | "ke"
             Khi có ảnh thật, đặt motifSrc: "assets/…/diem.jpg" để dùng đúng đường diềm của bộ đồ.
   views     chỉ khai báo góc nhìn CÓ ẢNH. Ví dụ:
               views: { truoc: { src: "assets/ly/nam-truoc.jpg" }, sau: { src: "assets/ly/nam-sau.jpg" } }
             Hiện vật một ảnh: views: { truoc: { src: "…" } }  → trang tự dùng bố cục một ảnh lớn.
             src: null  → hiện khung giữ chỗ (ph mô tả khung giữ chỗ, xoá ph khi đã có ảnh).
   details   các ô cận cảnh. name đặt đúng tên đối tượng (mũ, đai trán, cổ áo, phủ vai…).
               view   góc nhìn mà ô này thuộc về
               region [x, y, rộng, cao] tính theo % của ảnh toàn thân: vùng được phóng
               src    (tuỳ chọn) ảnh chụp cận riêng. Có src thì dùng ảnh đó thay cho vùng phóng.
   description, sources   để rỗng thì khu vực mô tả tự thu gọn.
               sources: [{ label: "Tên tư liệu", url: "https://…" }]
*/
window.NV = window.NV || {};

NV.kinds = { "nam": "Trang phục nam", "nu": "Trang phục nữ", "hien-vat": "Hiện vật" };
/* Tầng lớp xã hội (trường "class" của mỗi bộ). Thứ tự ở đây là thứ tự hiển thị. */
NV.classes = { "vua": "Vua chúa, hoàng tộc", "quan": "Quan lại", "dan": "Dân thường", "linh": "Quân đội" };
NV.viewNames = { "truoc": "Mặt trước", "sau": "Mặt sau" };

/* Bộ mở đầu trang chủ và ba lối "Nhìn gần" */
NV.home = {
  /* Slide ở màn hình đầu. Ảnh khổ ngang 16:9. chapter: id chương mở khi bấm ảnh. */
  slides: [
    { video: "assets/slide/mo-dau.mp4", src: "assets/slide/mo-dau.jpg", era: "Xuyên không qua các thời kỳ", alt: "Video mở đầu: người xưa trong đình làng, cung điện, ruộng lúa gặp đồ vật hiện đại như tivi, ô tô, máy bán nước" },
    { src: "assets/slide/dong-son.jpg",      era: "Văn hoá Đông Sơn", chapter: "ii",  alt: "Hai bộ trang phục Đông Sơn trên giá tre giữa rừng: váy chàm nữ, mũ lông chim và tấm da thú của nam" },
    { src: "assets/slide/cham-pa.jpg",       era: "Chăm Pa",          chapter: "ii",  alt: "Trang phục hoàng hậu và vua Chăm Pa trên giá gỗ trước tháp gạch kiểu Mỹ Sơn" },
    { src: "assets/slide/bac-thuoc.jpg",     era: "Thời Bắc thuộc",   chapter: "iii", alt: "Áo gấm vàng, váy chàm và guốc mũi cong của Bà Triệu cạnh áo chui đầu, khố nâu của dân nam Giao Chỉ, giữa rừng núi" },
    { src: "assets/slide/dinh-tien-le.jpg",  era: "Đinh – Tiền Lê",    chapter: "iv",  alt: "Quân phục lính Thập đạo mũ da bốn mảnh, khiên gỗ, giáo tre và áo bào vóc đỏ của vua Lê Đại Hành trước cổng đá Hoa Lư" },
    { src: "assets/slide/ly.jpg",            era: "Nhà Lý",           chapter: "v",   alt: "Áo đối khâm hồng nhạt của nữ và áo viên lĩnh trắng, mũ Phốc Đầu của nam trong sân đình" },
    { src: "assets/slide/tran.jpg",          era: "Nhà Trần",         chapter: "v",   alt: "Áo xanh ngọc nhạt kèm quạt tròn của nữ và áo bào vàng nghệ, mũ đen của nam giữa hai cột đá chạm rồng" },
    { src: "assets/slide/ho.jpg",            era: "Nhà Hồ",           chapter: "v",   alt: "Áo bào tía hẹp tay, mũ đen và giày Tích đỏ của quan văn cạnh áo lục hẹp tay của quan võ trước cổng đá thành nhà Hồ" },
    { src: "assets/slide/le-so.jpg",         era: "Nhà Lê sơ",        chapter: "v",   alt: "Lễ phục Vĩ Địch xanh sẫm thêu chim trĩ và áo bào đỏ bổ tử tiên hạc, mũ Ô Sa trong sân điện đá" },
    { src: "assets/slide/mac.jpg",           era: "Nhà Mạc",          chapter: "vi",  alt: "Váy đỏ quây ngang ngực, áo đối khâm xanh lục của công chúa và triều phục vàng, mũ chữ Vương, tế tất ba lớp của vua Mạc dưới gốc đa sân chùa" },
    { src: "assets/slide/le-trung-hung.jpg", era: "Lê Trung Hưng",    chapter: "vi",  alt: "Lễ phục nữ màu lam thêu hoa kèm mũ vàng, áo bào đỏ có bổ tử và mũ cánh chuồn của nam" },
    { src: "assets/slide/dang-ngoai.jpg",    era: "Đàng Ngoài",       chapter: "vi",  alt: "Áo dài nâu hồng tay rộng, khăn đen của nam và áo đỏ sọc vàng ngoài áo lót trắng, khay trầu sơn son của nữ theo tranh khắc của Samuel Baron, trong sân đình có cây đa" },
    { src: "assets/slide/dang-trong.jpg",    era: "Đàng Trong",       chapter: "vi",  alt: "Áo dài xanh xám tay rộng, mũ đen thân cao, quạt giấy của nam và nhiều lớp áo lụa sọc đỏ, chàm, vàng của nữ theo tranh khắc của Borri, trên hiên nhà gỗ cổ Hội An" },
    { src: "assets/slide/tay-son.jpg",       era: "Tây Sơn",          chapter: "vi",  alt: "Quân phục lính Tây Sơn nón đỏ và long bào đỏ, mũ Xung Thiên của vua Quang Trung trước sân đình, cờ đỏ" },
    { src: "assets/slide/nguyen.jpg",        era: "Triều Nguyễn",     chapter: "vii", alt: "Mãng bào đen thêu rồng của nam và áo Nhật Bình đỏ với khăn vành xanh của nữ" },
    { src: "assets/slide/minh-mang.jpg",     era: "Thời Minh Mạng",   chapter: "vii", alt: "Quân phục duyệt binh vàng thêu rồng, vân kiên thiên thanh của vua Minh Mạng và áo nỉ đỏ tay lục, nón nứa vàng cắm lông gà của tỉnh binh trước Ngọ Môn Huế" },
    { src: "assets/slide/thuoc-dia.jpg",     era: "Thời thuộc địa",   chapter: "vii", alt: "Áo dài Le Mur hồng đào cổ lá sen và khăn xếp, áo the đen, ô đen trên hiên nhà phố cổ Hà Nội tường vàng cửa chớp xanh" },
    { src: "assets/slide/khang-chien.jpg",   era: "1945 – 1954",      chapter: "viii", alt: "Áo cánh nâu, nón lá, đòn gánh của dân công nữ và quân phục bộ đội Việt Minh trước nhà tranh" },
    { src: "assets/slide/chong-my.jpg",      era: "1954 – 1975",      chapter: "viii", alt: "Áo bà ba đen, khăn rằn, nón lá của nữ du kích và quân phục xanh lá, mũ cối của lính Quân giải phóng, dép lốp, trước nhà lá dừa nước bên kênh miền Tây" }
  ],
  hero: { garment: "nguyen-nam", detail: "nguc-ao", label: "Xem rồng thêu trên ngực áo" },
  closeUps: [
    { garment: "dong-son-nam",     detail: "mu",       label: "Mũ lông chim Đông Sơn" },
    { garment: "ly-nam",           detail: "mu",       label: "Mũ thời Lý" },
    { garment: "le-trung-hung-nu", detail: "phu-vai",  label: "Diềm phủ vai nữ Lê Trung Hưng" }
  ]
};

NV.garments = [
  /* Quân phục theo video "Quân phục Quân đội Nhân dân Việt Nam 1944 – 2020" (28/11/2026) */
  {
    id: "vntt-gpq-1944",
    chapter: "viii",
    entry: "1945-1954",
    kind: "nam",
    "class": "linh",
    title: "Việt Nam Tuyên truyền Giải phóng quân 1944",
    subtitle: "Tiền thân Quân đội Nhân dân",
    ratio: [421, 680],
    tint: "#1e1e1e",
    motif: "cham",
    views: {
      truoc: { src: "assets/vntt-gpq-1944/truoc.jpg" },
      sau: { src: "assets/vntt-gpq-1944/sau.jpg" }
    },
    details: [
      { id: "mu-noi-den", name: "Mũ nồi đen", view: "truoc", region: [30, 0, 40, 16], src: "assets/vntt-gpq-1944/ct-1.jpg" },
      { id: "bao-dan-da", name: "Bao đạn da", view: "truoc", region: [30, 0, 40, 16], src: "assets/vntt-gpq-1944/ct-2.jpg" },
      { id: "cuc-ao-canh-den", name: "Hàng cúc áo cánh đen", view: "truoc", region: [30, 0, 40, 16], src: "assets/vntt-gpq-1944/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "si-quan-ve-quoc-doan-1946",
    chapter: "viii",
    entry: "1945-1954",
    kind: "nam",
    "class": "linh",
    title: "Sĩ quan Vệ quốc đoàn 1946",
    subtitle: "Kháng chiến chống Pháp",
    ratio: [422, 680],
    tint: "#c9a23a",
    motif: "cham",
    views: {
      truoc: { src: "assets/si-quan-ve-quoc-doan-1946/truoc.jpg" },
      sau: { src: "assets/si-quan-ve-quoc-doan-1946/sau.jpg" }
    },
    details: [
      { id: "ca-lo-vien-do", name: "Mũ ca lô viền đỏ", view: "truoc", region: [30, 0, 40, 16], src: "assets/si-quan-ve-quoc-doan-1946/ct-1.jpg" },
      { id: "phu-hieu-co-do", name: "Phù hiệu cổ nỉ đỏ", view: "truoc", region: [30, 0, 40, 16], src: "assets/si-quan-ve-quoc-doan-1946/ct-2.jpg" },
      { id: "ca-vat-kaki", name: "Cà vạt kaki", view: "truoc", region: [30, 0, 40, 16], src: "assets/si-quan-ve-quoc-doan-1946/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "dan-quan-tran-thu-1947",
    chapter: "viii",
    entry: "1945-1954",
    kind: "nam",
    "class": "linh",
    title: "Dân quân mặc áo trấn thủ 1947",
    subtitle: "Kháng chiến chống Pháp",
    ratio: [421, 680],
    tint: "#6b6a48",
    motif: "cham",
    views: {
      truoc: { src: "assets/dan-quan-tran-thu-1947/truoc.jpg" },
      sau: { src: "assets/dan-quan-tran-thu-1947/sau.jpg" }
    },
    details: [
      { id: "mu-sat-tron", name: "Mũ sắt tròn", view: "truoc", region: [30, 0, 40, 16], src: "assets/dan-quan-tran-thu-1947/ct-1.jpg" },
      { id: "chan-o-tran-thu", name: "Đường chần áo trấn thủ", view: "truoc", region: [30, 0, 40, 16], src: "assets/dan-quan-tran-thu-1947/ct-2.jpg" },
      { id: "khan-quang-do", name: "Khăn quàng đỏ", view: "truoc", region: [30, 0, 40, 16], src: "assets/dan-quan-tran-thu-1947/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "tay-bac-1952",
    chapter: "viii",
    entry: "1945-1954",
    kind: "nam",
    "class": "linh",
    title: "Chiến sĩ Chiến dịch Tây Bắc 1952",
    subtitle: "Kháng chiến chống Pháp",
    ratio: [422, 680],
    tint: "#b89a5a",
    motif: "cham",
    views: {
      truoc: { src: "assets/tay-bac-1952/truoc.jpg" },
      sau: { src: "assets/tay-bac-1952/sau.jpg" }
    },
    details: [
      { id: "mu-nan-boc-luoi", name: "Mũ nan bọc lưới ngụy trang", view: "truoc", region: [30, 0, 40, 16], src: "assets/tay-bac-1952/ct-1.jpg" },
      { id: "xa-cap", name: "Xà cạp quấn ống chân", view: "truoc", region: [30, 0, 40, 16], src: "assets/tay-bac-1952/ct-2.jpg" },
      { id: "tui-dan-that-lung", name: "Túi đạn trên thắt lưng", view: "truoc", region: [30, 0, 40, 16], src: "assets/tay-bac-1952/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "dien-bien-phu-1954",
    chapter: "viii",
    entry: "1945-1954",
    kind: "nam",
    "class": "linh",
    title: "Chiến sĩ Điện Biên Phủ 1954",
    subtitle: "Kháng chiến chống Pháp",
    ratio: [421, 680],
    tint: "#c9a83a",
    motif: "cham",
    views: {
      truoc: { src: "assets/dien-bien-phu-1954/truoc.jpg" },
      sau: { src: "assets/dien-bien-phu-1954/sau.jpg" }
    },
    details: [
      { id: "mu-gai-la", name: "Mũ gài lá ngụy trang", view: "truoc", region: [30, 0, 40, 16], src: "assets/dien-bien-phu-1954/ct-1.jpg" },
      { id: "bang-dan-nguc", name: "Băng đạn vải đeo ngực", view: "truoc", region: [30, 0, 40, 16], src: "assets/dien-bien-phu-1954/ct-2.jpg" },
      { id: "dep-cao-su-1954", name: "Dép cao su", view: "truoc", region: [30, 0, 40, 16], src: "assets/dien-bien-phu-1954/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "si-quan-1958",
    chapter: "viii",
    entry: "1954-1975",
    kind: "nam",
    "class": "linh",
    title: "Sĩ quan Quân đội Nhân dân 1958",
    subtitle: "Miền Bắc",
    ratio: [421, 680],
    tint: "#4a5a30",
    motif: "cham",
    views: {
      truoc: { src: "assets/si-quan-1958/truoc.jpg" },
      sau: { src: "assets/si-quan-1958/sau.jpg" }
    },
    details: [
      { id: "mu-ke-pi", name: "Mũ kê-pi có quân hiệu", view: "truoc", region: [30, 0, 40, 16], src: "assets/si-quan-1958/ct-1.jpg" },
      { id: "cau-vai-quan-ham", name: "Cầu vai và phù hiệu cổ", view: "truoc", region: [30, 0, 40, 16], src: "assets/si-quan-1958/ct-2.jpg" },
      { id: "giay-da-den", name: "Giày da đen", view: "truoc", region: [30, 0, 40, 16], src: "assets/si-quan-1958/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "giai-phong-quan-1963",
    chapter: "viii",
    entry: "1954-1975",
    kind: "nam",
    "class": "linh",
    title: "Chiến sĩ Giải phóng quân 1963",
    subtitle: "Miền Nam",
    ratio: [462, 680],
    tint: "#2a2a26",
    motif: "cham",
    views: {
      truoc: { src: "assets/giai-phong-quan-1963/truoc.jpg" },
      sau: { src: "assets/giai-phong-quan-1963/sau.jpg" }
    },
    details: [
      { id: "mu-tai-beo-1963", name: "Mũ tai bèo", view: "truoc", region: [30, 0, 40, 16], src: "assets/giai-phong-quan-1963/ct-1.jpg" },
      { id: "khan-du-hoa", name: "Khăn dù hoa ngụy trang", view: "truoc", region: [30, 0, 40, 16], src: "assets/giai-phong-quan-1963/ct-2.jpg" },
      { id: "tui-dan-ba-ngan", name: "Túi đạn ba ngăn đeo ngực", view: "truoc", region: [30, 0, 40, 16], src: "assets/giai-phong-quan-1963/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "trung-doan-209-1968",
    chapter: "viii",
    entry: "1954-1975",
    kind: "nam",
    "class": "linh",
    title: "Chiến sĩ Trung đoàn 209, Chư Tan Kra 1968",
    subtitle: "Tây Nguyên 1968",
    ratio: [421, 680],
    tint: "#4a6a3a",
    motif: "cham",
    views: {
      truoc: { src: "assets/trung-doan-209-1968/truoc.jpg" },
      sau: { src: "assets/trung-doan-209-1968/sau.jpg" }
    },
    details: [
      { id: "mu-sat-boc-luoi", name: "Mũ sắt bọc lưới", view: "truoc", region: [30, 0, 40, 16], src: "assets/trung-doan-209-1968/ct-1.jpg" },
      { id: "ba-lo-coc", name: "Ba lô con cóc", view: "truoc", region: [30, 0, 40, 16], src: "assets/trung-doan-209-1968/ct-2.jpg" },
      { id: "that-lung-bao-dao", name: "Thắt lưng da và bao dao", view: "truoc", region: [30, 0, 40, 16], src: "assets/trung-doan-209-1968/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "nu-dan-quan-1970",
    chapter: "viii",
    entry: "1954-1975",
    kind: "nu",
    "class": "linh",
    title: "Nữ dân quân miền Bắc 1970",
    subtitle: "Miền Bắc",
    ratio: [421, 680],
    tint: "#6a4028",
    motif: "cham",
    views: {
      truoc: { src: "assets/nu-dan-quan-1970/truoc.jpg" },
      sau: { src: "assets/nu-dan-quan-1970/sau.jpg" }
    },
    details: [
      { id: "mu-coi-xanh", name: "Mũ cối xanh", view: "truoc", region: [30, 0, 40, 16], src: "assets/nu-dan-quan-1970/ct-1.jpg" },
      { id: "that-lung-bao-dan", name: "Thắt lưng có bao đạn", view: "truoc", region: [30, 0, 40, 16], src: "assets/nu-dan-quan-1970/ct-2.jpg" },
      { id: "ao-canh-nau-1970", name: "Áo cánh nâu", view: "truoc", region: [30, 0, 40, 16], src: "assets/nu-dan-quan-1970/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "lai-xe-559-1970",
    chapter: "viii",
    entry: "1954-1975",
    kind: "nam",
    "class": "linh",
    title: "Chiến sĩ lái xe Đoàn 559, Trường Sơn 1970",
    subtitle: "Đường Trường Sơn",
    ratio: [422, 680],
    tint: "#3a6a3a",
    motif: "cham",
    views: {
      truoc: { src: "assets/lai-xe-559-1970/truoc.jpg" },
      sau: { src: "assets/lai-xe-559-1970/sau.jpg" }
    },
    details: [
      { id: "mu-sat-quai-cam", name: "Mũ sắt có quai cằm", view: "truoc", region: [30, 0, 40, 16], src: "assets/lai-xe-559-1970/ct-1.jpg" },
      { id: "co-ao-tui-nguc", name: "Cổ áo và túi ngực", view: "truoc", region: [30, 0, 40, 16], src: "assets/lai-xe-559-1970/ct-2.jpg" },
      { id: "khoa-that-lung-vai", name: "Khoá thắt lưng vải", view: "truoc", region: [30, 0, 40, 16], src: "assets/lai-xe-559-1970/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "dac-cong-1973",
    chapter: "viii",
    entry: "1954-1975",
    kind: "nam",
    "class": "linh",
    title: "Chiến sĩ đặc công 1973",
    subtitle: "Miền Nam",
    ratio: [421, 680],
    tint: "#4a5a34",
    motif: "cham",
    views: {
      truoc: { src: "assets/dac-cong-1973/truoc.jpg" },
      sau: { src: "assets/dac-cong-1973/sau.jpg" }
    },
    details: [
      { id: "mu-tai-beo-ran-ri", name: "Mũ tai bèo rằn ri", view: "truoc", region: [30, 0, 40, 16], src: "assets/dac-cong-1973/ct-1.jpg" },
      { id: "vai-ran-ri", name: "Vải rằn ri ngụy trang", view: "truoc", region: [30, 0, 40, 16], src: "assets/dac-cong-1973/ct-2.jpg" },
      { id: "tui-dan-nguc-dc", name: "Túi đạn đeo ngực", view: "truoc", region: [30, 0, 40, 16], src: "assets/dac-cong-1973/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "bo-doi-1975",
    chapter: "viii",
    entry: "1954-1975",
    kind: "nam",
    "class": "linh",
    title: "Bộ đội giải phóng miền Nam 1975",
    subtitle: "Mùa xuân 1975",
    ratio: [421, 680],
    tint: "#2f6a35",
    motif: "cham",
    views: {
      truoc: { src: "assets/bo-doi-1975/truoc.jpg" },
      sau: { src: "assets/bo-doi-1975/sau.jpg" }
    },
    details: [
      { id: "mu-coi-boc-la", name: "Mũ cối bọc lá ngụy trang", view: "truoc", region: [30, 0, 40, 16], src: "assets/bo-doi-1975/ct-1.jpg" },
      { id: "ba-lo-vong-du", name: "Ba lô và võng dù cuộn", view: "truoc", region: [30, 0, 40, 16], src: "assets/bo-doi-1975/ct-2.jpg" },
      { id: "dep-lop-1975", name: "Dép lốp", view: "truoc", region: [30, 0, 40, 16], src: "assets/bo-doi-1975/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  /* Hiện vật, binh khí các thời (28/11/2026) */
  {
    id: "vu-khi-dong-son",
    chapter: "ii",
    entry: "dong-son",
    kind: "hien-vat",
    title: "Vũ khí đồng Đông Sơn",
    subtitle: "Văn hoá Đông Sơn",
    ratio: [780, 576],
    tint: "#3f6b5a",
    motif: "cham",
    views: {
      truoc: { src: "assets/vu-khi-dong-son/truoc.jpg" }
    },
    details: [
      { id: "dao-gam-chuoi-nguoi", name: "Dao găm chuôi hình người", view: "truoc", region: [0, 0, 50, 50], src: "assets/vu-khi-dong-son/ct-1.jpg" },
      { id: "riu-luoi-xeo-ds", name: "Rìu lưỡi xéo", view: "truoc", region: [0, 0, 50, 50], src: "assets/vu-khi-dong-son/ct-2.jpg" },
      { id: "giap-che-nguc-dong", name: "Giáp che ngực đồng", view: "truoc", region: [0, 0, 50, 50], src: "assets/vu-khi-dong-son/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "no-ten-co-loa",
    chapter: "ii",
    entry: "au-lac",
    kind: "hien-vat",
    title: "Nỏ và mũi tên đồng Cổ Loa",
    subtitle: "Âu Lạc",
    ratio: [909, 566],
    tint: "#5a4a30",
    motif: "cham",
    views: {
      truoc: { src: "assets/no-ten-co-loa/truoc.jpg" }
    },
    details: [
      { id: "lay-no-co-loa", name: "Lẫy nỏ đồng", view: "truoc", region: [0, 0, 50, 50], src: "assets/no-ten-co-loa/ct-1.jpg" },
      { id: "mui-ten-ba-canh", name: "Mũi tên ba cạnh", view: "truoc", region: [0, 0, 50, 50], src: "assets/no-ten-co-loa/ct-2.jpg" },
      { id: "khuon-duc-ten", name: "Khuôn đúc mũi tên", view: "truoc", region: [0, 0, 50, 50], src: "assets/no-ten-co-loa/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "trang-suc-cham-pa",
    chapter: "ii",
    entry: "cham-pa",
    kind: "hien-vat",
    title: "Trang sức vàng Chăm Pa",
    subtitle: "Chăm Pa",
    ratio: [933, 584],
    tint: "#c99a2e",
    motif: "cham",
    views: {
      truoc: { src: "assets/trang-suc-cham-pa/truoc.jpg" }
    },
    details: [
      { id: "vuong-mien-vang", name: "Vương miện vàng", view: "truoc", region: [0, 0, 50, 50], src: "assets/trang-suc-cham-pa/ct-1.jpg" },
      { id: "vong-tay-makara", name: "Vòng tay makara", view: "truoc", region: [0, 0, 50, 50], src: "assets/trang-suc-cham-pa/ct-2.jpg" },
      { id: "khuyen-tai-vang-cham", name: "Khuyên tai vàng", view: "truoc", region: [0, 0, 50, 50], src: "assets/trang-suc-cham-pa/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "binh-khi-ly",
    chapter: "v",
    entry: "ly",
    kind: "hien-vat",
    title: "Binh khí thời Lý",
    subtitle: "Nhà Lý",
    ratio: [1053, 664],
    tint: "#6a4a3a",
    motif: "cham",
    views: {
      truoc: { src: "assets/binh-khi-ly/truoc.jpg" }
    },
    details: [
      { id: "mu-dau-mau", name: "Mũ Đâu mâu", view: "truoc", region: [0, 0, 50, 50], src: "assets/binh-khi-ly/ct-1.jpg" },
      { id: "chuoi-kiem-cham-hoa", name: "Chuôi kiếm chạm hoa", view: "truoc", region: [0, 0, 50, 50], src: "assets/binh-khi-ly/ct-2.jpg" },
      { id: "khien-mat-ho", name: "Khiên mặt hổ", view: "truoc", region: [0, 0, 50, 50], src: "assets/binh-khi-ly/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "coc-bach-dang-1288",
    chapter: "v",
    entry: "tran",
    kind: "hien-vat",
    title: "Cọc gỗ và binh khí trận Bạch Đằng 1288",
    subtitle: "Nhà Trần",
    ratio: [891, 624],
    tint: "#3a2e26",
    motif: "cham",
    views: {
      truoc: { src: "assets/coc-bach-dang-1288/truoc.jpg" }
    },
    details: [
      { id: "dau-coc-vot-nhon", name: "Đầu cọc vót nhọn", view: "truoc", region: [0, 0, 50, 50], src: "assets/coc-bach-dang-1288/ct-1.jpg" },
      { id: "mo-neo-da", name: "Mỏ neo đá", view: "truoc", region: [0, 0, 50, 50], src: "assets/coc-bach-dang-1288/ct-2.jpg" },
      { id: "mui-giao-sat", name: "Mũi giáo sắt", view: "truoc", region: [0, 0, 50, 50], src: "assets/coc-bach-dang-1288/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "hoa-khi-le-so",
    chapter: "v",
    entry: "le-so",
    kind: "hien-vat",
    title: "Hoả khí thời Lê sơ",
    subtitle: "Nhà Lê sơ",
    ratio: [1042, 602],
    tint: "#7a6a4a",
    motif: "cham",
    views: {
      truoc: { src: "assets/hoa-khi-le-so/truoc.jpg" }
    },
    details: [
      { id: "bau-thuoc-lo-ngoi", name: "Bầu thuốc và lỗ ngòi", view: "truoc", region: [0, 0, 50, 50], src: "assets/hoa-khi-le-so/ct-1.jpg" },
      { id: "dan-tron-chi-da", name: "Đạn tròn chì, đá", view: "truoc", region: [0, 0, 50, 50], src: "assets/hoa-khi-le-so/ct-2.jpg" },
      { id: "duoi-ong-tra-can", name: "Đuôi ống tra cán gỗ", view: "truoc", region: [0, 0, 50, 50], src: "assets/hoa-khi-le-so/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "bach-binh-tay-son",
    chapter: "vi",
    entry: "tay-son",
    kind: "hien-vat",
    title: "Binh khí Tây Sơn theo Bách binh đồ",
    subtitle: "Tây Sơn",
    ratio: [918, 610],
    tint: "#8a2a22",
    motif: "cham",
    views: {
      truoc: { src: "assets/bach-binh-tay-son/truoc.jpg" }
    },
    details: [
      { id: "o-long-dao", name: "Ô Long đao", view: "truoc", region: [0, 0, 50, 50], src: "assets/bach-binh-tay-son/ct-1.jpg" },
      { id: "kich-luoi-trang-khuyet", name: "Kích lưỡi trăng khuyết", view: "truoc", region: [0, 0, 50, 50], src: "assets/bach-binh-tay-son/ct-2.jpg" },
      { id: "ong-phun-lua", name: "Ống phun lửa", view: "truoc", region: [0, 0, 50, 50], src: "assets/bach-binh-tay-son/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "than-cong-nguyen",
    chapter: "vii",
    entry: "nguyen",
    kind: "hien-vat",
    title: "Súng thần công và binh khí triều Nguyễn",
    subtitle: "Triều Nguyễn",
    ratio: [935, 576],
    tint: "#6a5a3a",
    motif: "cham",
    views: {
      truoc: { src: "assets/than-cong-nguyen/truoc.jpg" }
    },
    details: [
      { id: "quai-sung-hinh-rong", name: "Quai súng hình rồng", view: "truoc", region: [0, 0, 50, 50], src: "assets/than-cong-nguyen/ct-1.jpg" },
      { id: "sung-dieu-thuong", name: "Súng điểu thương", view: "truoc", region: [0, 0, 50, 50], src: "assets/than-cong-nguyen/ct-2.jpg" },
      { id: "chuoi-guom-cham-rong", name: "Chuôi gươm chạm rồng", view: "truoc", region: [0, 0, 50, 50], src: "assets/than-cong-nguyen/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "an-hot-nguyen",
    chapter: "vii",
    entry: "nguyen",
    kind: "hien-vat",
    title: "Ấn và hốt triều Nguyễn",
    subtitle: "Triều Nguyễn",
    ratio: [892, 579],
    tint: "#c99a2e",
    motif: "cham",
    views: {
      truoc: { src: "assets/an-hot-nguyen/truoc.jpg" }
    },
    details: [
      { id: "num-an-hinh-rong", name: "Núm ấn hình rồng", view: "truoc", region: [0, 0, 50, 50], src: "assets/an-hot-nguyen/ct-1.jpg" },
      { id: "hot-nga", name: "Hốt ngà", view: "truoc", region: [0, 0, 50, 50], src: "assets/an-hot-nguyen/ct-2.jpg" },
      { id: "kim-sach-la-vang", name: "Kim sách lá vàng", view: "truoc", region: [0, 0, 50, 50], src: "assets/an-hot-nguyen/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "vu-khi-chong-phap",
    chapter: "viii",
    entry: "1945-1954",
    kind: "hien-vat",
    title: "Vũ khí tự tạo kháng chiến chống Pháp",
    subtitle: "Kháng chiến chống Pháp",
    ratio: [850, 574],
    tint: "#6a5a40",
    motif: "cham",
    views: {
      truoc: { src: "assets/vu-khi-chong-phap/truoc.jpg" }
    },
    details: [
      { id: "gay-tam-vong", name: "Gậy tầm vông", view: "truoc", region: [0, 0, 50, 50], src: "assets/vu-khi-chong-phap/ct-1.jpg" },
      { id: "ma-tau", name: "Mã tấu", view: "truoc", region: [0, 0, 50, 50], src: "assets/vu-khi-chong-phap/ct-2.jpg" },
      { id: "luu-dan-chay", name: "Lựu đạn chày", view: "truoc", region: [0, 0, 50, 50], src: "assets/vu-khi-chong-phap/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "quan-trang-chong-my",
    chapter: "viii",
    entry: "1954-1975",
    kind: "hien-vat",
    title: "Quân trang thời kháng chiến chống Mỹ",
    subtitle: "Kháng chiến chống Mỹ",
    ratio: [785, 479],
    tint: "#4a5a3a",
    motif: "cham",
    views: {
      truoc: { src: "assets/quan-trang-chong-my/truoc.jpg" }
    },
    details: [
      { id: "dep-cao-su", name: "Dép cao su", view: "truoc", region: [0, 0, 50, 50], src: "assets/quan-trang-chong-my/ct-1.jpg" },
      { id: "bi-dong-ba-lo", name: "Bi đông và ba lô", view: "truoc", region: [0, 0, 50, 50], src: "assets/quan-trang-chong-my/ct-2.jpg" },
      { id: "vong-du", name: "Võng dù", view: "truoc", region: [0, 0, 50, 50], src: "assets/quan-trang-chong-my/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  /* Bổ sung theo sách tranh Việt phục và Đại Việt Cổ Phong (28/11/2026) */
  {
    id: "tuong-gom-ly",
    chapter: "v",
    entry: "ly",
    kind: "nam",
    "class": "quan",
    title: "Áo hai lớp theo tượng gốm thời Lý",
    subtitle: "Nhà Lý",
    ratio: [403, 650],
    tint: "#8a5a2a",
    motif: "cham",
    views: {
      truoc: { src: "assets/tuong-gom-ly/truoc.jpg" },
      sau: { src: "assets/tuong-gom-ly/sau.jpg" }
    },
    details: [
      { id: "hai-lop-co-ao", name: "Hai lớp cổ áo", view: "truoc", region: [30, 0, 40, 16], src: "assets/tuong-gom-ly/ct-1.jpg" },
      { id: "te-tat-ly", name: "Tế tất", view: "truoc", region: [30, 0, 40, 16], src: "assets/tuong-gom-ly/ct-2.jpg" },
      { id: "giay-mui-sen-ly", name: "Giày mũi sen", view: "truoc", region: [30, 0, 40, 16], src: "assets/tuong-gom-ly/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "vu-nu-ly",
    chapter: "v",
    entry: "ly",
    kind: "nu",
    "class": "dan",
    title: "Vũ nữ thời Lý theo phù điêu tháp Chương Sơn",
    subtitle: "Nhà Lý",
    ratio: [517, 679],
    tint: "#c04a5a",
    motif: "cham",
    views: {
      truoc: { src: "assets/vu-nu-ly/truoc.jpg" },
      sau: { src: "assets/vu-nu-ly/sau.jpg" }
    },
    details: [
      { id: "trang-suc-bui-toc", name: "Trang sức búi tóc", view: "truoc", region: [30, 0, 40, 16], src: "assets/vu-nu-ly/ct-1.jpg" },
      { id: "dai-phi-bach", name: "Dải phi bạch", view: "truoc", region: [30, 0, 40, 16], src: "assets/vu-nu-ly/ct-2.jpg" },
      { id: "giay-mui-sen-vu-nu", name: "Giày mũi sen", view: "truoc", region: [30, 0, 40, 16], src: "assets/vu-nu-ly/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "quan-hau-tran",
    chapter: "v",
    entry: "tran",
    kind: "nam",
    "class": "quan",
    title: "Quan hầu theo tượng lăng vua Trần Hiến Tông",
    subtitle: "Nhà Trần",
    ratio: [404, 653],
    tint: "#5a3a30",
    motif: "cham",
    views: {
      truoc: { src: "assets/quan-hau-tran/truoc.jpg" },
      sau: { src: "assets/quan-hau-tran/sau.jpg" }
    },
    details: [
      { id: "mu-bao", name: "Mũ Bao", view: "truoc", region: [30, 0, 40, 16], src: "assets/quan-hau-tran/ct-1.jpg" },
      { id: "te-tat-tran", name: "Tế tất", view: "truoc", region: [30, 0, 40, 16], src: "assets/quan-hau-tran/ct-2.jpg" },
      { id: "dai-day-thao", name: "Đai dây thao", view: "truoc", region: [30, 0, 40, 16], src: "assets/quan-hau-tran/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "giao-linh-thuong",
    chapter: "v",
    entry: "le-so",
    kind: "nu",
    "class": "dan",
    title: "Áo giao lĩnh và thường",
    subtitle: "Nhà Lê sơ",
    ratio: [406, 656],
    tint: "#9aaa7a",
    motif: "cham",
    views: {
      truoc: { src: "assets/giao-linh-thuong/truoc.jpg" },
      sau: { src: "assets/giao-linh-thuong/sau.jpg" }
    },
    details: [
      { id: "mu-the-theu-hoa", name: "Mũ the đen thêu hoa", view: "truoc", region: [30, 0, 40, 16], src: "assets/giao-linh-thuong/ct-1.jpg" },
      { id: "co-giao-linh-nu", name: "Cổ giao lĩnh", view: "truoc", region: [30, 0, 40, 16], src: "assets/giao-linh-thuong/ct-2.jpg" },
      { id: "thuong-xanh-reu", name: "Thường xanh rêu", view: "truoc", region: [30, 0, 40, 16], src: "assets/giao-linh-thuong/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "vien-linh-nu",
    chapter: "vi",
    entry: "le-trung-hung",
    kind: "nu",
    "class": "quan",
    title: "Áo viên lĩnh tay thụng của phụ nữ",
    subtitle: "Thời Lê",
    ratio: [428, 674],
    tint: "#8a1a2a",
    motif: "cham",
    views: {
      truoc: { src: "assets/vien-linh-nu/truoc.jpg" },
      sau: { src: "assets/vien-linh-nu/sau.jpg" }
    },
    details: [
      { id: "co-tron-lo-ao-cam", name: "Cổ tròn lộ lớp áo cam", view: "truoc", region: [30, 0, 40, 16], src: "assets/vien-linh-nu/ct-1.jpg" },
      { id: "tay-thung-rong", name: "Tay thụng rộng", view: "truoc", region: [30, 0, 40, 16], src: "assets/vien-linh-nu/ct-2.jpg" },
      { id: "quat-tron-lua", name: "Quạt tròn lụa", view: "truoc", region: [30, 0, 40, 16], src: "assets/vien-linh-nu/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "doi-kham-nam",
    chapter: "vi",
    entry: "le-trung-hung",
    kind: "nam",
    "class": "dan",
    title: "Áo đối khâm nam khoác ngoài giao lĩnh",
    subtitle: "Thời Lê",
    ratio: [587, 672],
    tint: "#d49a1e",
    motif: "cham",
    views: {
      truoc: { src: "assets/doi-kham-nam/truoc.jpg" },
      sau: { src: "assets/doi-kham-nam/sau.jpg" }
    },
    details: [
      { id: "doi-kham-tay-ngan", name: "Đối khâm tay ngắn", view: "truoc", region: [30, 0, 40, 16], src: "assets/doi-kham-nam/ct-1.jpg" },
      { id: "tay-giao-linh-tim", name: "Tay giao lĩnh tím lộ ra", view: "truoc", region: [30, 0, 40, 16], src: "assets/doi-kham-nam/ct-2.jpg" },
      { id: "khan-luoi-bui-toc", name: "Khăn lưới búi tóc", view: "truoc", region: [30, 0, 40, 16], src: "assets/doi-kham-nam/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "thach-quy-thi-1719",
    chapter: "vi",
    entry: "le-trung-hung",
    kind: "nu",
    "class": "quan",
    title: "Cẩn nhân Thạch Quý thị năm 1719",
    subtitle: "Lê Trung Hưng",
    ratio: [420, 678],
    tint: "#3a2a20",
    motif: "cham",
    views: {
      truoc: { src: "assets/thach-quy-thi-1719/truoc.jpg" },
      sau: { src: "assets/thach-quy-thi-1719/sau.jpg" }
    },
    details: [
      { id: "khan-bat-tien", name: "Khăn Bát tiên gài hoa cúc", view: "truoc", region: [30, 0, 40, 16], src: "assets/thach-quy-thi-1719/ct-1.jpg" },
      { id: "doi-kham-the-den", name: "Đối khâm the đen", view: "truoc", region: [30, 0, 40, 16], src: "assets/thach-quy-thi-1719/ct-2.jpg" },
      { id: "kieng-vang", name: "Kiềng vàng và chuỗi hạt", view: "truoc", region: [30, 0, 40, 16], src: "assets/thach-quy-thi-1719/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "nho-si-buc-can",
    chapter: "vi",
    entry: "le-trung-hung",
    kind: "nam",
    "class": "dan",
    title: "Nho sĩ đội Bức cân, mặc thâm y",
    subtitle: "Thời Lê",
    ratio: [419, 677],
    tint: "#e8dcc0",
    motif: "cham",
    views: {
      truoc: { src: "assets/nho-si-buc-can/truoc.jpg" },
      sau: { src: "assets/nho-si-buc-can/sau.jpg" }
    },
    details: [
      { id: "buc-can", name: "Bức cân nhìn từ sau", view: "truoc", region: [30, 0, 40, 16], src: "assets/nho-si-buc-can/ct-1.jpg" },
      { id: "vien-den-tham-y", name: "Viền đen thâm y", view: "truoc", region: [30, 0, 40, 16], src: "assets/nho-si-buc-can/ct-2.jpg" },
      { id: "dai-lua-den", name: "Đai lụa đen", view: "truoc", region: [30, 0, 40, 16], src: "assets/nho-si-buc-can/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "vo-quan-nhat-pham-nguyen",
    chapter: "vii",
    entry: "nguyen",
    kind: "nam",
    "class": "quan",
    title: "Đại triều phục võ quan tòng nhất phẩm",
    subtitle: "Triều Nguyễn",
    ratio: [419, 677],
    tint: "#2a7a9a",
    motif: "cham",
    views: {
      truoc: { src: "assets/vo-quan-nhat-pham-nguyen/truoc.jpg" },
      sau: { src: "assets/vo-quan-nhat-pham-nguyen/sau.jpg" }
    },
    details: [
      { id: "mao-suc-vang", name: "Mão sức vàng", view: "truoc", region: [30, 0, 40, 16], src: "assets/vo-quan-nhat-pham-nguyen/ct-1.jpg" },
      { id: "mang-theu-kim-tuyen", name: "Mãng thêu kim tuyến", view: "truoc", region: [30, 0, 40, 16], src: "assets/vo-quan-nhat-pham-nguyen/ct-2.jpg" },
      { id: "hia-theu", name: "Hia thêu", view: "truoc", region: [30, 0, 40, 16], src: "assets/vo-quan-nhat-pham-nguyen/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "tri-huyen-nguyen",
    chapter: "vii",
    entry: "nguyen",
    kind: "nam",
    "class": "quan",
    title: "Đại triều phục Tri huyện lục phẩm",
    subtitle: "Triều Nguyễn",
    ratio: [409, 661],
    tint: "#1a9aa0",
    motif: "cham",
    views: {
      truoc: { src: "assets/tri-huyen-nguyen/truoc.jpg" },
      sau: { src: "assets/tri-huyen-nguyen/sau.jpg" }
    },
    details: [
      { id: "mao-suc-hoa-bac", name: "Mão sức hoa bạc", view: "truoc", region: [30, 0, 40, 16], src: "assets/tri-huyen-nguyen/ct-1.jpg" },
      { id: "bo-tu-theu-chim", name: "Bổ tử thêu chim", view: "truoc", region: [30, 0, 40, 16], src: "assets/tri-huyen-nguyen/ct-2.jpg" },
      { id: "ao-bao-ngoc-lam", name: "Áo bào ngọc lam", view: "truoc", region: [30, 0, 40, 16], src: "assets/tri-huyen-nguyen/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "phu-nhan-nhat-pham",
    chapter: "vii",
    entry: "nguyen",
    kind: "nu",
    "class": "quan",
    title: "Áo Nhật Bình của nhất phẩm phu nhân",
    subtitle: "Triều Nguyễn",
    ratio: [412, 666],
    tint: "#1f2f5a",
    motif: "cham",
    views: {
      truoc: { src: "assets/phu-nhan-nhat-pham/truoc.jpg" },
      sau: { src: "assets/phu-nhan-nhat-pham/sau.jpg" }
    },
    details: [
      { id: "co-nhat-binh", name: "Cổ Nhật Bình", view: "truoc", region: [30, 0, 40, 16], src: "assets/phu-nhan-nhat-pham/ct-1.jpg" },
      { id: "sa-mau-nam", name: "Sa màu nam", view: "truoc", region: [30, 0, 40, 16], src: "assets/phu-nhan-nhat-pham/ct-2.jpg" },
      { id: "khan-vanh-xanh", name: "Khăn vành", view: "truoc", region: [30, 0, 40, 16], src: "assets/phu-nhan-nhat-pham/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "co-dau-bac-ky",
    chapter: "vii",
    entry: "thuoc-dia",
    kind: "nu",
    "class": "dan",
    title: "Cô dâu Bắc Bộ mặc áo mớ ba",
    subtitle: "Đầu thế kỷ XX",
    ratio: [400, 646],
    tint: "#2a1a20",
    motif: "cham",
    views: {
      truoc: { src: "assets/co-dau-bac-ky/truoc.jpg" },
      sau: { src: "assets/co-dau-bac-ky/sau.jpg" }
    },
    details: [
      { id: "ba-lop-co-ao", name: "Ba lớp cổ áo", view: "truoc", region: [30, 0, 40, 16], src: "assets/co-dau-bac-ky/ct-1.jpg" },
      { id: "kieng-xa-tich-bac", name: "Kiềng và xà tích bạc", view: "truoc", region: [30, 0, 40, 16], src: "assets/co-dau-bac-ky/ct-2.jpg" },
      { id: "buom-bac-cai-khan", name: "Bướm bạc cài khăn", view: "truoc", region: [30, 0, 40, 16], src: "assets/co-dau-bac-ky/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  /* Bổ sung các mốc còn trống (28/11/2026) */
  {
    id: "da-cu",
    chapter: "i",
    entry: "da-cu",
    kind: "nam",
    "class": "dan",
    title: "Trang phục người thời đại đá cũ",
    subtitle: "Thời đại đá cũ",
    ratio: [310, 501],
    tint: "#7a5a3a",
    motif: "cham",
    views: {
      truoc: { src: "assets/da-cu/truoc.jpg" },
      sau: { src: "assets/da-cu/sau.jpg" }
    },
    details: [
      { id: "da-thu-quan-vai", name: "Da thú quấn vai", view: "truoc", region: [30, 0, 40, 16], src: "assets/da-cu/ct-1.jpg" },
      { id: "day-vo-cay", name: "Dây vỏ cây xoắn", view: "truoc", region: [30, 0, 40, 16], src: "assets/da-cu/ct-2.jpg" },
      { id: "riu-da-ghe-deo", name: "Rìu đá ghè đẽo", view: "truoc", region: [30, 0, 40, 16], src: "assets/da-cu/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "hoa-binh",
    chapter: "i",
    entry: "hoa-binh",
    kind: "nu",
    "class": "dan",
    title: "Trang phục người Hoà Bình",
    subtitle: "Văn hoá Hoà Bình",
    ratio: [401, 648],
    tint: "#a07850",
    motif: "cham",
    views: {
      truoc: { src: "assets/hoa-binh/truoc.jpg" },
      sau: { src: "assets/hoa-binh/sau.jpg" }
    },
    details: [
      { id: "vay-vo-cay-sui", name: "Váy vỏ cây sui", view: "truoc", region: [30, 0, 40, 16], src: "assets/hoa-binh/ct-1.jpg" },
      { id: "vong-vo-oc", name: "Vòng vỏ ốc, răng thú", view: "truoc", region: [30, 0, 40, 16], src: "assets/hoa-binh/ct-2.jpg" },
      { id: "riu-hoa-binh", name: "Rìu Hoà Bình", view: "truoc", region: [30, 0, 40, 16], src: "assets/hoa-binh/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "bac-son",
    chapter: "i",
    entry: "bac-son",
    kind: "nam",
    "class": "dan",
    title: "Trang phục người Bắc Sơn",
    subtitle: "Văn hoá Bắc Sơn",
    ratio: [314, 406],
    tint: "#8a6a45",
    motif: "cham",
    views: {
      truoc: { src: "assets/bac-son/truoc.jpg" },
      sau: { src: "assets/bac-son/sau.jpg" }
    },
    details: [
      { id: "ao-da-khau-gan", name: "Áo da thú khâu gân", view: "truoc", region: [30, 0, 40, 16], src: "assets/bac-son/ct-1.jpg" },
      { id: "riu-mai-bac-son", name: "Rìu mài lưỡi Bắc Sơn", view: "truoc", region: [30, 0, 40, 16], src: "assets/bac-son/ct-2.jpg" },
      { id: "gom-van-thung", name: "Gốm văn thừng", view: "truoc", region: [30, 0, 40, 16], src: "assets/bac-son/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "dong-dau",
    chapter: "i",
    entry: "dong-dau",
    kind: "nu",
    "class": "dan",
    title: "Trang phục người Đồng Đậu",
    subtitle: "Đồng Đậu",
    ratio: [413, 667],
    tint: "#6e4a30",
    motif: "cham",
    views: {
      truoc: { src: "assets/dong-dau/truoc.jpg" },
      sau: { src: "assets/dong-dau/sau.jpg" }
    },
    details: [
      { id: "khuyen-tai-vanh-khan", name: "Khuyên tai đá vành khăn", view: "truoc", region: [30, 0, 40, 16], src: "assets/dong-dau/ct-1.jpg" },
      { id: "vai-soi-gai", name: "Vải sợi gai", view: "truoc", region: [30, 0, 40, 16], src: "assets/dong-dau/ct-2.jpg" },
      { id: "giao-dong-doi-xe-chi", name: "Mũi giáo đồng, dọi xe chỉ", view: "truoc", region: [30, 0, 40, 16], src: "assets/dong-dau/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "go-mun",
    chapter: "i",
    entry: "go-mun",
    kind: "nu",
    "class": "dan",
    title: "Trang phục người Gò Mun",
    subtitle: "Gò Mun",
    ratio: [430, 632],
    tint: "#9a4a30",
    motif: "cham",
    views: {
      truoc: { src: "assets/go-mun/truoc.jpg" },
      sau: { src: "assets/go-mun/sau.jpg" }
    },
    details: [
      { id: "hoa-van-chu-s", name: "Hoa văn chữ S", view: "truoc", region: [30, 0, 40, 16], src: "assets/go-mun/ct-1.jpg" },
      { id: "vong-tay-dong", name: "Vòng tay đồng", view: "truoc", region: [30, 0, 40, 16], src: "assets/go-mun/ct-2.jpg" },
      { id: "riu-dong-luoi-xeo", name: "Rìu đồng lưỡi xéo", view: "truoc", region: [30, 0, 40, 16], src: "assets/go-mun/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "dong-nai",
    chapter: "ii",
    entry: "dong-nai",
    kind: "nam",
    "class": "dan",
    title: "Trang phục người Đồng Nai cổ",
    subtitle: "Văn hoá Đồng Nai",
    ratio: [400, 587],
    tint: "#7a5a3a",
    motif: "cham",
    views: {
      truoc: { src: "assets/dong-nai/truoc.jpg" },
      sau: { src: "assets/dong-nai/sau.jpg" }
    },
    details: [
      { id: "hat-ma-nao", name: "Hạt mã não, thuỷ tinh", view: "truoc", region: [30, 0, 40, 16], src: "assets/dong-nai/ct-1.jpg" },
      { id: "khuyen-tai-ba-mau", name: "Khuyên tai ba mấu", view: "truoc", region: [30, 0, 40, 16], src: "assets/dong-nai/ct-2.jpg" },
      { id: "qua-dong-long-giao", name: "Qua đồng Long Giao", view: "truoc", region: [30, 0, 40, 16], src: "assets/dong-nai/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "quy-toc-oc-eo",
    chapter: "ii",
    entry: "oc-eo",
    kind: "nam",
    "class": "vua",
    title: "Trang phục quý tộc Óc Eo",
    subtitle: "Văn hoá Óc Eo",
    ratio: [405, 654],
    tint: "#d4a017",
    motif: "cham",
    views: {
      truoc: { src: "assets/quy-toc-oc-eo/truoc.jpg" },
      sau: { src: "assets/quy-toc-oc-eo/sau.jpg" }
    },
    details: [
      { id: "mu-chop-vang-la", name: "Mũ chóp vàng lá", view: "truoc", region: [30, 0, 40, 16], src: "assets/quy-toc-oc-eo/ct-1.jpg" },
      { id: "chuoi-hat-ma-nao", name: "Chuỗi hạt mã não", view: "truoc", region: [30, 0, 40, 16], src: "assets/quy-toc-oc-eo/ct-2.jpg" },
      { id: "vang-la-oc-eo", name: "Vàng lá Óc Eo", view: "truoc", region: [30, 0, 40, 16], src: "assets/quy-toc-oc-eo/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "linh-bach-dang",
    chapter: "iii",
    entry: "bach-dang-938",
    kind: "nam",
    "class": "linh",
    title: "Lính thuỷ trận Bạch Đằng năm 938",
    subtitle: "Chiến thắng Bạch Đằng",
    ratio: [425, 686],
    tint: "#4a3a30",
    motif: "cham",
    views: {
      truoc: { src: "assets/linh-bach-dang/truoc.jpg" },
      sau: { src: "assets/linh-bach-dang/sau.jpg" }
    },
    details: [
      { id: "khan-quan-dau-bd", name: "Khăn quấn đầu", view: "truoc", region: [30, 0, 40, 16], src: "assets/linh-bach-dang/ct-1.jpg" },
      { id: "coc-go-bit-sat", name: "Cọc gỗ bịt sắt", view: "truoc", region: [30, 0, 40, 16], src: "assets/linh-bach-dang/ct-2.jpg" },
      { id: "sao-tre", name: "Sào tre", view: "truoc", region: [30, 0, 40, 16], src: "assets/linh-bach-dang/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "linh-su-quan",
    chapter: "iv",
    entry: "su-quan",
    kind: "nam",
    "class": "linh",
    title: "Lính thời mười hai sứ quân",
    subtitle: "Phân tranh các sứ quân",
    ratio: [407, 657],
    tint: "#5a4030",
    motif: "cham",
    views: {
      truoc: { src: "assets/linh-su-quan/truoc.jpg" },
      sau: { src: "assets/linh-su-quan/sau.jpg" }
    },
    details: [
      { id: "non-may-son-den", name: "Nón mây sơn đen", view: "truoc", region: [30, 0, 40, 16], src: "assets/linh-su-quan/ct-1.jpg" },
      { id: "giap-da-trau-sq", name: "Giáp da trâu", view: "truoc", region: [30, 0, 40, 16], src: "assets/linh-su-quan/ct-2.jpg" },
      { id: "khien-may-dan", name: "Khiên mây đan", view: "truoc", region: [30, 0, 40, 16], src: "assets/linh-su-quan/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "dan-thuoc-minh",
    chapter: "v",
    entry: "thuoc-minh",
    kind: "nam",
    "class": "dan",
    title: "Áo dân nam bị ép đổi thời thuộc Minh",
    subtitle: "Giai đoạn thuộc Minh",
    ratio: [385, 621],
    tint: "#7aa6c8",
    motif: "cham",
    views: {
      truoc: { src: "assets/dan-thuoc-minh/truoc.jpg" },
      sau: { src: "assets/dan-thuoc-minh/sau.jpg" }
    },
    details: [
      { id: "luoi-boc-toc", name: "Lưới bọc tóc", view: "truoc", region: [30, 0, 40, 16], src: "assets/dan-thuoc-minh/ct-1.jpg" },
      { id: "ao-giao-linh-vai-lam", name: "Áo giao lĩnh vải lam", view: "truoc", region: [30, 0, 40, 16], src: "assets/dan-thuoc-minh/ct-2.jpg" },
      { id: "giay-vai-bat-buoc", name: "Giày vải bắt buộc", view: "truoc", region: [30, 0, 40, 16], src: "assets/dan-thuoc-minh/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "dang-dung",
    chapter: "v",
    entry: "hau-tran",
    kind: "nam",
    "class": "quan",
    title: "Chiến bào Đặng Dung thời Hậu Trần",
    subtitle: "Nhà Hậu Trần",
    ratio: [412, 665],
    tint: "#26304f",
    motif: "cham",
    views: {
      truoc: { src: "assets/dang-dung/truoc.jpg" },
      sau: { src: "assets/dang-dung/sau.jpg" }
    },
    details: [
      { id: "khan-chit-den-dd", name: "Khăn chít đen", view: "truoc", region: [30, 0, 40, 16], src: "assets/dang-dung/ct-1.jpg" },
      { id: "giap-da-dinh-dong", name: "Giáp da đinh đồng", view: "truoc", region: [30, 0, 40, 16], src: "assets/dang-dung/ct-2.jpg" },
      { id: "guom-da-mai", name: "Gươm và đá mài", view: "truoc", region: [30, 0, 40, 16], src: "assets/dang-dung/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "linh-mac-cao-bang",
    chapter: "vi",
    entry: "mac-cao-bang",
    kind: "nam",
    "class": "linh",
    title: "Lính nhà Mạc ở Cao Bằng",
    subtitle: "Nhà Mạc ở Cao Bằng",
    ratio: [432, 698],
    tint: "#2c4a7a",
    motif: "cham",
    views: {
      truoc: { src: "assets/linh-mac-cao-bang/truoc.jpg" },
      sau: { src: "assets/linh-mac-cao-bang/sau.jpg" }
    },
    details: [
      { id: "ao-cham-tay", name: "Áo chàm Tày", view: "truoc", region: [30, 0, 40, 16], src: "assets/linh-mac-cao-bang/ct-1.jpg" },
      { id: "khan-cham", name: "Khăn chàm", view: "truoc", region: [30, 0, 40, 16], src: "assets/linh-mac-cao-bang/ct-2.jpg" },
      { id: "no-ong-ten", name: "Nỏ và ống tên", view: "truoc", region: [30, 0, 40, 16], src: "assets/linh-mac-cao-bang/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  /* Nhân vật cho các mốc còn trống (27/11/2026) */
  {
    id: "vua-hung",
    chapter: "ii",
    entry: "van-lang",
    kind: "nam",
    "class": "vua",
    title: "Lễ phục vua Hùng theo tượng đồng",
    subtitle: "Văn Lang",
    ratio: [416, 671],
    tint: "#8a6a3a",
    motif: "cham",
    views: {
      truoc: { src: "assets/vua-hung/truoc.jpg" },
      sau: { src: "assets/vua-hung/sau.jpg" }
    },
    details: [
      { id: "mu-long-vu-mat-troi", name: "Mũ lông vũ và mặt trời", view: "truoc", region: [30, 0, 40, 16], src: "assets/vua-hung/ct-1.jpg" },
      { id: "vai-choang-tia-sang", name: "Vải choàng viền tia sáng", view: "truoc", region: [30, 0, 40, 16], src: "assets/vua-hung/ct-2.jpg" },
      { id: "vat-xiem-dong-son", name: "Vạt xiêm hoa văn Đông Sơn", view: "truoc", region: [30, 0, 40, 16], src: "assets/vua-hung/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  /* Nhân vật cho các mốc còn trống (27/11/2026) */
  {
    id: "an-duong-vuong",
    chapter: "ii",
    entry: "au-lac",
    kind: "nam",
    "class": "vua",
    title: "Long bào An Dương Vương theo tượng thờ Cổ Loa",
    subtitle: "Âu Lạc",
    ratio: [575, 673],
    tint: "#6b4a2a",
    motif: "cham",
    views: {
      truoc: { src: "assets/an-duong-vuong/truoc.jpg" },
      sau: { src: "assets/an-duong-vuong/sau.jpg" }
    },
    details: [
      { id: "mu-binh-thien", name: "Mũ Bình Thiên", view: "truoc", region: [30, 0, 40, 16], src: "assets/an-duong-vuong/ct-1.jpg" },
      { id: "lay-no-dong", name: "Lẫy nỏ đồng", view: "truoc", region: [30, 0, 40, 16], src: "assets/an-duong-vuong/ct-2.jpg" },
      { id: "mui-ten-co-loa", name: "Mũi tên đồng Cổ Loa", view: "truoc", region: [30, 0, 40, 16], src: "assets/an-duong-vuong/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "mai-hac-de",
    chapter: "iii",
    entry: "mai-thuc-loan",
    kind: "nam",
    "class": "vua",
    title: "Chiến bào Mai Hắc Đế theo tượng đài",
    subtitle: "Khởi nghĩa Mai Thúc Loan",
    ratio: [406, 655],
    tint: "#5c4330",
    motif: "cham",
    views: {
      truoc: { src: "assets/mai-hac-de/truoc.jpg" },
      sau: { src: "assets/mai-hac-de/sau.jpg" }
    },
    details: [
      { id: "khan-quan-bui-toc", name: "Khăn quấn búi tóc", view: "truoc", region: [30, 0, 40, 16], src: "assets/mai-hac-de/ct-1.jpg" },
      { id: "giap-da-trau", name: "Giáp da trâu", view: "truoc", region: [30, 0, 40, 16], src: "assets/mai-hac-de/ct-2.jpg" },
      { id: "don-ganh-tre", name: "Đòn gánh tre", view: "truoc", region: [30, 0, 40, 16], src: "assets/mai-hac-de/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "khuc-thua-du",
    chapter: "iii",
    entry: "ho-khuc",
    kind: "nam",
    "class": "quan",
    title: "Quan phục Tiết độ sứ Khúc Thừa Dụ",
    subtitle: "Thời tự chủ họ Khúc",
    ratio: [406, 655],
    tint: "#4b2b4f",
    motif: "cham",
    views: {
      truoc: { src: "assets/khuc-thua-du/truoc.jpg" },
      sau: { src: "assets/khuc-thua-du/sau.jpg" }
    },
    details: [
      { id: "phoc-dau-mem", name: "Phốc Đầu mềm", view: "truoc", region: [30, 0, 40, 16], src: "assets/khuc-thua-du/ct-1.jpg" },
      { id: "dai-da-gan-ngoc", name: "Đai da gắn ngọc", view: "truoc", region: [30, 0, 40, 16], src: "assets/khuc-thua-du/ct-2.jpg" },
      { id: "hot-nga", name: "Hốt ngà", view: "truoc", region: [30, 0, 40, 16], src: "assets/khuc-thua-du/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "duong-dinh-nghe",
    chapter: "iii",
    entry: "duong-dinh-nghe",
    kind: "nam",
    "class": "quan",
    title: "Võ phục Dương Đình Nghệ theo tượng thờ",
    subtitle: "Dương Đình Nghệ",
    ratio: [414, 668],
    tint: "#2b3550",
    motif: "cham",
    views: {
      truoc: { src: "assets/duong-dinh-nghe/truoc.jpg" },
      sau: { src: "assets/duong-dinh-nghe/sau.jpg" }
    },
    details: [
      { id: "mu-tru-da-ddn", name: "Mũ trụ da", view: "truoc", region: [30, 0, 40, 16], src: "assets/duong-dinh-nghe/ct-1.jpg" },
      { id: "giap-vay-sat", name: "Giáp vảy sắt", view: "truoc", region: [30, 0, 40, 16], src: "assets/duong-dinh-nghe/ct-2.jpg" },
      { id: "dao-dai", name: "Đao dài", view: "truoc", region: [30, 0, 40, 16], src: "assets/duong-dinh-nghe/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "bui-thi-xuan",
    chapter: "vi",
    entry: "phong-trao-tay-son",
    kind: "nu",
    "class": "linh",
    title: "Chiến bào nữ tướng Bùi Thị Xuân",
    subtitle: "Phong trào Tây Sơn",
    ratio: [434, 701],
    tint: "#c0392b",
    motif: "cham",
    views: {
      truoc: { src: "assets/bui-thi-xuan/truoc.jpg" },
      sau: { src: "assets/bui-thi-xuan/sau.jpg" }
    },
    details: [
      { id: "khan-do-tram-bac", name: "Khăn đỏ và trâm bạc", view: "truoc", region: [30, 0, 40, 16], src: "assets/bui-thi-xuan/ct-1.jpg" },
      { id: "giap-vay-thep-vang", name: "Giáp vảy thếp vàng", view: "truoc", region: [30, 0, 40, 16], src: "assets/bui-thi-xuan/ct-2.jpg" },
      { id: "song-kiem", name: "Song kiếm", view: "truoc", region: [30, 0, 40, 16], src: "assets/bui-thi-xuan/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  /* Danh nhân lượt 2 (27/11/2026) */
  {
    id: "dinh-tien-hoang",
    chapter: "iv",
    entry: "dinh",
    kind: "nam",
    "class": "vua",
    title: "Võ phục Đinh Tiên Hoàng theo tượng đồng",
    subtitle: "Nhà Đinh",
    ratio: [434, 700],
    tint: "#7a2a22",
    motif: "cham",
    views: {
      truoc: { src: "assets/dinh-tien-hoang/truoc.jpg" },
      sau: { src: "assets/dinh-tien-hoang/sau.jpg" }
    },
    details: [
      { id: "mu-tru-da-dinh", name: "Mũ trụ da", view: "truoc", region: [30, 0, 40, 16], src: "assets/dinh-tien-hoang/ct-1.jpg" },
      { id: "giap-phien-da", name: "Giáp phiến da", view: "truoc", region: [30, 0, 40, 16], src: "assets/dinh-tien-hoang/ct-2.jpg" },
      { id: "co-lau", name: "Cờ lau", view: "truoc", region: [30, 0, 40, 16], src: "assets/dinh-tien-hoang/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "ly-thai-to",
    chapter: "v",
    entry: "ly",
    kind: "nam",
    "class": "vua",
    title: "Long bào Lý Thái Tổ theo tượng đài Hà Nội",
    subtitle: "Nhà Lý",
    ratio: [391, 631],
    tint: "#c99a2e",
    motif: "cham",
    views: {
      truoc: { src: "assets/ly-thai-to/truoc.jpg" },
      sau: { src: "assets/ly-thai-to/sau.jpg" }
    },
    details: [
      { id: "mu-phoc-dau-ly", name: "Mũ Phốc Đầu", view: "truoc", region: [30, 0, 40, 16], src: "assets/ly-thai-to/ct-1.jpg" },
      { id: "rong-ly-det-chim", name: "Rồng dệt chìm", view: "truoc", region: [30, 0, 40, 16], src: "assets/ly-thai-to/ct-2.jpg" },
      { id: "chieu-doi-do", name: "Cuộn Chiếu dời đô", view: "truoc", region: [30, 0, 40, 16], src: "assets/ly-thai-to/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "tran-quoc-toan",
    chapter: "v",
    entry: "tran",
    kind: "nam",
    "class": "linh",
    title: "Chiến bào Trần Quốc Toản theo tranh Đông Hồ",
    subtitle: "Nhà Trần",
    ratio: [399, 644],
    tint: "#c0392b",
    motif: "cham",
    views: {
      truoc: { src: "assets/tran-quoc-toan/truoc.jpg" },
      sau: { src: "assets/tran-quoc-toan/sau.jpg" }
    },
    details: [
      { id: "mu-tru-long-do", name: "Mũ trụ lông đỏ", view: "truoc", region: [30, 0, 40, 16], src: "assets/tran-quoc-toan/ct-1.jpg" },
      { id: "giap-nguc-dong", name: "Giáp ngực đồng", view: "truoc", region: [30, 0, 40, 16], src: "assets/tran-quoc-toan/ct-2.jpg" },
      { id: "co-do-vien-vang", name: "Cờ đỏ viền vàng", view: "truoc", region: [30, 0, 40, 16], src: "assets/tran-quoc-toan/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "ho-xuan-huong",
    chapter: "vi",
    entry: "le-trung-hung",
    kind: "nu",
    "class": "dan",
    title: "Áo tứ thân Hồ Xuân Hương theo tranh vẽ",
    subtitle: "Cuối thời Lê Trung Hưng",
    ratio: [477, 585],
    tint: "#2e8b7a",
    motif: "cham",
    views: {
      truoc: { src: "assets/ho-xuan-huong/truoc.jpg" },
      sau: { src: "assets/ho-xuan-huong/sau.jpg" }
    },
    details: [
      { id: "yem-do-dieu", name: "Yếm đỏ điều", view: "truoc", region: [30, 0, 40, 16], src: "assets/ho-xuan-huong/ct-1.jpg" },
      { id: "khan-van-nhung", name: "Khăn vấn nhung", view: "truoc", region: [30, 0, 40, 16], src: "assets/ho-xuan-huong/ct-2.jpg" },
      { id: "mieng-trau", name: "Miếng trầu", view: "truoc", region: [30, 0, 40, 16], src: "assets/ho-xuan-huong/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "nguyen-du",
    chapter: "vii",
    entry: "nguyen",
    kind: "nam",
    "class": "quan",
    title: "Thường phục Nguyễn Du theo tranh chân dung",
    subtitle: "Triều Nguyễn",
    ratio: [411, 664],
    tint: "#8b6b4a",
    motif: "cham",
    views: {
      truoc: { src: "assets/nguyen-du/truoc.jpg" },
      sau: { src: "assets/nguyen-du/sau.jpg" }
    },
    details: [
      { id: "khan-chit-nho", name: "Khăn chít", view: "truoc", region: [30, 0, 40, 16], src: "assets/nguyen-du/ct-1.jpg" },
      { id: "cua-tay-vien-sam", name: "Cửa tay viền sẫm", view: "truoc", region: [30, 0, 40, 16], src: "assets/nguyen-du/ct-2.jpg" },
      { id: "sach-but-long", name: "Sách và bút lông", view: "truoc", region: [30, 0, 40, 16], src: "assets/nguyen-du/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "vo-nguyen-giap",
    chapter: "viii",
    entry: "1945-1954",
    kind: "nam",
    "class": "linh",
    title: "Quân phục Đại tướng Võ Nguyên Giáp năm 1954",
    subtitle: "Kháng chiến chống Pháp",
    ratio: [429, 692],
    tint: "#b59a5a",
    motif: "cham",
    views: {
      truoc: { src: "assets/vo-nguyen-giap/truoc.jpg" },
      sau: { src: "assets/vo-nguyen-giap/sau.jpg" }
    },
    details: [
      { id: "mu-coi-ka-ki", name: "Mũ cối bọc ka-ki", view: "truoc", region: [30, 0, 40, 16], src: "assets/vo-nguyen-giap/ct-1.jpg" },
      { id: "tui-ao-co-nap", name: "Túi áo có nắp", view: "truoc", region: [30, 0, 40, 16], src: "assets/vo-nguyen-giap/ct-2.jpg" },
      { id: "ong-nhom-ban-do", name: "Ống nhòm và bản đồ", view: "truoc", region: [30, 0, 40, 16], src: "assets/vo-nguyen-giap/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  /* Danh nhân theo tượng thờ, tượng đài và tranh đời nay (27/11/2026) */
  {
    id: "hai-ba-trung",
    chapter: "iii",
    entry: "hai-ba-trung",
    kind: "nu",
    "class": "linh",
    title: "Chiến bào Hai Bà Trưng theo tranh Đông Hồ",
    subtitle: "Khởi nghĩa Hai Bà Trưng",
    ratio: [390, 630],
    tint: "#c0392b",
    motif: "cham",
    views: {
      truoc: { src: "assets/hai-ba-trung/truoc.jpg" },
      sau: { src: "assets/hai-ba-trung/sau.jpg" }
    },
    details: [
      { id: "mu-phuong-long-tri", name: "Mũ phượng lông trĩ", view: "truoc", region: [30, 0, 40, 16], src: "assets/hai-ba-trung/ct-1.jpg" },
      { id: "giap-vay-dong", name: "Giáp vảy đồng", view: "truoc", region: [30, 0, 40, 16], src: "assets/hai-ba-trung/ct-2.jpg" },
      { id: "vay-do-vien-van-may", name: "Váy đỏ viền vân mây", view: "truoc", region: [30, 0, 40, 16], src: "assets/hai-ba-trung/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "ly-nam-de",
    chapter: "iii",
    entry: "van-xuan",
    kind: "nam",
    "class": "vua",
    title: "Long bào Lý Nam Đế theo tượng thờ",
    subtitle: "Nước Vạn Xuân",
    ratio: [405, 654],
    tint: "#b3261e",
    motif: "cham",
    views: {
      truoc: { src: "assets/ly-nam-de/truoc.jpg" },
      sau: { src: "assets/ly-nam-de/sau.jpg" }
    },
    details: [
      { id: "mu-xung-thien", name: "Mũ Xung Thiên", view: "truoc", region: [30, 0, 40, 16], src: "assets/ly-nam-de/ct-1.jpg" },
      { id: "rong-theu-tren-nguc", name: "Rồng thêu trên ngực", view: "truoc", region: [30, 0, 40, 16], src: "assets/ly-nam-de/ct-2.jpg" },
      { id: "dai-ngoc", name: "Đai ngọc", view: "truoc", region: [30, 0, 40, 16], src: "assets/ly-nam-de/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "phung-hung",
    chapter: "iii",
    entry: "phung-hung",
    kind: "nam",
    "class": "vua",
    title: "Võ phục Phùng Hưng theo tượng thờ",
    subtitle: "Khởi nghĩa Phùng Hưng",
    ratio: [395, 638],
    tint: "#d4a017",
    motif: "cham",
    views: {
      truoc: { src: "assets/phung-hung/truoc.jpg" },
      sau: { src: "assets/phung-hung/sau.jpg" }
    },
    details: [
      { id: "mu-tru-thep-vang", name: "Mũ trụ thếp vàng", view: "truoc", region: [30, 0, 40, 16], src: "assets/phung-hung/ct-1.jpg" },
      { id: "ho-tam-kinh-mat-ho", name: "Hộ tâm kính mặt hổ", view: "truoc", region: [30, 0, 40, 16], src: "assets/phung-hung/ct-2.jpg" },
      { id: "gau-ao-song-nuoc", name: "Gấu áo sóng nước", view: "truoc", region: [30, 0, 40, 16], src: "assets/phung-hung/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "ly-thuong-kiet",
    chapter: "v",
    entry: "chong-tong",
    kind: "nam",
    "class": "quan",
    title: "Chiến bào Lý Thường Kiệt theo tượng đồng",
    subtitle: "Nhà Lý",
    ratio: [389, 628],
    tint: "#1f5c45",
    motif: "cham",
    views: {
      truoc: { src: "assets/ly-thuong-kiet/truoc.jpg" },
      sau: { src: "assets/ly-thuong-kiet/sau.jpg" }
    },
    details: [
      { id: "mu-tru-dong", name: "Mũ trụ đồng", view: "truoc", region: [30, 0, 40, 16], src: "assets/ly-thuong-kiet/ct-1.jpg" },
      { id: "ho-tam-kinh-rong", name: "Hộ tâm kính rồng", view: "truoc", region: [30, 0, 40, 16], src: "assets/ly-thuong-kiet/ct-2.jpg" },
      { id: "giap-vai-dau-thu", name: "Giáp vai đầu thú", view: "truoc", region: [30, 0, 40, 16], src: "assets/ly-thuong-kiet/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "tran-nhan-tong",
    chapter: "v",
    entry: "tran",
    kind: "nam",
    "class": "vua",
    title: "Cà sa Phật hoàng Trần Nhân Tông",
    subtitle: "Nhà Trần",
    ratio: [395, 638],
    tint: "#b8860b",
    motif: "cham",
    views: {
      truoc: { src: "assets/tran-nhan-tong/truoc.jpg" },
      sau: { src: "assets/tran-nhan-tong/sau.jpg" }
    },
    details: [
      { id: "ca-sa-ghep-o", name: "Cà sa ghép ô", view: "truoc", region: [30, 0, 40, 16], src: "assets/tran-nhan-tong/ct-1.jpg" },
      { id: "khoen-nga", name: "Khoen ngà", view: "truoc", region: [30, 0, 40, 16], src: "assets/tran-nhan-tong/ct-2.jpg" },
      { id: "trang-hat-go", name: "Tràng hạt gỗ", view: "truoc", region: [30, 0, 40, 16], src: "assets/tran-nhan-tong/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  {
    id: "le-loi",
    chapter: "v",
    entry: "lam-son",
    kind: "nam",
    "class": "vua",
    title: "Trang phục Lê Lợi theo tượng đài Thanh Hoá",
    subtitle: "Khởi nghĩa Lam Sơn",
    ratio: [419, 676],
    tint: "#5a3a2e",
    motif: "cham",
    views: {
      truoc: { src: "assets/le-loi/truoc.jpg" },
      sau: { src: "assets/le-loi/sau.jpg" }
    },
    details: [
      { id: "khan-chit-bui-toc", name: "Khăn chít búi tóc", view: "truoc", region: [30, 0, 40, 16], src: "assets/le-loi/ct-1.jpg" },
      { id: "that-lung-vai", name: "Thắt lưng vải", view: "truoc", region: [30, 0, 40, 16], src: "assets/le-loi/ct-2.jpg" },
      { id: "guom-thuan-thien", name: "Gươm Thuận Thiên", view: "truoc", region: [30, 0, 40, 16], src: "assets/le-loi/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  /* Nhà Ngô: Ngô Quyền theo tranh vẽ đời nay (ảnh người dùng gửi) */
  {
    id: "ngo-quyen-tranh",
    chapter: "iv",
    entry: "ngo",
    kind: "nam",
    "class": "vua",
    title: "Chiến bào Ngô Quyền theo tranh vẽ",
    subtitle: "Nhà Ngô",
    ratio: [417, 673],
    tint: "#c8901e",
    motif: "cham",
    views: {
      truoc: { src: "assets/ngo-quyen-tranh/truoc.jpg" },
      sau: { src: "assets/ngo-quyen-tranh/sau.jpg" }
    },
    details: [
      { id: "khan-tim-quan-bui-toc", name: "Khăn tím quấn búi tóc", view: "truoc", region: [30, 0, 40, 16], src: "assets/ngo-quyen-tranh/ct-1.jpg" },
      { id: "giap-vay-dong-thau", name: "Giáp vảy đồng thau", view: "truoc", region: [30, 0, 40, 16], src: "assets/ngo-quyen-tranh/ct-2.jpg" },
      { id: "ao-choang-tim", name: "Áo choàng tím", view: "truoc", region: [30, 0, 40, 16], src: "assets/ngo-quyen-tranh/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  /* Nhà Trần: Trần Hưng Đạo theo tượng đài Bạch Đằng Giang */
  {
    id: "tran-hung-dao",
    chapter: "v",
    entry: "tran",
    kind: "nam",
    "class": "vua",
    title: "Võ phục Trần Hưng Đạo theo tượng đài Bạch Đằng",
    subtitle: "Nhà Trần",
    ratio: [438, 707],
    tint: "#2f3b5c",
    motif: "cham",
    views: {
      truoc: { src: "assets/tran-hung-dao/truoc.jpg" },
      sau: { src: "assets/tran-hung-dao/sau.jpg" }
    },
    details: [
      { id: "khan-boc-bui-toc", name: "Khăn bọc búi tóc", view: "truoc", region: [30, 0, 40, 16], src: "assets/tran-hung-dao/ct-1.jpg" },
      { id: "ho-tam-kinh-van-may", name: "Hộ tâm kính vân mây", view: "truoc", region: [30, 0, 40, 16], src: "assets/tran-hung-dao/ct-2.jpg" },
      { id: "guom-chuoi-dong", name: "Gươm chuôi đồng", view: "truoc", region: [30, 0, 40, 16], src: "assets/tran-hung-dao/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  /* Nhà Ngô: theo tượng đài Bạch Đằng Giang (ảnh người dùng gửi, 27/11/2026) */
  {
    id: "ngo-quyen",
    chapter: "iv",
    entry: "ngo",
    kind: "nam",
    "class": "vua",
    title: "Võ phục Ngô Quyền theo tượng đài Bạch Đằng",
    subtitle: "Nhà Ngô",
    ratio: [401, 648],
    tint: "#6b3226",
    motif: "cham",
    views: {
      truoc: { src: "assets/ngo-quyen/truoc.jpg" },
      sau: { src: "assets/ngo-quyen/sau.jpg" }
    },
    details: [
      { id: "mu-tru-da", name: "Mũ trụ da", view: "truoc", region: [30, 0, 40, 16], src: "assets/ngo-quyen/ct-1.jpg" },
      { id: "ho-tam-kinh-mat-thu", name: "Hộ tâm kính mặt thú", view: "truoc", region: [30, 0, 40, 16], src: "assets/ngo-quyen/ct-2.jpg" },
      { id: "dai-da-vat-giap", name: "Đai da và vạt giáp", view: "truoc", region: [30, 0, 40, 16], src: "assets/ngo-quyen/ct-3.jpg" }
    ],
    description: "",
    sources: []
  },
  /* ---------- Bổ sung: thời thuộc địa (Flow, 2K) ---------- */
  {
    id: "linh-kho-do",
    chapter: "vii",
    entry: "thuoc-dia",
    kind: "nam",
    "class": "linh",
    title: "Lính tập khố đỏ",
    subtitle: "Bắc Kỳ, cuối thế kỷ XIX – đầu thế kỷ XX",
    ratio: [
      969,
      1564
    ],
    tint: "#a33228",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/linh-kho-do/truoc.jpg"
      },
      sau: {
        src: "assets/linh-kho-do/sau.jpg"
      }
    },
    details: [
      {
        id: "non-dep",
        name: "Nón dẹp",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/linh-kho-do/ct-1.jpg"
      },
      {
        id: "dai-that-lung-do-nhu-kho",
        name: "Dải thắt lưng đỏ như khố",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/linh-kho-do/ct-2.jpg"
      },
      {
        id: "xa-cap-vai-cham",
        name: "Xà cạp vải chàm",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/linh-kho-do/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "khan-xep-ao-the",
    chapter: "vii",
    entry: "thuoc-dia",
    kind: "nam",
    "class": "dan",
    title: "Khăn xếp, áo the",
    subtitle: "Thập niên 1920 – 1930",
    ratio: [
      1017,
      1641
    ],
    tint: "#1f1f22",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/khan-xep-ao-the/truoc.jpg"
      },
      sau: {
        src: "assets/khan-xep-ao-the/sau.jpg"
      }
    },
    details: [
      {
        id: "khan-xep",
        name: "Khăn xếp",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/khan-xep-ao-the/ct-1.jpg"
      },
      {
        id: "ao-the-den",
        name: "Áo the đen",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/khan-xep-ao-the/ct-2.jpg"
      },
      {
        id: "giay-gia-dinh",
        name: "Giày Gia Định",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/khan-xep-ao-the/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "ao-dai-le-mur",
    chapter: "vii",
    entry: "thuoc-dia",
    kind: "nu",
    "class": "dan",
    title: "Áo dài Le Mur của Cát Tường",
    subtitle: "Thập niên 1930",
    ratio: [
      957,
      1544
    ],
    tint: "#e9b99a",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/ao-dai-le-mur/truoc.jpg"
      },
      sau: {
        src: "assets/ao-dai-le-mur/sau.jpg"
      }
    },
    details: [
      {
        id: "co-la-sen-kieu-tay",
        name: "Cổ lá sen kiểu Tây",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/ao-dai-le-mur/ct-1.jpg"
      },
      {
        id: "tay-ao-xep-nep",
        name: "Tay áo xếp nếp",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/ao-dai-le-mur/ct-2.jpg"
      },
      {
        id: "quan-trang-va-guoc-cao-g",
        name: "Quần trắng và guốc cao gót",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/ao-dai-le-mur/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },

  /* ---------- Bổ sung: nữ Lý – Trần, Lê sơ, Mạc (Flow) ---------- */
  {
    id: "nu-ly-tran",
    chapter: "v",
    entry: "tran",
    kind: "nu",
    "class": "dan",
    title: "Phụ nữ khá giả thời Lý – Trần",
    subtitle: "Thế kỷ XI – XIV",
    ratio: [
      487,
      786
    ],
    tint: "#5a4030",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/nu-ly-tran/truoc.jpg"
      },
      sau: {
        src: "assets/nu-ly-tran/sau.jpg"
      }
    },
    details: [
      {
        id: "co-giao-linh-ban-lon",
        name: "Cổ giao lĩnh bản lớn",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/nu-ly-tran/ct-1.jpg"
      },
      {
        id: "hai-vat-ao-tu-than",
        name: "Hai vạt áo tứ thân",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/nu-ly-tran/ct-2.jpg"
      },
      {
        id: "tram-bac",
        name: "Trâm bạc",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/nu-ly-tran/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "vi-dich-le-so",
    chapter: "v",
    entry: "le-so",
    kind: "nu",
    "class": "vua",
    title: "Lễ phục Vĩ Địch của Hoàng thái phi",
    subtitle: "Nhà Lê sơ, khoảng 1434 – 1439",
    ratio: [
      488,
      788
    ],
    tint: "#1f2f55",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/vi-dich-le-so/truoc.jpg"
      },
      sau: {
        src: "assets/vi-dich-le-so/sau.jpg"
      }
    },
    details: [
      {
        id: "chim-tri-xep-muoi-hai-ha",
        name: "Chim trĩ xếp mười hai hàng",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vi-dich-le-so/ct-1.jpg"
      },
      {
        id: "vien-co-theu-rong",
        name: "Viền cổ thêu rồng",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vi-dich-le-so/ct-2.jpg"
      },
      {
        id: "mu-phuong-quan",
        name: "Mũ Phượng Quan",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vi-dich-le-so/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "cong-chua-mac",
    chapter: "vi",
    entry: "mac",
    kind: "nu",
    "class": "vua",
    title: "Công chúa nhà Mạc",
    subtitle: "Theo tượng chùa Phổ Minh",
    ratio: [
      466,
      753
    ],
    tint: "#1f5a3a",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/cong-chua-mac/truoc.jpg"
      },
      sau: {
        src: "assets/cong-chua-mac/sau.jpg"
      }
    },
    details: [
      {
        id: "vay-quay-ngang-uc",
        name: "Váy quây ngang ức",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/cong-chua-mac/ct-1.jpg"
      },
      {
        id: "ao-doi-kham-tay-thung",
        name: "Áo đối khâm tay thụng",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/cong-chua-mac/ct-2.jpg"
      },
      {
        id: "vien-theu-hoa-cuon",
        name: "Viền thêu hoa cuộn",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/cong-chua-mac/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },

  /* ---------- Bổ sung: Cổn Miện, nhà sư (Flow) ---------- */
  {
    id: "con-mien-1830",
    chapter: "vii",
    entry: "nguyen",
    kind: "nam",
    "class": "vua",
    title: "Cổn Miện tế Nam Giao",
    subtitle: "Minh Mạng, năm 1830",
    ratio: [
      500,
      808
    ],
    tint: "#2e7fb0",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/con-mien-1830/truoc.jpg"
      },
      sau: {
        src: "assets/con-mien-1830/sau.jpg"
      }
    },
    details: [
      {
        id: "mu-mien-12-luu",
        name: "Mũ Miện 12 lưu",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/con-mien-1830/ct-1.jpg"
      },
      {
        id: "cac-chuong-tren-ao-con",
        name: "Các chương trên áo Cổn",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/con-mien-1830/ct-2.jpg"
      },
      {
        id: "te-tat-va-ngoc-boi",
        name: "Tế tất và ngọc bội",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/con-mien-1830/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "nha-su-lth",
    chapter: "vi",
    entry: "le-trung-hung",
    kind: "nam",
    "class": "dan",
    title: "Nhà sư",
    subtitle: "Đàng Ngoài, cuối thế kỷ XVIII",
    ratio: [
      492,
      795
    ],
    tint: "#7a5230",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/nha-su-lth/truoc.jpg"
      },
      sau: {
        src: "assets/nha-su-lth/sau.jpg"
      }
    },
    details: [
      {
        id: "non-mat-lo",
        name: "Nón mặt lờ",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/nha-su-lth/ct-1.jpg"
      },
      {
        id: "ao-trang-co-bat-cheo",
        name: "Áo tràng cổ bắt chéo",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/nha-su-lth/ct-2.jpg"
      },
      {
        id: "chuoi-trang",
        name: "Chuỗi tràng",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/nha-su-lth/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },

  /* ---------- Bổ sung từ nguồn người dùng gửi (Flow) ---------- */
  {
    id: "vo-si-tran",
    chapter: "v",
    entry: "tran",
    kind: "nam",
    "class": "linh",
    title: "Võ sĩ đội mũ đầu hổ",
    subtitle: "Nhà Trần, theo tấm ngói Bảo tàng Lịch sử",
    ratio: [
      478,
      771
    ],
    tint: "#4a3a2a",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/vo-si-tran/truoc.jpg"
      },
      sau: {
        src: "assets/vo-si-tran/sau.jpg"
      }
    },
    details: [
      {
        id: "mu-dau-ho",
        name: "Mũ đầu hổ",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vo-si-tran/ct-1.jpg"
      },
      {
        id: "giap-vay-va-ho-tam",
        name: "Giáp vảy và hộ tâm",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vo-si-tran/ct-2.jpg"
      },
      {
        id: "xa-cap-vai",
        name: "Xà cạp vải",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vo-si-tran/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "menh-phu-lth",
    chapter: "vi",
    entry: "le-trung-hung",
    kind: "nu",
    "class": "quan",
    title: "Mệnh phụ",
    subtitle: "Lê Trung Hưng, thế kỷ XVII – XVIII",
    ratio: [
      497,
      803
    ],
    tint: "#5a3d2a",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/menh-phu-lth/truoc.jpg"
      },
      sau: {
        src: "assets/menh-phu-lth/sau.jpg"
      }
    },
    details: [
      {
        id: "khan-phu-dau",
        name: "Khăn phủ đầu",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/menh-phu-lth/ct-1.jpg"
      },
      {
        id: "co-giao-linh-va-ao-tu-th",
        name: "Cổ giao lĩnh và áo tứ thân",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/menh-phu-lth/ct-2.jpg"
      },
      {
        id: "ao-sam-mong",
        name: "Áo sam mỏng",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/menh-phu-lth/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "dan-hue-1822-nam",
    chapter: "vii",
    entry: "nguyen",
    kind: "nam",
    "class": "dan",
    pair: "nu-hue-1822",
    title: "Dân nam lao động ở Huế năm 1822",
    subtitle: "Triều Nguyễn, theo Crawfurd",
    ratio: [
      418,
      675
    ],
    tint: "#5a3d2a",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/dan-hue-1822-nam/truoc.jpg"
      },
      sau: {
        src: "assets/dan-hue-1822-nam/sau.jpg"
      }
    },
    details: [
      {
        id: "non-hinh-chao-up",
        name: "Nón hình chảo úp",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/dan-hue-1822-nam/ct-1.jpg"
      },
      {
        id: "ao-vai-nhuom-cu-nau",
        name: "Áo vải nhuộm củ nâu",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/dan-hue-1822-nam/ct-2.jpg"
      },
      {
        id: "quan-xan-buoc-day-lung",
        name: "Quần xắn buộc dây lưng",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/dan-hue-1822-nam/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "si-tu-nguyen",
    chapter: "vii",
    entry: "nguyen",
    kind: "nam",
    "class": "dan",
    title: "Sĩ tử, lễ phục dân gian",
    subtitle: "Triều Nguyễn, theo Hội điển",
    ratio: [
      561,
      794
    ],
    tint: "#2b2420",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/si-tu-nguyen/truoc.jpg"
      },
      sau: {
        src: "assets/si-tu-nguyen/sau.jpg"
      }
    },
    details: [
      {
        id: "mu-phong-can",
        name: "Mũ Phong Cân",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/si-tu-nguyen/ct-1.jpg"
      },
      {
        id: "ao-giao-linh-mau-tham",
        name: "Áo giao lĩnh màu thâm",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/si-tu-nguyen/ct-2.jpg"
      },
      {
        id: "giay-tat-den",
        name: "Giày tất đen",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/si-tu-nguyen/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },

  /* ---------- Bổ sung: hoàng hậu Nguyễn, quý tộc Đàng Trong (Flow) ---------- */
  {
    id: "hoang-hau-nguyen",
    chapter: "vii",
    entry: "nguyen",
    kind: "nu",
    "class": "vua",
    title: "Triều phục hoàng hậu",
    subtitle: "Triều Nguyễn, theo Hội điển",
    ratio: [
      498,
      804
    ],
    tint: "#d4a017",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/hoang-hau-nguyen/truoc.jpg"
      },
      sau: {
        src: "assets/hoang-hau-nguyen/sau.jpg"
      }
    },
    details: [
      {
        id: "mu-cuu-phuong",
        name: "Mũ Cửu Phượng",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/hoang-hau-nguyen/ct-1.jpg"
      },
      {
        id: "phuong-tron-va-song-nuoc",
        name: "Phượng tròn và sóng nước",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/hoang-hau-nguyen/ct-2.jpg"
      },
      {
        id: "hai-do-theu-phuong",
        name: "Hài đỏ thêu phượng",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/hoang-hau-nguyen/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "quy-ba-dang-trong",
    chapter: "vi",
    entry: "dang-trong",
    kind: "nu",
    "class": "vua",
    pair: "quy-ong-dang-trong",
    title: "Quý bà Đàng Trong",
    subtitle: "Đầu thế kỷ XVII, theo Borri",
    ratio: [
      487,
      787
    ],
    tint: "#b5452a",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/quy-ba-dang-trong/truoc.jpg"
      },
      sau: {
        src: "assets/quy-ba-dang-trong/sau.jpg"
      }
    },
    details: [
      {
        id: "nam-sau-lop-co-ao",
        name: "Năm sáu lớp cổ áo",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/quy-ba-dang-trong/ct-1.jpg"
      },
      {
        id: "non-rong-vanh-vien-lua",
        name: "Nón rộng vành viền lụa",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/quy-ba-dang-trong/ct-2.jpg"
      },
      {
        id: "gau-ao-nhieu-lop",
        name: "Gấu áo nhiều lớp",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/quy-ba-dang-trong/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "quy-ong-dang-trong",
    chapter: "vi",
    entry: "dang-trong",
    kind: "nam",
    "class": "vua",
    pair: "quy-ba-dang-trong",
    title: "Quý ông Đàng Trong",
    subtitle: "Đầu thế kỷ XVII, theo Borri",
    ratio: [
      505,
      816
    ],
    tint: "#2c3566",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/quy-ong-dang-trong/truoc.jpg"
      },
      sau: {
        src: "assets/quy-ong-dang-trong/sau.jpg"
      }
    },
    details: [
      {
        id: "nam-sau-lop-ao-lua",
        name: "Năm sáu lớp áo lụa",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/quy-ong-dang-trong/ct-1.jpg"
      },
      {
        id: "vat-xe-nhu-duoi-cong",
        name: "Vạt xẻ như đuôi công",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/quy-ong-dang-trong/ct-2.jpg"
      },
      {
        id: "non-rong-vanh",
        name: "Nón rộng vành",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/quy-ong-dang-trong/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },

  /* ---------- Bổ sung: Huế 1822, lính phủ 1835 (Flow) ---------- */
  {
    id: "nu-hue-1822",
    pair: "dan-hue-1822-nam",
    chapter: "vii",
    entry: "nguyen",
    kind: "nu",
    "class": "dan",
    title: "Phụ nữ Huế năm 1822",
    subtitle: "Triều Nguyễn, theo Crawfurd",
    ratio: [
      499,
      806
    ],
    tint: "#4a3426",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/nu-hue-1822/truoc.jpg"
      },
      sau: {
        src: "assets/nu-hue-1822/sau.jpg"
      }
    },
    details: [
      {
        id: "khan-van-va-non-rom",
        name: "Khăn vấn và nón rơm",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/nu-hue-1822/ct-1.jpg"
      },
      {
        id: "hai-lop-ao-nam-than",
        name: "Hai lớp áo năm thân",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/nu-hue-1822/ct-2.jpg"
      },
      {
        id: "dep-khong-got",
        name: "Dép không gót",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/nu-hue-1822/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "phu-binh-1835",
    chapter: "vii",
    entry: "nguyen",
    kind: "nam",
    "class": "linh",
    title: "Lính phủ huyện",
    subtitle: "Triều Nguyễn, năm 1835",
    ratio: [
      499,
      805
    ],
    tint: "#1f1f22",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/phu-binh-1835/truoc.jpg"
      },
      sau: {
        src: "assets/phu-binh-1835/sau.jpg"
      }
    },
    details: [
      {
        id: "non-dau-son-den",
        name: "Nón dấu sơn đen",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/phu-binh-1835/ct-1.jpg"
      },
      {
        id: "ao-vai-den-vien-do",
        name: "Áo vải đen viền đỏ",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/phu-binh-1835/ct-2.jpg"
      },
      {
        id: "tay-ao-mau-do",
        name: "Tay áo màu đỏ",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/phu-binh-1835/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },

  /* ---------- Bổ sung: thời Minh Mạng ---------- */
  {
    id: "vua-minh-mang",
    chapter: "vii",
    entry: "nguyen",
    kind: "nam",
    "class": "vua",
    title: "Quân phục vua Minh Mạng",
    subtitle: "Triều Nguyễn, 1820 – 1841",
    ratio: [
      460,
      743
    ],
    tint: "#d4a017",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/vua-minh-mang/truoc.jpg"
      },
      sau: {
        src: "assets/vua-minh-mang/sau.jpg"
      }
    },
    details: [
      {
        id: "mu-vo-dai-long",
        name: "Mũ võ Đại Long",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vua-minh-mang/ct-1.jpg"
      },
      {
        id: "van-kien-thien-thanh",
        name: "Vân kiên thiên thanh",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vua-minh-mang/ct-2.jpg"
      },
      {
        id: "dai-va-the-bai-vang",
        name: "Đai và thẻ bài vàng",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vua-minh-mang/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "vo-quan-minh-mang",
    chapter: "vii",
    entry: "nguyen",
    kind: "nam",
    "class": "quan",
    title: "Võ quan chấp sự lễ Tịch điền",
    subtitle: "Triều Nguyễn, quy định 1827",
    ratio: [
      455,
      734
    ],
    tint: "#2c3e6b",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/vo-quan-minh-mang/truoc.jpg"
      },
      sau: {
        src: "assets/vo-quan-minh-mang/sau.jpg"
      }
    },
    details: [
      {
        id: "mu-ho-dau",
        name: "Mũ Hổ Đầu",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vo-quan-minh-mang/ct-1.jpg"
      },
      {
        id: "thai-bao-hep-tay-mau-lam",
        name: "Thái bào hẹp tay màu lam",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vo-quan-minh-mang/ct-2.jpg"
      },
      {
        id: "dai-lua-lam",
        name: "Đai lụa lam",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vo-quan-minh-mang/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "tinh-binh-1835",
    chapter: "vii",
    entry: "nguyen",
    kind: "nam",
    "class": "linh",
    title: "Tỉnh binh",
    subtitle: "Triều Nguyễn, năm 1835",
    ratio: [
      468,
      755
    ],
    tint: "#8a2a2a",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/tinh-binh-1835/truoc.jpg"
      },
      sau: {
        src: "assets/tinh-binh-1835/sau.jpg"
      }
    },
    details: [
      {
        id: "non-nua-son-vang-cam-lon",
        name: "Nón nứa sơn vàng cắm lông gà",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/tinh-binh-1835/ct-1.jpg"
      },
      {
        id: "ao-ni-do-vien-luc",
        name: "Áo nỉ đỏ viền lục",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/tinh-binh-1835/ct-2.jpg"
      },
      {
        id: "tay-ao-mau-luc",
        name: "Tay áo màu lục",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/tinh-binh-1835/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },

  /* ---------- Bổ sung: Hậu Lê ---------- */
  {
    id: "nguyen-trai",
    chapter: "v",
    entry: "le-so",
    kind: "nam",
    "class": "quan",
    title: "Quan phục theo chân dung Nguyễn Trãi",
    subtitle: "Nhà Lê sơ",
    ratio: [
      489,
      767
    ],
    tint: "#3d6f8f",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/nguyen-trai/truoc.jpg"
      },
      sau: {
        src: "assets/nguyen-trai/sau.jpg"
      }
    },
    details: [
      {
        id: "mu-o-sa-canh-ngan",
        name: "Mũ Ô Sa cánh ngắn",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/nguyen-trai/ct-1.jpg"
      },
      {
        id: "bo-tu-tron-truoc-nguc",
        name: "Bổ tử tròn trước ngực",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/nguyen-trai/ct-2.jpg"
      },
      {
        id: "giay-tich-mui-venh",
        name: "Giày Tích mũi vểnh",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/nguyen-trai/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "vo-quan-le-so",
    chapter: "v",
    entry: "le-so",
    kind: "nam",
    "class": "quan",
    title: "Võ quan tứ phẩm",
    subtitle: "Nhà Lê sơ",
    ratio: [
      474,
      765
    ],
    tint: "#2f5a3a",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/vo-quan-le-so/truoc.jpg"
      },
      sau: {
        src: "assets/vo-quan-le-so/sau.jpg"
      }
    },
    details: [
      {
        id: "non-bac",
        name: "Nón bạc",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vo-quan-le-so/ct-1.jpg"
      },
      {
        id: "bo-tu-ho",
        name: "Bổ tử hổ",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vo-quan-le-so/ct-2.jpg"
      },
      {
        id: "giay-tich",
        name: "Giày Tích",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vo-quan-le-so/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "linh-hau-chua",
    chapter: "vi",
    entry: "dang-ngoai",
    kind: "nam",
    "class": "linh",
    title: "Lính hầu chúa Trịnh",
    subtitle: "Đàng Ngoài, thế kỷ XVIII",
    ratio: [
      485,
      666
    ],
    tint: "#c9a227",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/linh-hau-chua/truoc.jpg"
      },
      sau: {
        src: "assets/linh-hau-chua/sau.jpg"
      }
    },
    details: [
      {
        id: "non-chop-dong",
        name: "Nón chóp đồng",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/linh-hau-chua/ct-1.jpg"
      },
      {
        id: "mieng-voc-do-theu-chu",
        name: "Miếng vóc đỏ thêu chữ",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/linh-hau-chua/ct-2.jpg"
      },
      {
        id: "dep-trang",
        name: "Dép trắng",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/linh-hau-chua/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },

  /* ---------- Trước nhà Lý và 1945–1975 ---------- */
  {
    id: "tien-su-hien-vat",
    chapter: "i",
    entry: "phung-nguyen",
    kind: "hien-vat",
    region: "bac-bo",
    title: "Hiện vật dệt và trang sức",
    subtitle: "Hoà Bình – Gò Mun",
    ratio: [
      889,
      634
    ],
    tint: "#8a6a4a",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/tien-su-hien-vat/truoc.jpg"
      }
    },
    details: [
      {
        id: "vai-vo-cay",
        name: "Vải vỏ cây và bàn đập",
        view: "truoc",
        region: [
          0,
          0,
          50,
          50
        ],
        src: "assets/tien-su-hien-vat/ct-1.jpg"
      },
      {
        id: "vong",
        name: "Vòng đá nephrite",
        view: "truoc",
        region: [
          50,
          0,
          50,
          50
        ],
        src: "assets/tien-su-hien-vat/ct-2.jpg"
      },
      {
        id: "doi",
        name: "Dọi xe sợi",
        view: "truoc",
        region: [
          0,
          50,
          50,
          50
        ],
        src: "assets/tien-su-hien-vat/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "sa-huynh-hien-vat",
    chapter: "ii",
    entry: "sa-huynh",
    kind: "hien-vat",
    region: "mien-trung",
    title: "Trang sức",
    subtitle: "Văn hoá Sa Huỳnh",
    ratio: [
      745,
      575
    ],
    tint: "#2f6b5a",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/sa-huynh-hien-vat/truoc.jpg"
      }
    },
    details: [
      {
        id: "khuyen",
        name: "Khuyên tai hai đầu thú",
        view: "truoc",
        region: [
          0,
          0,
          50,
          50
        ],
        src: "assets/sa-huynh-hien-vat/ct-1.jpg"
      },
      {
        id: "ho",
        name: "Hạt mã não hình hổ",
        view: "truoc",
        region: [
          50,
          0,
          50,
          50
        ],
        src: "assets/sa-huynh-hien-vat/ct-2.jpg"
      },
      {
        id: "cuom",
        name: "Khuyên ba mấu và cườm",
        view: "truoc",
        region: [
          0,
          50,
          50,
          50
        ],
        src: "assets/sa-huynh-hien-vat/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "dong-son-nam",
    chapter: "ii",
    entry: "dong-son",
    kind: "nam",
    "class": "vua",
    region: "bac-bo",
    pair: "dong-son-nu",
    title: "Lễ phục thủ lĩnh",
    subtitle: "Văn hoá Đông Sơn",
    ratio: [
      465,
      751
    ],
    tint: "#6b5a3a",
    motif: "song",
    views: {
      truoc: {
        src: "assets/dong-son-nam/truoc.jpg"
      },
      sau: {
        src: "assets/dong-son-nam/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ lông chim",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/dong-son-nam/ct-1.jpg"
      },
      {
        id: "khuyen",
        name: "Khuyên tai lệch bên",
        view: "truoc",
        region: [
          30,
          10,
          40,
          15
        ],
        src: "assets/dong-son-nam/ct-2.jpg"
      },
      {
        id: "vai",
        name: "Vải gai sọc chàm",
        view: "truoc",
        region: [
          30,
          45,
          40,
          25
        ],
        src: "assets/dong-son-nam/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "dong-son-nu",
    chapter: "ii",
    entry: "dong-son",
    kind: "nu",
    "class": "vua",
    region: "bac-bo",
    pair: "dong-son-nam",
    title: "Lễ phục nữ",
    subtitle: "Văn hoá Đông Sơn",
    ratio: [
      484,
      782
    ],
    tint: "#2a3f55",
    motif: "song",
    views: {
      truoc: {
        src: "assets/dong-son-nu/truoc.jpg"
      },
      sau: {
        src: "assets/dong-son-nu/sau.jpg"
      }
    },
    details: [
      {
        id: "toc",
        name: "Búi tóc búp sen",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/dong-son-nu/ct-1.jpg"
      },
      {
        id: "yem",
        name: "Áo chẽn và yếm",
        view: "truoc",
        region: [
          30,
          15,
          40,
          25
        ],
        src: "assets/dong-son-nu/ct-2.jpg"
      },
      {
        id: "that-lung",
        name: "Thắt lưng búi quả thị",
        view: "truoc",
        region: [
          30,
          45,
          40,
          45
        ],
        src: "assets/dong-son-nu/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "cham-pa-nam",
    chapter: "ii",
    entry: "cham-pa",
    kind: "nam",
    "class": "vua",
    region: "mien-trung",
    pair: "cham-pa-nu",
    title: "Trang phục vua",
    subtitle: "Chăm Pa",
    ratio: [
      438,
      708
    ],
    tint: "#a3402a",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/cham-pa-nam/truoc.jpg"
      },
      sau: {
        src: "assets/cham-pa-nam/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ hoa vàng",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/cham-pa-nam/ct-1.jpg"
      },
      {
        id: "that-lung",
        name: "Thắt lưng vàng",
        view: "truoc",
        region: [
          25,
          40,
          50,
          15
        ],
        src: "assets/cham-pa-nam/ct-2.jpg"
      },
      {
        id: "giay",
        name: "Giày da đỏ",
        view: "truoc",
        region: [
          25,
          88,
          50,
          10
        ],
        src: "assets/cham-pa-nam/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "cham-pa-nu",
    chapter: "ii",
    entry: "cham-pa",
    kind: "nu",
    "class": "vua",
    region: "mien-trung",
    pair: "cham-pa-nam",
    title: "Trang phục hoàng hậu",
    subtitle: "Chăm Pa",
    ratio: [
      427,
      662
    ],
    tint: "#a3402a",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/cham-pa-nu/truoc.jpg"
      },
      sau: {
        src: "assets/cham-pa-nu/sau.jpg"
      }
    },
    details: [
      {
        id: "diadem",
        name: "Diadem vàng",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/cham-pa-nu/ct-1.jpg"
      },
      {
        id: "anh-lac",
        name: "Chuỗi anh lạc",
        view: "truoc",
        region: [
          25,
          15,
          50,
          20
        ],
        src: "assets/cham-pa-nu/ct-2.jpg"
      },
      {
        id: "vong-chan",
        name: "Vòng cổ chân",
        view: "truoc",
        region: [
          25,
          88,
          50,
          10
        ],
        src: "assets/cham-pa-nu/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "phu-nam-nam",
    chapter: "ii",
    entry: "phu-nam",
    kind: "nam",
    "class": "vua",
    region: "nam-bo",
    pair: "phu-nam-nu",
    title: "Quý tộc nam",
    subtitle: "Phù Nam – Óc Eo",
    ratio: [
      413,
      667
    ],
    tint: "#7a3a22",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/phu-nam-nam/truoc.jpg"
      },
      sau: {
        src: "assets/phu-nam-nam/sau.jpg"
      }
    },
    details: [
      {
        id: "nhan",
        name: "Nhẫn vàng khắc ốc",
        view: "truoc",
        region: [
          40,
          40,
          20,
          10
        ],
        src: "assets/phu-nam-nam/ct-1.jpg"
      },
      {
        id: "mat-day",
        name: "Mặt dây vàng",
        view: "truoc",
        region: [
          35,
          15,
          30,
          20
        ],
        src: "assets/phu-nam-nam/ct-2.jpg"
      },
      {
        id: "can-man",
        name: "Vải can mạn",
        view: "truoc",
        region: [
          25,
          45,
          50,
          30
        ],
        src: "assets/phu-nam-nam/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "phu-nam-nu",
    chapter: "ii",
    entry: "phu-nam",
    kind: "nu",
    "class": "dan",
    region: "nam-bo",
    pair: "phu-nam-nam",
    title: "Phụ nữ",
    subtitle: "Phù Nam – Óc Eo",
    ratio: [
      456,
      737
    ],
    tint: "#8a6a4a",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/phu-nam-nu/truoc.jpg"
      },
      sau: {
        src: "assets/phu-nam-nu/sau.jpg"
      }
    },
    details: [
      {
        id: "ao",
        name: "Áo chui đầu",
        view: "truoc",
        region: [
          25,
          15,
          50,
          30
        ],
        src: "assets/phu-nam-nu/ct-1.jpg"
      },
      {
        id: "chuoi",
        name: "Chuỗi hạt",
        view: "truoc",
        region: [
          30,
          12,
          40,
          15
        ],
        src: "assets/phu-nam-nu/ct-2.jpg"
      },
      {
        id: "bong-tai",
        name: "Bông tai vàng",
        view: "truoc",
        region: [
          35,
          0,
          30,
          12
        ],
        src: "assets/phu-nam-nu/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "dan-giao-chi-nam",
    chapter: "iii",
    entry: "bac-thuoc",
    kind: "nam",
    "class": "dan",
    pair: "ba-trieu",
    title: "Dân nam Giao Chỉ",
    subtitle: "Thời Bắc thuộc",
    ratio: [
      458,
      740
    ],
    tint: "#6b4a2a",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/dan-giao-chi-nam/truoc.jpg"
      },
      sau: {
        src: "assets/dan-giao-chi-nam/sau.jpg"
      }
    },
    details: [
      {
        id: "khan",
        name: "Khăn thắt nút trán",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/dan-giao-chi-nam/ct-1.jpg"
      },
      {
        id: "ao",
        name: "Áo chui đầu vạt trái",
        view: "truoc",
        region: [
          25,
          15,
          50,
          25
        ],
        src: "assets/dan-giao-chi-nam/ct-2.jpg"
      },
      {
        id: "that-lung",
        name: "Thắt lưng hai dải",
        view: "truoc",
        region: [
          25,
          45,
          50,
          20
        ],
        src: "assets/dan-giao-chi-nam/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "ba-trieu",
    chapter: "iii",
    entry: "ba-trieu",
    kind: "nu",
    "class": "linh",
    pair: "dan-giao-chi-nam",
    title: "Bà Triệu theo sử chép",
    subtitle: "Khởi nghĩa năm 248",
    ratio: [429, 692],
    tint: "#c9a227",
    motif: "cheo",
    views: {
      truoc: {
        src: "assets/ba-trieu/truoc.jpg"
      },
      sau: {
        src: "assets/ba-trieu/sau.jpg"
      }
    },
    details: [
      {
        id: "ao-gam-vang",
        name: "Áo gấm vàng",
        view: "truoc",
        region: [
          25,
          15,
          50,
          25
        ],
        src: "assets/ba-trieu/ct-1.jpg"
      },
      {
        id: "guoc-mui-cong",
        name: "Guốc mũi cong",
        view: "truoc",
        region: [
          25,
          88,
          50,
          10
        ],
        src: "assets/ba-trieu/ct-2.jpg"
      },
      {
        id: "khan-quan-bui-toc",
        name: "Khăn quấn búi tóc",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/ba-trieu/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "linh-dinh",
    chapter: "iv",
    entry: "dinh",
    kind: "nam",
    "class": "linh",
    title: "Lính Thập đạo",
    subtitle: "Nhà Đinh",
    ratio: [
      485,
      783
    ],
    tint: "#6b4a2a",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/linh-dinh/truoc.jpg"
      },
      sau: {
        src: "assets/linh-dinh/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ Tứ Phương Bình Đính",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/linh-dinh/ct-1.jpg"
      },
      {
        id: "khien",
        name: "Khiên gỗ",
        view: "truoc",
        region: [
          30,
          30,
          40,
          25
        ],
        src: "assets/linh-dinh/ct-2.jpg"
      },
      {
        id: "giao",
        name: "Giáo tre",
        view: "truoc",
        region: [
          5,
          0,
          15,
          90
        ],
        src: "assets/linh-dinh/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "vua-le-dai-hanh",
    chapter: "iv",
    entry: "tien-le",
    kind: "nam",
    "class": "vua",
    title: "Thường phục vua Lê Đại Hành",
    subtitle: "Nhà Tiền Lê",
    ratio: [
      425,
      686
    ],
    tint: "#a3261e",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/vua-le-dai-hanh/truoc.jpg"
      },
      sau: {
        src: "assets/vua-le-dai-hanh/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ đính trân châu",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vua-le-dai-hanh/ct-1.jpg"
      },
      {
        id: "voc",
        name: "Vóc đỏ hoa dệt",
        view: "truoc",
        region: [
          30,
          30,
          40,
          25
        ],
        src: "assets/vua-le-dai-hanh/ct-2.jpg"
      },
      {
        id: "quat",
        name: "Quạt",
        view: "truoc",
        region: [
          30,
          40,
          40,
          20
        ],
        src: "assets/vua-le-dai-hanh/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "bo-doi-1945",
    chapter: "viii",
    entry: "1945-1954",
    kind: "nam",
    "class": "linh",
    pair: "dan-cong-nu-1945",
    title: "Bộ đội Việt Minh",
    subtitle: "Kháng chiến chống Pháp",
    ratio: [
      491,
      792
    ],
    tint: "#6b5a3a",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/bo-doi-1945/truoc.jpg"
      },
      sau: {
        src: "assets/bo-doi-1945/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ nan ngụy trang",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/bo-doi-1945/ct-1.jpg"
      },
      {
        id: "xa-cap",
        name: "Xà cạp và dép lốp",
        view: "truoc",
        region: [
          25,
          75,
          50,
          25
        ],
        src: "assets/bo-doi-1945/ct-2.jpg"
      },
      {
        id: "bao-gao",
        name: "Bao gạo",
        view: "truoc",
        region: [
          20,
          20,
          60,
          40
        ],
        src: "assets/bo-doi-1945/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "dan-cong-nu-1945",
    chapter: "viii",
    entry: "1945-1954",
    kind: "nu",
    "class": "dan",
    pair: "bo-doi-1945",
    title: "Dân công nữ",
    subtitle: "Kháng chiến chống Pháp",
    ratio: [
      469,
      758
    ],
    tint: "#5a3a22",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/dan-cong-nu-1945/truoc.jpg"
      },
      sau: {
        src: "assets/dan-cong-nu-1945/sau.jpg"
      }
    },
    details: [
      {
        id: "non",
        name: "Nón lá, khăn mỏ quạ",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/dan-cong-nu-1945/ct-1.jpg"
      },
      {
        id: "ao",
        name: "Áo cánh nâu",
        view: "truoc",
        region: [
          25,
          15,
          50,
          25
        ],
        src: "assets/dan-cong-nu-1945/ct-2.jpg"
      },
      {
        id: "don-ganh",
        name: "Đòn gánh",
        view: "truoc",
        region: [
          0,
          30,
          100,
          40
        ],
        src: "assets/dan-cong-nu-1945/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "chong-my-nam",
    chapter: "viii",
    entry: "1954-1975",
    kind: "nam",
    "class": "linh",
    pair: "chong-my-nu",
    title: "Quân giải phóng",
    subtitle: "1954 – 1975",
    ratio: [
      498,
      804
    ],
    tint: "#3f5a3a",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/chong-my-nam/truoc.jpg"
      },
      sau: {
        src: "assets/chong-my-nam/sau.jpg"
      }
    },
    details: [
      {
        id: "mu-tai-beo",
        name: "Mũ tai bèo",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/chong-my-nam/ct-1.jpg"
      },
      {
        id: "khan-ran",
        name: "Khăn rằn",
        view: "truoc",
        region: [
          25,
          12,
          50,
          20
        ],
        src: "assets/chong-my-nam/ct-2.jpg"
      },
      {
        id: "dep",
        name: "Dép lốp",
        view: "truoc",
        region: [
          25,
          88,
          50,
          10
        ],
        src: "assets/chong-my-nam/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "chong-my-nu",
    chapter: "viii",
    entry: "1954-1975",
    kind: "nu",
    "class": "dan",
    pair: "chong-my-nam",
    title: "Áo dài màu kem",
    subtitle: "1954 – 1975",
    ratio: [
      458,
      740
    ],
    tint: "#cdbf9f",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/chong-my-nu/truoc.jpg"
      },
      sau: {
        src: "assets/chong-my-nu/sau.jpg"
      }
    },
    details: [
      {
        id: "ta-ao",
        name: "Tà áo và quần",
        view: "truoc",
        region: [
          22,
          58,
          56,
          38
        ],
        src: "assets/chong-my-nu/ct-1.jpg"
      },
      {
        id: "co-ao",
        name: "Cổ áo",
        view: "truoc",
        region: [
          36,
          5,
          28,
          13
        ],
        src: "assets/chong-my-nu/ct-2.jpg"
      },
      {
        id: "co-tay",
        name: "Cổ tay áo đỏ đô",
        view: "truoc",
        region: [
          10,
          40,
          30,
          20
        ],
        src: "assets/chong-my-nu/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "du-kich-nu",
    chapter: "viii",
    entry: "1954-1975",
    kind: "nu",
    "class": "linh",
    title: "Nữ du kích miền Nam",
    subtitle: "1954 – 1975",
    ratio: [
      430,
      694
    ],
    tint: "#1f1f22",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/du-kich-nu/truoc.jpg"
      },
      sau: {
        src: "assets/du-kich-nu/sau.jpg"
      }
    },
    details: [
      {
        id: "non",
        name: "Nón lá",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/du-kich-nu/ct-1.jpg"
      },
      {
        id: "khan-ran",
        name: "Khăn rằn",
        view: "truoc",
        region: [
          25,
          12,
          50,
          20
        ],
        src: "assets/du-kich-nu/ct-2.jpg"
      },
      {
        id: "dep",
        name: "Dép lốp",
        view: "truoc",
        region: [
          25,
          88,
          50,
          10
        ],
        src: "assets/du-kich-nu/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },

  /* ---------- I. Hiện vật mẫu ---------- */
  

  /* ---------- II. Đông Sơn ---------- */
  
  

  /* ---------- V. Lý, Trần ---------- */
  {
    id: "ly-nam", chapter: "v", entry: "ly", kind: "nam", "class": "quan",
    title: "Quan phục", subtitle: "Nhà Lý",
    ratio: [460, 742], tint: "#5a1f33", motif: "ke",
    views: { truoc: { src: "assets/ly-nam/truoc.jpg" }, sau: { src: "assets/ly-nam/sau.jpg" } },
    details: [
      { id: "mu", name: "Mũ Phốc Đầu dát vàng", view: "truoc", region: [8, 2, 84, 16], src: "assets/ly-nam/ct-1.jpg" },
      { id: "ngu-dai", name: "Đai sừng tê và ngư đại", view: "truoc", region: [26, 38, 40, 20], src: "assets/ly-nam/ct-2.jpg" },
      { id: "hia", name: "Hia đen", view: "truoc", region: [25, 82, 50, 16], src: "assets/ly-nam/ct-3.jpg" }
    ],
    description: "Ảnh dựng bằng AI (Gemini) theo mô tả trong sách: mũ Phốc Đầu dát vàng, áo bào tía, đai sừng tê nền đỏ, túi cá vàng (ngư đại), thẻ hốt ngà. Dùng để trưng bày thử, chưa phải hiện vật.",
    sources: [{ label: "Trần Quang Đức, Ngàn năm áo mũ (2013), chương Trang phục thời Lý" }]
  },

  /* ---------- V. Lý (nữ) ---------- */
  {
    id: "ly-nu",
    chapter: "v",
    entry: "ly",
    kind: "nu", pair: "dan-ly-nam",
    "class": "dan",
    title: "Dân nữ",
    subtitle: "Nhà Lý",
    ratio: [423, 673],
    tint: "#4d6b52",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/ly-nu/truoc.jpg"
      },
      sau: {
        src: "assets/ly-nu/sau.jpg"
      }
    },
    details: [
      {
        id: "tram-bac",
        name: "Trâm bạc",
        view: "truoc",
        region: [
          40,
          0,
          20,
          8
        ],
        src: "assets/ly-nu/ct-1.jpg"
      },
      {
        id: "co-ao-giao-linh",
        name: "Cổ áo giao lĩnh",
        view: "truoc",
        region: [
          30,
          18,
          40,
          16
        ],
        src: "assets/ly-nu/ct-2.jpg"
      },
      {
        id: "dep-rom",
        name: "Dép rơm",
        view: "truoc",
        region: [
          30,
          88,
          40,
          10
        ],
        src: "assets/ly-nu/ct-3.jpg"
      }
    ],
    description: "Ảnh dựng bằng AI (Gemini) theo mô tả trong sách, dùng để trưng bày thử, chưa phải hiện vật. Áo giao lĩnh màu lục tay thụng, váy quây đen, trâm bạc. Sách ghi người thời Lý đi chân đất; dép da kẹp ngón là loại sách chép cho đàn ông thời Lý.",
    sources: [
      {
        label: "Trần Quang Đức, Ngàn năm áo mũ (2013), chương Trang phục thời Lý"
      }
    ]
  },

  /* ---------- V. Trần ---------- */
  {
    id: "tran-nam",
    chapter: "v",
    entry: "tran",
    kind: "nam",
    "class": "quan",
    title: "Quan phục",
    subtitle: "Nhà Trần",
    ratio: [461, 745],
    tint: "#5b1f2c",
    motif: "cheo",
    views: {
      truoc: {
        src: "assets/tran-nam/truoc.jpg"
      },
      sau: {
        src: "assets/tran-nam/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ Đinh Tự",
        view: "truoc",
        region: [
          30,
          0,
          40,
          18
        ],
        src: "assets/tran-nam/ct-1.jpg"
      },
      {
        id: "tay-ao",
        name: "Tay áo thụng",
        view: "truoc",
        region: [
          0,
          30,
          35,
          30
        ],
        src: "assets/tran-nam/ct-2.jpg"
      },
      {
        id: "hia",
        name: "Hia đen",
        view: "truoc",
        region: [
          25,
          85,
          50,
          14
        ],
        src: "assets/tran-nam/ct-3.jpg"
      }
    ],
    description: "Ảnh dựng bằng AI (Gemini) theo mô tả trong sách, dùng để trưng bày thử, chưa phải hiện vật. Mũ Đinh Tự sơn xanh sẫm (từ năm 1301), áo bào tía tay thụng rộng theo lệnh năm 1300, đai sừng tê, hốt ngà.",
    sources: [
      {
        label: "Trần Quang Đức, Ngàn năm áo mũ (2013), chương Trang phục thời Trần"
      }
    ]
  },
  {
    id: "tran-nu",
    chapter: "v",
    entry: "tran",
    kind: "nu", pair: "dan-tran-nam",
    "class": "dan",
    title: "Dân nữ",
    subtitle: "Nhà Trần",
    ratio: [436, 704],
    tint: "#2a2a2c",
    motif: "cheo",
    views: {
      truoc: {
        src: "assets/tran-nu/truoc.jpg"
      },
      sau: {
        src: "assets/tran-nu/sau.jpg"
      }
    },
    details: [
      {
        id: "co-ao-tron-lot-trang",
        name: "Cổ áo tròn, lót trắng",
        view: "truoc",
        region: [
          30,
          10,
          40,
          14
        ],
        src: "assets/tran-nu/ct-1.jpg"
      },
      {
        id: "bon-vat-ao",
        name: "Bốn vạt áo",
        view: "truoc",
        region: [
          20,
          50,
          60,
          30
        ],
        src: "assets/tran-nu/ct-2.jpg"
      },
      {
        id: "vay-quay-den",
        name: "Váy quây đen",
        view: "truoc",
        region: [
          25,
          88,
          50,
          10
        ],
        src: "assets/tran-nu/ct-3.jpg"
      }
    ],
    description: "Ảnh dựng bằng AI (Gemini) theo mô tả trong sách, dùng để trưng bày thử, chưa phải hiện vật. Áo cổ tròn bốn vạt màu đen huyền lộ cổ lót trắng, váy đen, theo ghi chép của sứ Nguyên Trần Cương Trung.",
    sources: [
      {
        label: "Trần Quang Đức, Ngàn năm áo mũ (2013), chương Trang phục thời Trần"
      }
    ]
  },

  /* ---------- V. Lê sơ ---------- */
  {
    id: "le-so-nam",
    chapter: "v",
    entry: "le-so",
    kind: "nam",
    "class": "quan",
    title: "Thường phục quan văn",
    subtitle: "Nhà Lê sơ",
    ratio: [478, 694],
    tint: "#8f1f22",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/le-so-nam/truoc.jpg"
      },
      sau: {
        src: "assets/le-so-nam/sau.jpg"
      }
    },
    details: [
      {
        id: "mu-o-sa",
        name: "Mũ Ô Sa",
        view: "truoc",
        region: [
          15,
          0,
          70,
          16
        ],
        src: "assets/le-so-nam/ct-1.jpg"
      },
      {
        id: "bo-tu-tien-hac",
        name: "Bổ tử tiên hạc",
        view: "truoc",
        region: [
          33,
          28,
          34,
          20
        ],
        src: "assets/le-so-nam/ct-2.jpg"
      },
      {
        id: "giay-tich-do",
        name: "Giày Tích đỏ",
        view: "truoc",
        region: [
          25,
          85,
          50,
          14
        ],
        src: "assets/le-so-nam/ct-3.jpg"
      }
    ],
    description: "Ảnh dựng bằng AI (Gemini) theo mô tả trong sách, dùng để trưng bày thử, chưa phải hiện vật. Thường phục quan văn: mũ Ô Sa cánh hơi chúc về trước (lệnh 1486), áo đỏ, bổ tử tiên hạc (quy chế 1471), gấu áo cách đất 2 tấc (lệnh 1488).",
    sources: [
      {
        label: "Trần Quang Đức, Ngàn năm áo mũ (2013), chương Trang phục thời Lê, phần Lê sơ"
      }
    ]
  },

  /* ---------- VI. Lê Trung Hưng ---------- */
  {
    id: "le-trung-hung-nam",
    chapter: "vi",
    entry: "le-trung-hung",
    kind: "nam",
    "class": "quan",
    region: "dang-ngoai",
    title: "Triều phục quan văn",
    subtitle: "Lê Trung Hưng",
    ratio: [451, 729],
    tint: "#8f1f22",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/le-trung-hung-nam/truoc.jpg"
      },
      sau: {
        src: "assets/le-trung-hung-nam/sau.jpg"
      }
    },
    details: [
      {
        id: "mu-phoc-dau",
        name: "Mũ Phốc Đầu",
        view: "truoc",
        region: [
          20,
          0,
          60,
          16
        ],
        src: "assets/le-trung-hung-nam/ct-1.jpg"
      },
      {
        id: "dai-sung-te-boc-la-do",
        name: "Đai sừng tê bọc là đỏ",
        view: "truoc",
        region: [
          25,
          38,
          50,
          14
        ],
        src: "assets/le-trung-hung-nam/ct-2.jpg"
      },
      {
        id: "bo-tu-tien-hac",
        name: "Bổ tử tiên hạc",
        view: "truoc",
        region: [
          25,
          85,
          50,
          14
        ],
        src: "assets/le-trung-hung-nam/ct-3.jpg"
      }
    ],
    description: "Ảnh dựng bằng AI (Gemini) theo mô tả trong sách, dùng để trưng bày thử, chưa phải hiện vật. Triều phục quan văn nhất phẩm theo quy chế 1725: mũ Phốc Đầu, áo bào đỏ có phú hậu, bổ tử tiên hạc, đai sừng tê sức bạc bọc là đỏ.",
    sources: [
      {
        label: "Trần Quang Đức, Ngàn năm áo mũ (2013), chương Trang phục thời Lê, phần Lê Trung Hưng"
      }
    ]
  },
  {
    id: "le-trung-hung-nu",
    chapter: "vi",
    entry: "le-trung-hung",
    kind: "nu", pair: "chua-trinh",
    "class": "vua",
    region: "dang-ngoai",
    title: "Lễ phục hậu phi",
    subtitle: "Lê Trung Hưng",
    ratio: [460, 743],
    tint: "#b23a1e",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/le-trung-hung-nu/truoc.jpg"
      },
      sau: {
        src: "assets/le-trung-hung-nu/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ có tượng Phật",
        view: "truoc",
        region: [
          35,
          0,
          30,
          12
        ],
        src: "assets/le-trung-hung-nu/ct-1.jpg"
      },
      {
        id: "phu-vai",
        name: "Diềm phủ vai",
        view: "truoc",
        region: [
          16,
          14,
          68,
          20
        ],
        src: "assets/le-trung-hung-nu/ct-2.jpg"
      },
      {
        id: "hai",
        name: "Hài thêu",
        view: "truoc",
        region: [
          25,
          88,
          50,
          10
        ],
        src: "assets/le-trung-hung-nu/ct-3.jpg"
      }
    ],
    description: "Ảnh dựng bằng AI (Gemini) theo mô tả trong sách, dùng để trưng bày thử, chưa phải hiện vật. Lễ phục hậu phi theo tượng thờ thế kỷ XVII–XVIII: mũ có tượng Phật nhỏ giữa trán, vân kiên thêu rồng phượng, chuỗi ngọc anh lạc. Màu đỏ son và vàng kim là giả định, sách không ghi màu.",
    sources: [
      {
        label: "Trần Quang Đức, Ngàn năm áo mũ (2013), chương Trang phục thời Lê, phần hậu cung Lê Trung Hưng"
      }
    ]
  },

  /* ---------- VI. Đàng Trong, Tây Sơn ---------- */
  {
    id: "dang-trong-nu",
    chapter: "vi",
    entry: "dang-trong",
    kind: "nu", pair: "dan-dang-trong-nam",
    "class": "dan",
    region: "dang-trong",
    title: "Dân nữ",
    subtitle: "Đàng Trong",
    ratio: [498, 804],
    tint: "#7a4a2a",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/dang-trong-nu/truoc.jpg"
      },
      sau: {
        src: "assets/dang-trong-nu/sau.jpg"
      }
    },
    details: [
      {
        id: "co-ao",
        name: "Cổ đứng, khuy chéo",
        view: "truoc",
        region: [
          25,
          12,
          50,
          18
        ],
        src: "assets/dang-trong-nu/ct-1.jpg"
      },
      {
        id: "khan-van",
        name: "Khăn vấn",
        view: "truoc",
        region: [
          35,
          0,
          30,
          10
        ],
        src: "assets/dang-trong-nu/ct-2.jpg"
      },
      {
        id: "dep-khong-got",
        name: "Dép không gót",
        view: "truoc",
        region: [
          25,
          88,
          50,
          10
        ],
        src: "assets/dang-trong-nu/ct-3.jpg"
      }
    ],
    description: "Ảnh dựng bằng AI (Gemini) theo mô tả trong sách, dùng để trưng bày thử, chưa phải hiện vật. Thường phục sau cuộc đổi áo năm 1744: áo năm thân cổ đứng cài khuy chéo, quần hai ống rộng (\"quần chân áo chít\"), theo mô tả của John Barrow năm 1792. Guốc gỗ là chi tiết thêm, sách không ghi.",
    sources: [
      {
        label: "Trần Quang Đức, Ngàn năm áo mũ (2013), phụ khảo Cải cách y phục Đàng Trong năm 1744"
      }
    ]
  },
  {
    id: "tay-son-nam",
    chapter: "vi",
    entry: "tay-son",
    kind: "nam",
    "class": "vua",
    title: "Triều phục vua Quang Trung",
    subtitle: "Triều Tây Sơn",
    ratio: [460, 742],
    tint: "#9e1b22",
    motif: "song",
    views: {
      truoc: {
        src: "assets/tay-son-nam/truoc.jpg"
      },
      sau: {
        src: "assets/tay-son-nam/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ Xung Thiên",
        view: "truoc",
        region: [
          25,
          0,
          50,
          18
        ],
        src: "assets/tay-son-nam/ct-1.jpg"
      },
      {
        id: "rong",
        name: "Rồng thêu trên long bào",
        view: "truoc",
        region: [
          30,
          25,
          40,
          25
        ],
        src: "assets/tay-son-nam/ct-2.jpg"
      },
      {
        id: "hia",
        name: "Hia đen",
        view: "truoc",
        region: [
          25,
          85,
          50,
          14
        ],
        src: "assets/tay-son-nam/ct-3.jpg"
      }
    ],
    description: "Ảnh dựng bằng AI (Gemini) theo mô tả trong sách, dùng để trưng bày thử, chưa phải hiện vật. Triều phục hoàng đế theo tranh vua Quang Trung trong lễ mừng thọ Càn Long: mũ Xung Thiên, long bào đỏ thêu rồng mây, sóng nước.",
    sources: [
      {
        label: "Trần Quang Đức, Ngàn năm áo mũ (2013), chương Trang phục thời Tây Sơn"
      }
    ]
  },

  /* ---------- VII. Nguyễn ---------- */
  {
    id: "nguyen-nam",
    chapter: "vii",
    entry: "nguyen",
    kind: "nam",
    "class": "quan",
    title: "Triều phục quan văn",
    subtitle: "Triều Nguyễn",
    ratio: [465, 750],
    tint: "#7a5427",
    motif: "song",
    views: {
      truoc: {
        src: "assets/nguyen-nam/truoc.jpg"
      },
      sau: {
        src: "assets/nguyen-nam/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ cánh ngang",
        view: "truoc",
        region: [
          2,
          0,
          96,
          16
        ],
        src: "assets/nguyen-nam/ct-1.jpg"
      },
      {
        id: "nguc-ao",
        name: "Rồng thêu trên ngực áo",
        view: "truoc",
        region: [
          30,
          25,
          40,
          25
        ],
        src: "assets/nguyen-nam/ct-2.jpg"
      },
      {
        id: "gau-ao",
        name: "Thủy ba ở gấu áo",
        view: "truoc",
        region: [
          20,
          75,
          60,
          15
        ],
        src: "assets/nguyen-nam/ct-3.jpg"
      }
    ],
    description: "Ảnh dựng bằng AI (Gemini) theo mô tả trong sách, dùng để trưng bày thử, chưa phải hiện vật. Triều phục quan văn chánh nhất phẩm theo quy chế 1845: mũ Phốc Đầu tròn trang sức vàng, mãng bào màu cổ đồng thêu tứ linh, gấu áo thêu thủy ba.",
    sources: [
      {
        label: "Trần Quang Đức, Ngàn năm áo mũ (2013), chương Trang phục thời Nguyễn"
      }
    ]
  },
  {
    id: "nguyen-nu",
    chapter: "vii",
    entry: "nguyen",
    kind: "nu", pair: "vua-nguyen",
    "class": "vua",
    title: "Áo Nhật Bình cung tần",
    subtitle: "Triều Nguyễn",
    ratio: [445, 718],
    tint: "#a3172a",
    motif: "song",
    views: {
      truoc: {
        src: "assets/nguyen-nu/truoc.jpg"
      },
      sau: {
        src: "assets/nguyen-nu/sau.jpg"
      }
    },
    details: [
      {
        id: "khan-vanh",
        name: "Khăn vành",
        view: "truoc",
        region: [
          25,
          0,
          50,
          12
        ],
        src: "assets/nguyen-nu/ct-1.jpg"
      },
      {
        id: "co-ao",
        name: "Cổ áo Nhật Bình",
        view: "truoc",
        region: [
          30,
          15,
          40,
          25
        ],
        src: "assets/nguyen-nu/ct-2.jpg"
      },
      {
        id: "hai",
        name: "Hài thêu",
        view: "truoc",
        region: [
          25,
          88,
          50,
          10
        ],
        src: "assets/nguyen-nu/ct-3.jpg"
      }
    ],
    description: "Ảnh dựng bằng AI (Gemini) theo mô tả trong sách, dùng để trưng bày thử, chưa phải hiện vật. Áo Nhật Bình của cung tần (đặt năm 1807): bản cổ lớn hình chữ nhật trước ngực, dải buộc dưới ức; khăn vành xanh lam quấn nhiều vòng. Màu đỏ là giả định.",
    sources: [
      {
        label: "Trần Quang Đức, Ngàn năm áo mũ (2013), chương Trang phục thời Nguyễn, phần hậu cung"
      }
    ]
  },

  /* ---------- Tầng lớp: vua chúa, quan, dân, lính ---------- */
  {
    id: "vua-ly",
    chapter: "v",
    entry: "ly",
    kind: "nam",
    "class": "vua",
    title: "Lễ phục vua",
    subtitle: "Nhà Lý",
    ratio: [
      466,
      752
    ],
    tint: "#1f2c4f",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/vua-ly/truoc.jpg"
      },
      sau: {
        src: "assets/vua-ly/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ Bình Thiên",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vua-ly/ct-1.jpg"
      },
      {
        id: "khuc-linh",
        name: "Phương tâm khúc lĩnh",
        view: "truoc",
        region: [
          30,
          15,
          40,
          20
        ],
        src: "assets/vua-ly/ct-2.jpg"
      },
      {
        id: "giay",
        name: "Giày Tích đỏ",
        view: "truoc",
        region: [
          25,
          88,
          50,
          10
        ],
        src: "assets/vua-ly/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "dan-ly-nam",
    chapter: "v",
    entry: "ly",
    kind: "nam", pair: "ly-nu",
    "class": "dan",
    title: "Dân nam",
    subtitle: "Nhà Lý",
    ratio: [418, 675],
    tint: "#2a2a2c",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/dan-ly-nam/truoc.jpg"
      },
      sau: {
        src: "assets/dan-ly-nam/sau.jpg"
      }
    },
    details: [
      {
        id: "non-oc-lat-truc",
        name: "Nón ốc lạt trúc",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/dan-ly-nam/ct-1.jpg"
      },
      {
        id: "quat-long-hac",
        name: "Quạt lông hạc",
        view: "truoc",
        region: [
          30,
          40,
          40,
          20
        ],
        src: "assets/dan-ly-nam/ct-2.jpg"
      },
      {
        id: "dep-rom",
        name: "Dép rơm",
        view: "truoc",
        region: [
          25,
          88,
          50,
          10
        ],
        src: "assets/dan-ly-nam/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "tuong-ly-tran",
    chapter: "v",
    entry: "ly",
    kind: "nam",
    "class": "linh",
    title: "Giáp tướng",
    subtitle: "Lý – Trần",
    ratio: [
      475,
      767
    ],
    tint: "#6b4a2a",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/tuong-ly-tran/truoc.jpg"
      },
      sau: {
        src: "assets/tuong-ly-tran/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ trụ",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/tuong-ly-tran/ct-1.jpg"
      },
      {
        id: "ho-tam",
        name: "Hộ tâm tròn",
        view: "truoc",
        region: [
          30,
          22,
          40,
          18
        ],
        src: "assets/tuong-ly-tran/ct-2.jpg"
      },
      {
        id: "dau-ho",
        name: "Đầu hổ trên vai",
        view: "truoc",
        region: [
          10,
          15,
          30,
          18
        ],
        src: "assets/tuong-ly-tran/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "linh-ly-tran",
    chapter: "v",
    entry: "tran",
    kind: "nam",
    "class": "linh",
    title: "Lính",
    subtitle: "Lý – Trần",
    ratio: [
      445,
      718
    ],
    tint: "#6b4a2a",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/linh-ly-tran/truoc.jpg"
      },
      sau: {
        src: "assets/linh-ly-tran/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ Tứ Phương Bình Đính",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/linh-ly-tran/ct-1.jpg"
      },
      {
        id: "khien",
        name: "Khiên gỗ",
        view: "truoc",
        region: [
          30,
          30,
          40,
          25
        ],
        src: "assets/linh-ly-tran/ct-2.jpg"
      },
      {
        id: "giao",
        name: "Giáo tre đầu sắt",
        view: "truoc",
        region: [
          5,
          0,
          15,
          90
        ],
        src: "assets/linh-ly-tran/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "vua-tran",
    chapter: "v",
    entry: "tran",
    kind: "nam",
    "class": "vua",
    title: "Thường triều vua",
    subtitle: "Nhà Trần",
    ratio: [471, 761],
    tint: "#8a7a55",
    motif: "cheo",
    views: {
      truoc: {
        src: "assets/vua-tran/truoc.jpg"
      },
      sau: {
        src: "assets/vua-tran/sau.jpg"
      }
    },
    details: [
      {
        id: "mu-quyen-van",
        name: "Mũ Quyển Vân",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vua-tran/ct-1.jpg"
      },
      {
        id: "ao-bao-trang",
        name: "Áo bào trắng",
        view: "truoc",
        region: [
          25,
          38,
          50,
          12
        ],
        src: "assets/vua-tran/ct-2.jpg"
      },
      {
        id: "dai-kim-long",
        name: "Đai Kim Long",
        view: "truoc",
        region: [
          25,
          85,
          50,
          14
        ],
        src: "assets/vua-tran/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "dan-tran-nam",
    chapter: "v",
    entry: "tran",
    kind: "nam", pair: "tran-nu",
    "class": "dan",
    title: "Dân nam",
    subtitle: "Nhà Trần",
    ratio: [469, 758],
    tint: "#2a2a2c",
    motif: "cheo",
    views: {
      truoc: {
        src: "assets/dan-tran-nam/truoc.jpg"
      },
      sau: {
        src: "assets/dan-tran-nam/sau.jpg"
      }
    },
    details: [
      {
        id: "khan-xanh-nguoi-co-chuc",
        name: "Khăn xanh người có chức",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/dan-tran-nam/ct-1.jpg"
      },
      {
        id: "ao-den-xe-bon-vat",
        name: "Áo đen xẻ bốn vạt",
        view: "truoc",
        region: [
          25,
          55,
          50,
          30
        ],
        src: "assets/dan-tran-nam/ct-2.jpg"
      },
      {
        id: "quan-la-trang",
        name: "Quần là trắng",
        view: "truoc",
        region: [
          25,
          88,
          50,
          10
        ],
        src: "assets/dan-tran-nam/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "quan-ho",
    chapter: "v",
    entry: "ho",
    kind: "nam",
    "class": "quan",
    title: "Quan phục",
    subtitle: "Nhà Hồ",
    ratio: [
      450,
      727
    ],
    tint: "#5a1f3a",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/quan-ho/truoc.jpg"
      },
      sau: {
        src: "assets/quan-ho/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ Cao Sơn",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/quan-ho/ct-1.jpg"
      },
      {
        id: "ao",
        name: "Áo tía tay hẹp",
        view: "truoc",
        region: [
          25,
          20,
          50,
          25
        ],
        src: "assets/quan-ho/ct-2.jpg"
      },
      {
        id: "giay",
        name: "Giày Tích",
        view: "truoc",
        region: [
          25,
          88,
          50,
          10
        ],
        src: "assets/quan-ho/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "vua-le-so",
    chapter: "v",
    entry: "le-so",
    kind: "nam",
    "class": "vua",
    title: "Thường phục vua",
    subtitle: "Nhà Lê sơ",
    ratio: [
      448,
      723
    ],
    tint: "#b38a1e",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/vua-le-so/truoc.jpg"
      },
      sau: {
        src: "assets/vua-le-so/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ Xung Thiên",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vua-le-so/ct-1.jpg"
      },
      {
        id: "rong",
        name: "Rồng ổ trước bụng",
        view: "truoc",
        region: [
          30,
          30,
          40,
          25
        ],
        src: "assets/vua-le-so/ct-2.jpg"
      },
      {
        id: "dai",
        name: "Đai ngọc",
        view: "truoc",
        region: [
          25,
          38,
          50,
          12
        ],
        src: "assets/vua-le-so/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "linh-le-so",
    chapter: "v",
    entry: "le-so",
    kind: "nam",
    "class": "linh",
    title: "Lính",
    subtitle: "Nhà Lê sơ",
    ratio: [460, 742],
    tint: "#6b3a2a",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/linh-le-so/truoc.jpg"
      },
      sau: {
        src: "assets/linh-le-so/sau.jpg"
      }
    },
    details: [
      {
        id: "non-dong",
        name: "Nón đồng",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/linh-le-so/ct-1.jpg"
      },
      {
        id: "ao-nau-dam-dai-vai",
        name: "Áo nâu đậm, đai vải",
        view: "truoc",
        region: [
          25,
          30,
          50,
          25
        ],
        src: "assets/linh-le-so/ct-2.jpg"
      },
      {
        id: "quan-do-xa-cap",
        name: "Quần đỏ, xà cạp",
        view: "truoc",
        region: [
          25,
          70,
          50,
          25
        ],
        src: "assets/linh-le-so/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "vua-mac",
    chapter: "vi",
    entry: "mac",
    kind: "nam",
    "class": "vua",
    title: "Triều phục vua",
    subtitle: "Nhà Mạc",
    ratio: [
      455,
      735
    ],
    tint: "#b38a1e",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/vua-mac/truoc.jpg"
      },
      sau: {
        src: "assets/vua-mac/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ chữ Vương",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vua-mac/ct-1.jpg"
      },
      {
        id: "bo-tu",
        name: "Bổ tử rồng",
        view: "truoc",
        region: [
          30,
          25,
          40,
          20
        ],
        src: "assets/vua-mac/ct-2.jpg"
      },
      {
        id: "te-tat",
        name: "Dải tế tất ba lớp",
        view: "truoc",
        region: [
          30,
          50,
          40,
          30
        ],
        src: "assets/vua-mac/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "chua-trinh",
    chapter: "vi",
    entry: "dang-ngoai",
    kind: "nam", pair: "le-trung-hung-nu",
    "class": "vua",
    region: "dang-ngoai",
    title: "Triều phục chúa Trịnh",
    subtitle: "Đàng Ngoài",
    ratio: [
      465,
      750
    ],
    tint: "#5a1f3a",
    motif: "song",
    views: {
      truoc: {
        src: "assets/chua-trinh/truoc.jpg"
      },
      sau: {
        src: "assets/chua-trinh/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ Xung Thiên",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/chua-trinh/ct-1.jpg"
      },
      {
        id: "rong",
        name: "Rồng mây trên áo tía",
        view: "truoc",
        region: [
          30,
          25,
          40,
          25
        ],
        src: "assets/chua-trinh/ct-2.jpg"
      },
      {
        id: "thuy-ba",
        name: "Sóng nước ở gấu áo",
        view: "truoc",
        region: [
          20,
          75,
          60,
          15
        ],
        src: "assets/chua-trinh/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "dan-lth-nam",
    chapter: "vi",
    entry: "le-trung-hung",
    kind: "nam",
    "class": "dan",
    region: "dang-ngoai",
    pair: "dan-lth-nu",
    title: "Dân nam",
    subtitle: "Lê Trung Hưng",
    ratio: [
      442,
      713
    ],
    tint: "#d8cdb5",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/dan-lth-nam/truoc.jpg"
      },
      sau: {
        src: "assets/dan-lth-nam/sau.jpg"
      }
    },
    details: [
      {
        id: "non",
        name: "Nón lá sen",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/dan-lth-nam/ct-1.jpg"
      },
      {
        id: "co-ao",
        name: "Cổ giao lĩnh",
        view: "truoc",
        region: [
          30,
          18,
          40,
          18
        ],
        src: "assets/dan-lth-nam/ct-2.jpg"
      },
      {
        id: "kho",
        name: "Khố vải",
        view: "truoc",
        region: [
          30,
          55,
          40,
          20
        ],
        src: "assets/dan-lth-nam/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "dan-lth-nu",
    chapter: "vi",
    entry: "le-trung-hung",
    kind: "nu",
    "class": "dan",
    region: "dang-ngoai",
    pair: "dan-lth-nam",
    title: "Dân nữ",
    subtitle: "Lê Trung Hưng",
    ratio: [
      443,
      716
    ],
    tint: "#8a5a33",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/dan-lth-nu/truoc.jpg"
      },
      sau: {
        src: "assets/dan-lth-nu/sau.jpg"
      }
    },
    details: [
      {
        id: "khan",
        name: "Khăn quấn giấu tóc",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/dan-lth-nu/ct-1.jpg"
      },
      {
        id: "yem",
        name: "Yếm và áo tứ thân",
        view: "truoc",
        region: [
          30,
          18,
          40,
          25
        ],
        src: "assets/dan-lth-nu/ct-2.jpg"
      },
      {
        id: "that-lung",
        name: "Thắt lưng lụa",
        view: "truoc",
        region: [
          25,
          45,
          50,
          15
        ],
        src: "assets/dan-lth-nu/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "linh-lth",
    chapter: "vi",
    entry: "le-trung-hung",
    kind: "nam",
    "class": "linh",
    region: "dang-ngoai",
    title: "Lính cấm vệ",
    subtitle: "Lê Trung Hưng",
    ratio: [
      438,
      707
    ],
    tint: "#2c2a3a",
    motif: "cham",
    views: {
      truoc: {
        src: "assets/linh-lth/truoc.jpg"
      },
      sau: {
        src: "assets/linh-lth/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ Đa La",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/linh-lth/ct-1.jpg"
      },
      {
        id: "tay-ao",
        name: "Một tay rộng, một tay hẹp",
        view: "truoc",
        region: [
          0,
          20,
          100,
          30
        ],
        src: "assets/linh-lth/ct-2.jpg"
      },
      {
        id: "vai",
        name: "Vải Thanh Cát",
        view: "truoc",
        region: [
          30,
          40,
          40,
          20
        ],
        src: "assets/linh-lth/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "dan-dang-trong-nam",
    chapter: "vi",
    entry: "dang-trong",
    kind: "nam", pair: "dang-trong-nu",
    "class": "dan",
    region: "dang-trong",
    title: "Dân nam",
    subtitle: "Đàng Trong",
    ratio: [
      464,
      749
    ],
    tint: "#5a3a22",
    motif: "ke",
    views: {
      truoc: {
        src: "assets/dan-dang-trong-nam/truoc.jpg"
      },
      sau: {
        src: "assets/dan-dang-trong-nam/sau.jpg"
      }
    },
    details: [
      {
        id: "khan",
        name: "Khăn quấn đầu",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/dan-dang-trong-nam/ct-1.jpg"
      },
      {
        id: "co-ao",
        name: "Cổ đứng, khuy chéo",
        view: "truoc",
        region: [
          25,
          15,
          50,
          18
        ],
        src: "assets/dan-dang-trong-nam/ct-2.jpg"
      },
      {
        id: "quan",
        name: "Quần hai ống",
        view: "truoc",
        region: [
          25,
          65,
          50,
          30
        ],
        src: "assets/dan-dang-trong-nam/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "linh-tay-son",
    chapter: "vi",
    entry: "tay-son",
    kind: "nam",
    "class": "linh",
    title: "Lính",
    subtitle: "Triều Tây Sơn",
    ratio: [
      458,
      739
    ],
    tint: "#7a1f2e",
    motif: "song",
    views: {
      truoc: {
        src: "assets/linh-tay-son/truoc.jpg"
      },
      sau: {
        src: "assets/linh-tay-son/sau.jpg"
      }
    },
    details: [
      {
        id: "non",
        name: "Nón đính lông chiên đỏ",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/linh-tay-son/ct-1.jpg"
      },
      {
        id: "ao",
        name: "Áo đỏ tía",
        view: "truoc",
        region: [
          25,
          25,
          50,
          25
        ],
        src: "assets/linh-tay-son/ct-2.jpg"
      },
      {
        id: "xa-cap",
        name: "Xà cạp",
        view: "truoc",
        region: [
          25,
          70,
          50,
          25
        ],
        src: "assets/linh-tay-son/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "vua-nguyen",
    chapter: "vii",
    entry: "nguyen",
    kind: "nam", pair: "nguyen-nu",
    "class": "vua",
    title: "Triều phục hoàng đế",
    subtitle: "Triều Nguyễn",
    ratio: [
      456,
      736
    ],
    tint: "#c9a227",
    motif: "song",
    views: {
      truoc: {
        src: "assets/vua-nguyen/truoc.jpg"
      },
      sau: {
        src: "assets/vua-nguyen/sau.jpg"
      }
    },
    details: [
      {
        id: "mu",
        name: "Mũ Cửu Long",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/vua-nguyen/ct-1.jpg"
      },
      {
        id: "rong",
        name: "Rồng mây và chữ Thọ",
        view: "truoc",
        region: [
          30,
          25,
          40,
          25
        ],
        src: "assets/vua-nguyen/ct-2.jpg"
      },
      {
        id: "hia",
        name: "Hia thêu rồng",
        view: "truoc",
        region: [
          25,
          85,
          50,
          14
        ],
        src: "assets/vua-nguyen/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "dan-nguyen-nam",
    chapter: "vii",
    entry: "nguyen",
    kind: "nam",
    "class": "dan",
    pair: "dan-nguyen-nu",
    title: "Dân nam",
    subtitle: "Triều Nguyễn",
    ratio: [
      452,
      730
    ],
    tint: "#1f1f22",
    motif: "song",
    views: {
      truoc: {
        src: "assets/dan-nguyen-nam/truoc.jpg"
      },
      sau: {
        src: "assets/dan-nguyen-nam/sau.jpg"
      }
    },
    details: [
      {
        id: "khan",
        name: "Khăn vấn lụa đen",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/dan-nguyen-nam/ct-1.jpg"
      },
      {
        id: "ao",
        name: "Áo năm thân",
        view: "truoc",
        region: [
          25,
          15,
          50,
          20
        ],
        src: "assets/dan-nguyen-nam/ct-2.jpg"
      },
      {
        id: "quan",
        name: "Quần lĩnh đỏ",
        view: "truoc",
        region: [
          25,
          65,
          50,
          30
        ],
        src: "assets/dan-nguyen-nam/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "dan-nguyen-nu",
    chapter: "vii",
    entry: "nguyen",
    kind: "nu",
    "class": "dan",
    pair: "dan-nguyen-nam",
    title: "Dân nữ Bắc Kỳ",
    subtitle: "Triều Nguyễn",
    ratio: [
      420,
      679
    ],
    tint: "#7a4a2a",
    motif: "song",
    views: {
      truoc: {
        src: "assets/dan-nguyen-nu/truoc.jpg"
      },
      sau: {
        src: "assets/dan-nguyen-nu/sau.jpg"
      }
    },
    details: [
      {
        id: "non",
        name: "Nón quai thao",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/dan-nguyen-nu/ct-1.jpg"
      },
      {
        id: "khan",
        name: "Khăn mỏ quạ",
        view: "truoc",
        region: [
          35,
          5,
          30,
          12
        ],
        src: "assets/dan-nguyen-nu/ct-2.jpg"
      },
      {
        id: "yem",
        name: "Yếm và áo tứ thân",
        view: "truoc",
        region: [
          30,
          18,
          40,
          25
        ],
        src: "assets/dan-nguyen-nu/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },
  {
    id: "linh-nguyen",
    chapter: "vii",
    entry: "nguyen",
    kind: "nam",
    "class": "linh",
    title: "Lính",
    subtitle: "Triều Nguyễn",
    ratio: [
      461,
      745
    ],
    tint: "#2f5a3a",
    motif: "song",
    views: {
      truoc: {
        src: "assets/linh-nguyen/truoc.jpg"
      },
      sau: {
        src: "assets/linh-nguyen/sau.jpg"
      }
    },
    details: [
      {
        id: "non",
        name: "Nón đen",
        view: "truoc",
        region: [
          30,
          0,
          40,
          16
        ],
        src: "assets/linh-nguyen/ct-1.jpg"
      },
      {
        id: "van-kien",
        name: "Vân kiên viền đỏ",
        view: "truoc",
        region: [
          15,
          14,
          70,
          18
        ],
        src: "assets/linh-nguyen/ct-2.jpg"
      },
      {
        id: "song-khai",
        name: "Áo song khai",
        view: "truoc",
        region: [
          25,
          55,
          50,
          30
        ],
        src: "assets/linh-nguyen/ct-3.jpg"
      }
    ],
    description: "",
    sources: []
  },

  /* ---------- VIII. 1954–1975 ---------- */
  
  
];
