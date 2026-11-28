/* NẾP VIỆT — MÔ TẢ CHI TIẾT TỪNG BỘ THEO TÀI LIỆU
   Khoá là id của bộ trong data/garments.js. Mỗi bộ gồm:
     lead      một câu giới thiệu
     parts     các mục [tên mục, nội dung]; mỗi ý ghi nguồn trong ngoặc (số trang theo bản PDF của sách)
     ai        những chi tiết trên ảnh không có trong tài liệu (giả định khi dựng ảnh bằng AI)
     sources   danh sách nguồn
   Mục nào không có thì bỏ trống; khu mô tả trên web tự ẩn khi bộ đó không có mô tả.
*/
window.NV = window.NV || {};

var NNAM = "Trần Quang Đức, Ngàn năm áo mũ: lịch sử trang phục Việt Nam 1009–1945 (2013)";
var PTH = "Phan Thanh Hải, “Từ cải cách trang phục dưới thời Võ vương Nguyễn Phúc Khoát và vua Minh Mạng…”, Tạp chí Nghiên cứu và Phát triển, số 7 (161), 2020";

NV.notes = {
  "ly-nam": {
    lead: "Thường phục của bá quan nhà Lý sau năm 1059, bộ áo mũ mặc trong các buổi chầu thường ngày.",
    parts: [
      ["Bối cảnh", "Năm 1059, Lý Thánh Tông áp dụng Công phục nhà Tống và buộc quan phải đội mũ Phốc Đầu, đi hia mới được vào triều (Toàn thư; Ngàn năm áo mũ, tr. 38). Nhà Lý nhiều vàng, chuộng xa hoa: năm 1156 vua Tống phải cấm bán đoạn sợi vàng cho người An Nam (Ngàn năm áo mũ, tr. 29)."],
      ["Mũ", "Phốc Đầu có hai cánh chuồn dài, thẳng, nằm ngang, dùng từ 1059 đến 1300. Khác nhà Tống ở chỗ mũ Phốc Đầu nhà Lý được dát vàng (Ngàn năm áo mũ, tr. 41)."],
      ["Áo", "Áo bào cổ tròn. Màu phân phẩm theo lối Tống, từ cao xuống thấp: tía, đỏ, lục, biếc, xanh. Áo ít hoa văn, rồng mây chỉ dệt chìm (Phan Huy Chú; Ngàn năm áo mũ, tr. 41). Năm 1040, quan phẩm 1–5 mặc bào gấm, phẩm 6–9 mặc bào vóc (Ngàn năm áo mũ, tr. 42)."],
      ["Đai và ngư đại", "Đai sừng tê nền đỏ, đai vàng, hốt đều dát vàng (Ngàn năm áo mũ, tr. 29, 42). Quan văn đeo ngư đại, túi hình con cá treo ở đai; lối ban thưởng cao nhất là “áo tía kèm cá vàng”. Ngư đại vàng của sứ nhà Lý được người Tống tả là rất dài và lớn (Ngàn năm áo mũ, tr. 42–44)."],
      ["Hốt và hia", "Thẻ hốt cầm tay khi vào chầu; hia là giày cổ cao bắt buộc từ năm 1059 (Ngàn năm áo mũ, tr. 38)."]
    ],
    ai: "Màu tía được chọn vì là màu cao nhất trong thang phẩm. Hình rồng dệt chìm, kiểu thắt đai và cách cài hốt là phần AI tự dựng.",
    sources: [NNAM + ", chương I: Trang phục thời Lý, tr. 27–44"]
  },
  "ly-nu": {
    lead: "Trang phục phụ nữ thời Lý theo ghi chép của người Tống về Giao Chỉ.",
    parts: [
      ["Áo", "Phụ nữ ưa mặc áo trực lĩnh (tức giao lĩnh, cổ bắt chéo) màu lục, thụng tay (Ngàn năm áo mũ, tr. 47). Tác giả tán đồng giả thiết áo tứ thân, giống áo Bối tử thời Tống, đã phổ biến từ thời này (Ngàn năm áo mũ, tr. 48)."],
      ["Váy", "Thắt váy màu đen (Ngàn năm áo mũ, tr. 47)."],
      ["Tóc", "Kiểu tóc chủ đạo là búi chuy kế, tức búi củ hành to cỡ nắm tay, đặt sau đỉnh đầu hoặc gần gáy. Ngoài ra có người để tóc ngắn hoặc xoã tóc (Ngàn năm áo mũ, tr. 48–50)."],
      ["Màu và dáng người", "Màu trang phục chủ đạo là màu tối. Người thời Lý nhuộm răng đen; sang hay hèn phần nhiều đi chân đất (Ngàn năm áo mũ, tr. 29, 47). Khi có đi thì là dép, hài làm bằng rơm, cói hoặc vải."]
    ],
    ai: "Đôi dép rơm là phần dựng thêm. Trâm bạc sách chép cho đàn ông (trâm bạc hoặc sắt). Thắt lưng cùng màu áo là giả định.",
    sources: [NNAM + ", chương I: Trang phục thời Lý, tr. 46–50"]
  },
  "tran-nam": {
    lead: "Quan phục nhà Trần sau cải cách đời Trần Anh Tông (1300–1301), khi triều phục Đại Việt đã có dáng riêng.",
    parts: [
      ["Bối cảnh", "Vì “ghét Nguyên mến Tống”, nhà Trần giữ điển chương nhà Lý và gần như không mặc theo nhà Nguyên (Ngàn năm áo mũ, tr. 55–57). Năm 1254, Trần Thái Tông định quy chế y phục bá quan (Ngàn năm áo mũ, tr. 60, 63)."],
      ["Mũ Đinh Tự", "Tháng Giêng năm 1301, quan văn lẫn võ cùng đội mũ Đinh Tự, có dải tua tía pha biếc gọi là “Tử tu gián bích” (Ngàn năm áo mũ, tr. 63, 66). Sứ Nguyên Trần Cương Trung năm 1293 tả mũ làm bằng lụa quết sơn màu xanh sẫm, sợi sắt quây quanh trán, thân mũ cao rồi uốn cong ra sau chạm gáy. Tác giả cho rằng nét ngang của chữ Đinh tượng trưng trán mũ, nét sổ móc là thân mũ (Ngàn năm áo mũ, tr. 66)."],
      ["Áo", "Năm 1300, Trần Anh Tông cấm áo tay hẹp, bắt dùng áo tay thụng rộng từ 9 tấc đến 1 thước 2 (Ngàn năm áo mũ, tr. 56). Màu tía là phục sắc cao nhất; việc ban hay tước áo tía do Thượng hoàng quyết (Ngàn năm áo mũ, tr. 64)."],
      ["Đai và hốt", "Đai bằng sừng tê hoặc vàng, hốt bằng ngà, tuỳ phẩm trật (Ngàn năm áo mũ, tr. 64)."]
    ],
    ai: "Sách không ghi riêng loại giày của quan thời Trần; đôi hia đen theo lệ từ thời Lý. Kiểu cổ tròn và độ dài áo là phần AI tự dựng.",
    sources: [NNAM + ", chương II: Trang phục thời Trần, tr. 54–66"]
  },
  "tran-nu": {
    lead: "Trang phục phụ nữ thời Trần theo ghi chép của sứ thần nhà Nguyên Trần Cương Trung (1292–1293).",
    parts: [
      ["Áo", "Từ vương hầu tới thứ dân đều mặc áo cổ tròn bốn vạt màu đen huyền. Phụ nữ cũng mặc áo đen nhưng để lộ cổ áo trắng bên trong. Theo Trần Cương Trung, các màu xanh, đỏ, vàng, tía “tuyệt nhiên không có” (Ngàn năm áo mũ, tr. 71)."],
      ["Màu trắng", "Thời Trần, thường phục màu trắng được coi là cao quý, dành cho vua; dân mặc trắng bị coi là tiếm phận, riêng phụ nữ thì không bị cấm (An Nam chí lược; Ngàn năm áo mũ, tr. 59)."],
      ["Tóc", "Phụ nữ cắt tóc ngắn để dài chừng ba tấc, buộc trên đỉnh đầu, uốn ngọn thắt lại như ngòi bút, không để tóc mai (Ngàn năm áo mũ, tr. 74)."],
      ["Chân", "Năm 1292, sứ Nguyên ghi dân Việt đều đi chân đất (Ngàn năm áo mũ, tr. 72). Hài da sách nhắc là đồ của số ít người sang (tr. 71)."]
    ],
    ai: "Sách không mô tả váy của phụ nữ thời Trần; váy quây đen trong ảnh là giả định theo màu áo.",
    sources: [NNAM + ", chương II: Trang phục thời Trần, tr. 59, 71–74"]
  },
  "le-so-nam": {
    lead: "Thường phục quan văn thời Lê sơ, sau quy chế bổ tử năm 1471 của Lê Thánh Tông.",
    parts: [
      ["Bối cảnh", "Năm 1437, Nguyễn Trãi và hoạn quan Lương Đăng được giao định quan phục; vua theo Lương Đăng, phần lớn theo áo mũ nhà Minh. Bá quan có ba loại: Triều phục, Công phục và Thường phục. Thường phục mặc trong buổi Thường triều là mũ Ô Sa với áo cổ tròn đính bổ tử (Ngàn năm áo mũ, tr. 84–85, 90–91)."],
      ["Mũ Ô Sa", "Mũ quan văn thân tròn, hai cánh chuồn tròn to bản (Ngàn năm áo mũ, tr. 265–266). Ngày 26/5/1486, quan vào chầu phải đội Ô Sa với hai cánh hơi hướng về phía trước, không để phẳng hay lệch (Ngàn năm áo mũ, tr. 93)."],
      ["Áo và màu", "Từ tháng 6/1466: quan nhất đến tam phẩm mặc đỏ, tứ và ngũ phẩm mặc lục, còn lại mặc xanh (Ngàn năm áo mũ, tr. 91–92). Năm 1488: áo bào cách đất 2 tấc (khoảng 8 cm), tay áo rộng 1 thước 3 tấc (khoảng 50 cm) (Ngàn năm áo mũ, tr. 93)."],
      ["Bổ tử", "Tháng 9 nhuận năm 1471, Lê Thánh Tông chính thức áp dụng bổ tử, vua gọi là “Hung bối”, hạn trăm ngày phải theo: “văn thêu chim, võ vẽ thú”. Quan chính phẩm thêu một con, tòng phẩm thêu hai con; mây nước, màu, kim tuyến được tuỳ ý (Ngàn năm áo mũ, tr. 93–94). Theo quy chế năm 1500, quan văn nhất và nhị phẩm mang bổ tử tiên hạc (Ngàn năm áo mũ, tr. 91–92)."],
      ["Đai", "Năm 1500: quan nhất và nhị phẩm dùng đai sừng tê sức bạc (Ngàn năm áo mũ, tr. 91–92)."]
    ],
    ai: "Giày Tích (hai lớp đế, đế dưới bằng gỗ) theo sách: Đinh Liệt đi giày Tích đỏ, chân dung Nguyễn Trãi cũng đi giày Tích (Ngàn năm áo mũ, tr. 95). Dáng giày cụ thể là phần AI tự dựng.",
    sources: [NNAM + ", chương III: Trang phục thời Lê, phần Lê sơ, tr. 83–95"]
  },
  "le-trung-hung-nam": {
    lead: "Triều phục quan văn nhất phẩm thời Lê Trung Hưng theo quy chế năm 1725.",
    parts: [
      ["Bối cảnh", "Quy chế áo mũ bá quan được sửa ba lần: năm 1661 thêm Thị phục để hầu phủ chúa, năm 1721 sửa phần Thị phục, năm 1725 đưa triều phục về gần quy chế năm 1500 (Ngàn năm áo mũ, tr. 171)."],
      ["Mũ", "Triều phục gồm mũ Phốc Đầu, bổ phục và đai (Ngàn năm áo mũ, tr. 172). Phốc Đầu là mũ hai tầng, tầng sau cao để chứa búi tóc, hai cánh chuồn nằm ngang (Ngàn năm áo mũ, tr. 266). Sứ thần Triều Tiên năm 1713 lấy làm lạ khi thấy quan nhà Lê xoã tóc rồi mới đội mũ (Ngàn năm áo mũ, tr. 173, 195)."],
      ["Áo", "Về màu áo, đỏ đứng đầu, rồi đến xanh, rồi huyền (Ngàn năm áo mũ, tr. 172). Áo bào có hai cánh phú hậu dôi ra hai bên sườn theo quy chế nhà Minh (Ngàn năm áo mũ, tr. 266)."],
      ["Bổ tử", "Theo quy chế 1725, quan văn nhất và nhị phẩm mang bổ tử tiên hạc; quan võ cùng bậc mang bạch trạch (Ngàn năm áo mũ, tr. 172)."],
      ["Đai", "Đai năm 1725 đi từ đai sừng tê sức bạc bọc là đỏ, xuống đai đồi mồi, rồi đai tốc hương (Ngàn năm áo mũ, tr. 172)."]
    ],
    ai: "Để chân đất theo giáo sĩ Marini: quan vào chầu phải đi chân đất, chỉ vua được đi hài (Ngàn năm áo mũ, tr. 171).",
    sources: [NNAM + ", chương III: Trang phục thời Lê, phần Lê Trung Hưng, tr. 171–176"]
  },
  "le-trung-hung-nu": {
    lead: "Lễ phục hậu phi thời Lê Trung Hưng, dựng theo tượng thờ thế kỷ XVII–XVIII, nguồn gần như duy nhất còn lại.",
    parts: [
      ["Mũ", "Mũ trên tượng có dạng như vương miện, vây quanh là hoa văn ngọn lửa, giữa trán có tượng Phật ngồi (Ngàn năm áo mũ, tr. 185–186)."],
      ["Áo", "Áo trong cổ giao lĩnh, khoác ngoài áo đối khâm (Ngàn năm áo mũ, tr. 186). Áo đối khâm có hai vạt buông song song, không bắt chéo."],
      ["Phủ vai và chuỗi ngọc", "Trên vai là vân kiên (tấm phủ vai) thêu rồng phượng, kèm các dải anh lạc (chuỗi ngọc) rủ xuống. Tác giả cho rằng đây có thể là lễ phục của hậu phi (Ngàn năm áo mũ, tr. 186–187)."],
      ["Ngày thường", "Ngày thường các bà mặc áo giao lĩnh hoặc áo tứ thân, váy quây ngang ức, xoã tóc (Ngàn năm áo mũ, tr. 187)."]
    ],
    ai: "Sách không ghi màu: đỏ son và vàng kim là giả định. Hài thêu mũi cong, hoa văn diềm phủ vai và chiều dài váy là phần AI tự dựng.",
    sources: [NNAM + ", chương III: Trang phục thời Lê, phần hậu cung Lê Trung Hưng, tr. 185–187"]
  },
  "dang-trong-nu": {
    lead: "Thường phục phụ nữ Đàng Trong sau cuộc đổi áo năm 1744 của Võ vương Nguyễn Phúc Khoát, tiền thân của áo dài.",
    parts: [
      ["Bối cảnh", "Năm 1744, chúa Nguyễn Phúc Khoát xưng vương và ra lệnh đổi y phục toàn cõi, cả cung đình lẫn dân gian. Trai gái Thuận Hoá, Quảng Nam phải mặc áo hẹp tay, phụ nữ mặc như nam giới (Ngàn năm áo mũ, tr. 200). Đại Nam thực lục chép: “Thế là văn vật một phen đổi mới.” (Ngàn năm áo mũ, tr. 200)"],
      ["Áo năm thân", "Áo may bằng năm khổ vải: hai khổ vạt trước, hai khổ vạt sau và một khổ ngắn dôi ra ở thân phải; khác áo tứ thân và giao lĩnh may bằng bốn khổ (Ngàn năm áo mũ, tr. 203). Áo cổ đứng, cài khuy bên phải (Phan Thanh Hải, tr. 41)."],
      ["Quần", "Dân gọi bộ mới là “quần chân áo chít”: quần chân là quần hai ống, thay cho váy (quần không đáy) cũ (Ngàn năm áo mũ, tr. 201, 203)."],
      ["Lời người đương thời", "Năm 1778, Chapman thấy đàn ông và đàn bà Nam Hà mặc giống nhau: áo dài thả lỏng, cổ nhỏ cài cúc, ống tay rất dài rộng phủ kín bàn tay (Ngàn năm áo mũ, tr. 203). Năm 1792, John Barrow tả phụ nữ mặc áo vải bông dài lụng thụng màu nâu hoặc xanh tới giữa đùi, quần đen vải thô rất rộng; dịp lễ, quý bà mặc chồng ba bốn áo màu dài ngắn khác nhau (Ngàn năm áo mũ, tr. 207)."],
      ["Khăn", "Dã sử lược biên chép nam nữ đều mặc áo nhu bào, mặc quần, vấn khăn (Ngàn năm áo mũ, tr. 201)."]
    ],
    ai: "Khăn đen có nguồn: sứ thần Crawfurd ghi năm 1822 người Huế quấn khăn luôn màu đen hoặc xanh (Journal of an Embassy, 1830, tr. 278–279). Ảnh đã tạo lại với đôi dép không gót theo Crawfurd (tr. 279–280), thay cho đôi guốc gỗ trước đây.",
    sources: [NNAM + ", phụ khảo Cải cách y phục Đàng Trong năm 1744, tr. 200–203, 207", PTH + ", tr. 40–42"]
  },
  "tay-son-nam": {
    lead: "Triều phục hoàng đế thời Tây Sơn, theo tranh vẽ vua Quang Trung trong lễ mừng thọ Càn Long.",
    parts: [
      ["Mũ Xung Thiên", "Tranh “Càn Long bát tuần vạn thọ khánh điển đồ” vẽ Quang Trung đội mũ Xung Thiên (Ngàn năm áo mũ, tr. 205), loại mũ có hai cánh chuồn hướng lên trời (Ngàn năm áo mũ, tr. 267). Năm 1778, người Anh Chapman thấy Thái Đức đế Nguyễn Nhạc đội Xung Thiên đính vàng và đá quý; trước mũ treo một viên đá lớn, rung sáng mỗi khi vua cử động (Ngàn năm áo mũ, tr. 204–205)."],
      ["Long bào", "Trong tranh, vua mặc long bào đỏ thêu rồng mây, sóng nước (Ngàn năm áo mũ, tr. 205). Quang Trung gửi mẫu xin dệt mãng bào nhưng mẫu là áo cổ tròn theo quy chế Hán chứ không theo kiểu Mãn; Càn Long nhận xét: “Trẫm biết tục nước ấy xưa nay theo quy chế Hán.” (Ngàn năm áo mũ, tr. 205)"],
      ["Đai", "Theo Thanh thực lục, đai vua dùng trong nước là đai nền đỏ; Càn Long muốn ban thêm đai nền vàng (Ngàn năm áo mũ, tr. 205)."],
      ["Bối cảnh", "Tác giả nhận định phẩm phục Tây Sơn chịu ảnh hưởng cuộc đổi áo năm 1744 và có nhiều nét giống quy chế thời Gia Long về sau (Ngàn năm áo mũ, tr. 204). Chiếu lên ngôi cho dân hai miền giữ lối mặc riêng, chỉ áo mũ vào chầu phải theo chế độ mới (Ngàn năm áo mũ, tr. 208)."]
    ],
    ai: "Đôi hia và kiểu thêu rồng chi tiết là phần AI tự dựng. Người trong bức chân dung “Nguyễn Quang Bình” có đúng là Quang Trung hay không vẫn còn tranh cãi.",
    sources: [NNAM + ", chương IV: Trang phục thời Tây Sơn, tr. 204–208"]
  },
  "nguyen-nam": {
    lead: "Triều phục quan văn chánh nhất phẩm triều Nguyễn theo quy chế sửa năm 1845.",
    parts: [
      ["Bối cảnh", "Quy chế triều phục và thường phục của bá quan được đặt năm 1804, sửa năm 1845, chủ yếu ở phần trang sức mũ Phốc Đầu (Ngàn năm áo mũ, tr. 220). Đại triều mồng một, rằm ở điện Thái Hoà; Thường triều mồng 5, 10, 20, 25 ở điện Cần Chánh (Ngàn năm áo mũ, tr. 216)."],
      ["Mũ", "Quan văn đội Phốc Đầu tròn, quan võ đội Phốc Đầu vuông, ngự sử đội mũ Giải Trãi gắn hai sừng bạc (Ngàn năm áo mũ, tr. 225, 227). Phẩm hàm phân biệt bằng trang sức vàng hay bạc trên mũ; từ tứ phẩm trở xuống chuyển dần sang bạc (Ngàn năm áo mũ, tr. 228–229)."],
      ["Mãng bào", "Quan nhất đến tam phẩm mặc mãng bào. Màu theo quy chế 1845: trên nhất phẩm tía, chánh nhất phẩm cổ đồng, tòng nhất phẩm thiên thanh, chánh nhị phẩm cam bích, tòng nhị phẩm quan lục, chánh tam phẩm bảo lam, tòng tam phẩm ngọc lam (Ngàn năm áo mũ, tr. 229). Mãng bào còn gọi Tứ linh bào vì thêu long, ly, quy, phượng; năm 1832 Minh Mạng bỏ tên tục này, chỉ gọi là mãng bào (Ngàn năm áo mũ, tr. 230, 267)."],
      ["Hoa văn", "Gấu áo thêu thuỷ ba (sóng nước), hoa văn của áo bào thời Lê và Nguyễn; hai cánh phú hậu dôi ra hai bên sườn (Ngàn năm áo mũ, tr. 266)."]
    ],
    ai: "Kiểu đai, hốt và hia, cùng bố cục rồng trên ngực, là phần AI tự dựng theo mô tả chung.",
    sources: [NNAM + ", chương V: Trang phục thời Nguyễn, tr. 216–230"]
  },
  "nguyen-nu": {
    lead: "Áo Nhật Bình và khăn vành của cung tần triều Nguyễn.",
    parts: [
      ["Áo Nhật Bình", "Đặt năm 1807, có gốc từ áo Phi Phong thời Minh. Áo xẻ cổ kiểu đối khâm, bản cổ lớn tạo hình chữ nhật trước ngực, có dải buộc dưới ức. Đây là triều phục của cung tần nhất đến tứ giai, và thường phục của hoàng thái hậu, hoàng hậu, công chúa (Ngàn năm áo mũ, tr. 243, 265)."],
      ["Khăn vành", "Cuối triều, áo Nhật Bình đi cùng khăn vành, phần lớn màu xanh lam, quấn có khi 20–30 vòng; về sau lan ra dân gian (Ngàn năm áo mũ, tr. 243)."],
      ["Màu theo bậc", "Hoàng thái hậu và hoàng hậu đội mũ Cửu Phượng, mặc phượng bào vàng chính sắc; từ 1845, công chúa mặc phượng bào màu hoa xích (Ngàn năm áo mũ, tr. 239–242)."]
    ],
    ai: "Sách không ghi màu riêng cho áo Nhật Bình của cung tần: màu đỏ là giả định. Váy trắng và đôi hài thêu là phần AI tự dựng.",
    sources: [NNAM + ", chương V: Trang phục thời Nguyễn, phần hậu cung, tr. 239–243"]
  }
};
