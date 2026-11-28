/* NẾP VIỆT — MÔ TẢ THEO TƯ LIỆU, PHẦN 2: các bộ theo tầng lớp (vua chúa, quan, dân, lính).
   Cùng cấu trúc với data/mo-ta.js. Nạp sau mo-ta.js. */
window.NV = window.NV || {};
NV.notes = NV.notes || {};

(function () {
  var NNAM = "Trần Quang Đức, Ngàn năm áo mũ: lịch sử trang phục Việt Nam 1009–1945 (2013)";
  var QL = "Phạm Văn Sơn, Quân lực Việt Nam dưới các triều đại phong kiến, quyển I (1971)";
  var add = {
    "vua-ly": {
      lead: "Lễ phục Cổn Miện của vua nhà Lý trong các đại lễ.",
      parts: [
        ["Mũ", "Vua đội mũ Bình Thiên, tên khác của mũ Miện có các chuỗi ngọc (lưu). Năm 1215, Trần Tự Khánh trả lại mũ Bình Thiên cho vua Lý Huệ Tông (Đại Việt sử lược; Ngàn năm áo mũ, tr. 29). Tác giả cho rằng đây là dạng mũ Thông Thiên gắn tấm miện bản, trang sức toàn bằng vàng (Ngàn năm áo mũ, tr. 30–31)."],
        ["Áo Cổn", "Theo quy chế Tống: áo xanh thêu 8 chương (mặt trời, mặt trăng, sao, núi, rồng, chim trĩ, lửa, chén tông di), xiêm đỏ thêu 4 chương, áo trung đơn trắng, đại đới, tế tất, ngọc bội (Ngàn năm áo mũ, tr. 31–32)."],
        ["Nét riêng", "Phương tâm khúc lĩnh, tức vòng cổ tròn có hình vuông, làm bằng lụa trắng đính vàng và ngọc châu, được coi là nét đặc sắc riêng của Lý – Trần (Ngàn năm áo mũ, tr. 32)."],
        ["Giày", "Giày Tích màu đỏ (Ngàn năm áo mũ, tr. 31–32)."]
      ],
      ai: "Vì tư liệu hiếm, sách khảo chung Cổn Miện Lý – Trần, chủ yếu dựa trên quy chế Tống. Hình dáng cụ thể của mũ và cách bố trí các chương trên áo là phần dựng thêm.",
      sources: [NNAM + ", chương I: Trang phục thời Lý, tr. 29–33"]
    },
    "dan-ly-nam": {
      lead: "Đàn ông thường dân thời Lý theo ghi chép của người Tống.",
      parts: [
        ["Áo và xiêm", "Áo Sam màu đen, cổ tròn, bó sát, xẻ bốn vạt (áo Tứ Điên), không thắt lưng; quây xiêm đen, bên trong mặc quần là trắng (Ngàn năm áo mũ, tr. 47)."],
        ["Đầu tóc", "Tóc bọc khăn the đen đỉnh tròn nhỏ, chuốt cao, thơm, bóng như sơn; cài trâm bạc hoặc sắt (Ngàn năm áo mũ, tr. 47, 50)."],
        ["Đồ dùng", "Sách chép dép da kẹp ngón, quạt lông hạc, nón ốc đan bằng lạt trúc (Ngàn năm áo mũ, tr. 47). Ảnh dùng dép rơm bện kẹp ngón, loại dép thủ công phổ biến của dân thường."]
      ],
      ai: "Dép rơm thay cho dép da sách chép, để tránh hình dép da kiểu hiện đại; dáng nón ốc là phần AI tự dựng.",
      sources: [NNAM + ", chương I: Trang phục thời Lý, tr. 46–50"]
    },
    "tuong-ly-tran": {
      lead: "Giáp tướng lĩnh thời Lý – Trần, dựng theo tượng Kim Cương chùa Long Đọi và tượng ở di tích Bảo Tháp.",
      parts: [
        ["Giáp", "Tượng Kim Cương chùa Long Đọi cho thấy giáp phỏng kiểu Minh Quang thời Đường: hộ tâm tròn trước ngực, đầu hổ ở vai (Ngàn năm áo mũ, tr. 45). Tướng thời Trần mặc giáp Minh Quang kế thừa từ thời Lý; tượng ở Bảo Tháp có vạt giáp che hạ bộ kiểu vảy cá (Ngàn năm áo mũ, tr. 70–71)."],
        ["Bối cảnh", "Năm 1009 và 1014, Đại Việt xin nhà Tống giáp trụ vàng (Ngàn năm áo mũ, tr. 44–45). Võ tướng thời Trần đeo phù chỉ cấp bậc: Phạm Ngũ Lão lần lượt được ban Vân phù, Kim phù, Quy phù, Hổ phù (Ngàn năm áo mũ, tr. 71)."]
      ],
      ai: "Mũ trụ, áo lót đỏ và ủng da là phần dựng thêm; tượng chỉ cho biết dáng giáp.",
      sources: [NNAM + ", chương I và II, phần quân đội, tr. 44–46, 70–71"]
    },
    "linh-ly-tran": {
      lead: "Lính bộ thời Lý – Trần.",
      parts: [
        ["Mũ", "Lính đội mũ da Tứ Phương Bình Đính, loại mũ có từ năm 974 (Ngàn năm áo mũ, tr. 45–46, 70)."],
        ["Thân", "Phần đông lính cởi trần, đóng khố (Ngàn năm áo mũ, tr. 45, 70). Lính nhà Lý xăm rồng ở bụng, lưng, đùi và xăm ba chữ “Thiên tử quân” trên trán; lính nhà Trần thích chữ “Sát Thát” trên tay (Ngàn năm áo mũ, tr. 45–46; Quân lực, phần binh phục)."],
        ["Vũ khí", "Khiên gỗ và giáo tre được ghi cho quân thời Đinh – Tiền Lê, ngay trước nhà Lý."]
      ],
      ai: "Màu khố, dải đai chàm và dáng mũ hộp vuông là phần dựng thêm. Hình xăm không thể hiện được vì ảnh không có người.",
      sources: [NNAM + ", tr. 44–46, 70", QL]
    },
    "vua-tran": {
      lead: "Thường triều của vua nhà Trần, khi màu trắng là màu cao quý dành cho vua.",
      parts: [
        ["Mũ", "Theo An Nam chí lược, vua Trần có bốn loại mũ: Bình Thiên, Quyển Vân, Phù Dung, Đường Cân. Quyển Vân là tên khác của mũ Thông Thiên thời Tống, đỉnh cao, chóp uốn cong ra sau như mây cuộn (Ngàn năm áo mũ, tr. 57)."],
        ["Áo", "Thường phục coi màu trắng là cao quý, nên áo thường triều của vua phần nhiều là áo bào trắng (Ngàn năm áo mũ, tr. 59)."],
        ["Đai", "Trong đại lễ, vua đeo đai Kim Long, tay cầm ngọc khuê (Ngàn năm áo mũ, tr. 79)."]
      ],
      ai: "Rồng dệt chìm trên áo là suy đoán của tác giả cho áo bào Lý – Trần. Đai Kim Long sách ghi cho đại lễ, còn ảnh dùng cho thường triều. Đôi giày vải đen là phần dựng thêm.",
      sources: [NNAM + ", chương II: Trang phục thời Trần, tr. 57–60, 79"]
    },
    "dan-tran-nam": {
      lead: "Đàn ông thường dân thời Trần theo sứ Nguyên Trần Cương Trung (1292–1293).",
      parts: [
        ["Áo và quần", "Từ vương hầu tới thứ dân đều mặc áo cổ tròn bốn vạt màu đen huyền, quần bằng là trắng; các màu xanh, đỏ, vàng, tía “tuyệt nhiên không có” (Ngàn năm áo mũ, tr. 71)."],
        ["Đầu", "Đàn ông đều cạo trọc, người có chức thì phủ khăn xanh; ở nhà để đầu trần (Ngàn năm áo mũ, tr. 72)."],
        ["Chân", "Năm 1292, sứ Nguyên Trần Cương Trung ghi dân Việt đều đi chân đất, “leo núi như bay”; đến năm 1414 nhà Minh còn ra lệnh cấm đi chân đất (Ngàn năm áo mũ, tr. 72–74). Sách có nhắc người Trần chuộng hài da, nhưng đó là đồ của số ít người sang (tr. 71)."]
      ],
      ai: "Màu khăn xanh sẫm và độ dài áo là phần AI tự dựng.",
      sources: [NNAM + ", chương II: Trang phục thời Trần, tr. 71–74"]
    },
    "quan-ho": {
      lead: "Quan phục theo cải cách tháng 6 năm 1396 của Hồ Quý Ly.",
      parts: [
        ["Màu áo", "Lần đầu có thang màu áo chín phẩm: nhất phẩm tía, nhị phẩm đỏ thẫm, tam phẩm hồng, tứ phẩm lục, ngũ đến thất phẩm biếc, bát và cửu phẩm xanh (Toàn thư; Ngàn năm áo mũ, tr. 75–76)."],
        ["Mũ", "Quan văn từ lục phẩm trở lên đội mũ Cao Sơn, quan võ đội Chiết Xung; chánh phẩm mũ đen, tòng phẩm mũ xanh. Các mũ phỏng theo kiểu Hán – Đường (Ngàn năm áo mũ, tr. 75–76)."],
        ["Tay áo và giày", "Năm 1395, bá quan bị cấm mặc áo thụng tay, phải đổi sang áo hẹp tay. Năm 1396, quan từ lục phẩm trở lên được đi giày Tích trong buổi Thường triều (Ngàn năm áo mũ, tr. 56, 75)."]
      ],
      ai: "Sách nói rõ hình dáng các mũ thời Hồ chỉ đoán được qua tên gọi; dáng mũ Cao Sơn và cổ áo giao lĩnh trong ảnh là phỏng dựng.",
      sources: [NNAM + ", phụ khảo Cải cách quan phục năm 1396 và trang phục thời Hồ, tr. 74–77"]
    },
    "vua-le-so": {
      lead: "Thường phục của vua thời Lê sơ trong các buổi chầu rằm, mồng một và Thường triều.",
      parts: [
        ["Mũ", "Vua đội mũ Xung Thiên, theo Phan Huy Chú là mũ Phốc Đầu có hai cánh chuồn hướng lên; tác giả cho rằng mũ có đính trang sức vàng (Ngàn năm áo mũ, tr. 88)."],
        ["Hoàng bào", "Áo cổ tròn (đoàn lĩnh), tay thụng, lót áo giao lĩnh bên trong; tác giả cho rằng long bào Lê sơ thêu rồng ổ ở hai vai và bụng (Ngàn năm áo mũ, tr. 89)."],
        ["Bối cảnh", "Các vua Lê nhiều lần xin nhà Minh ban Cổn Miện và đều bị từ chối; nhà Minh chỉ ban áo đỏ, mũ Ô Sa, đai sừng tê ngang quan nhất phẩm (Ngàn năm áo mũ, tr. 86–87)."]
      ],
      ai: "Màu vàng của hoàng bào, đai ngọc và hia là phần dựng thêm.",
      sources: [NNAM + ", chương III: Trang phục thời Lê sơ, tr. 85–89"]
    },
    "linh-le-so": {
      lead: "Lính thời Lê sơ theo phần binh phục trong sách Quân lực Việt Nam.",
      parts: [
        ["Nón", "Quân sĩ thời Lê đội nón đồng (Quân lực, phần binh phục). Năm 1469–1470, Lê Thánh Tông cấm dân làm và bán nón quân dụng như nón trắng ngà, nón da, nón Thủy ma, nón sơn son (Ngàn năm áo mũ, tr. 96)."],
        ["Áo quần", "Quân Lê mặc áo nâu đậm, quần đỏ (Quân lực, phần binh phục)."],
        ["Riêng cấm vệ", "Năm 1510, Lê Tương Dực cho vệ Thiên Võ, Thánh Uy đội mũ son có cánh phượng vàng sơn đỏ (Ngàn năm áo mũ, tr. 95). Đó là mũ riêng của vài vệ cấm quân, không phải của lính thường nên bộ này không dùng."]
      ],
      ai: "Dáng nón đồng, đai vải và xà cạp là phần dựng thêm. Để chân đất vì sách không ghi giày cho lính.",
      sources: [NNAM + ", chương III, phần quân đội Lê sơ, tr. 95–96", QL]
    },
    "vua-mac": {
      lead: "Triều phục vua nhà Mạc, dựng theo tượng thờ trong các chùa ở Hải Phòng, Hà Nội, Bắc Ninh.",
      parts: [
        ["Mũ", "Tượng vua Mạc thường đội mũ hình trụ đỉnh bằng, mặt trước chạm nổi chữ Vương, có miện bản trên đỉnh; kiểu mũ này chỉ thấy ở thời Mạc (Ngàn năm áo mũ, tr. 97)."],
        ["Áo", "Áo đoàn lĩnh cổ tròn, lót giao lĩnh, từ ngực trở xuống buông một dải giống tế tất chồng ba lớp (Ngàn năm áo mũ, tr. 97). Tượng ở chùa Trà Phương, chùa Ngo, chùa Võ Cường mặc áo bào cổ tròn có bổ tử hình rồng (Ngàn năm áo mũ, tr. 98)."],
        ["Bối cảnh", "Mạc Đăng Dung cho định lại chế độ, “đại khái đều phỏng theo điển lệ thời Hồng Đức” (Toàn thư; Ngàn năm áo mũ, tr. 97)."]
      ],
      ai: "Màu vàng của áo, đai và hia là giả định; tượng không cho biết màu.",
      sources: [NNAM + ", phụ khảo Trang phục nhà Mạc, tr. 96–98"]
    },
    "chua-trinh": {
      lead: "Triều phục của chúa Trịnh, người nắm quyền thực ở Đàng Ngoài.",
      parts: [
        ["Phân biệt với vua", "Trong các lễ lớn, vua Lê đội Xung Thiên, mặc hoàng bào, đeo đai ngọc; chúa Trịnh mặc giống vua nhưng áo màu tía để phân biệt (Ngàn năm áo mũ, tr. 165–166)."],
        ["Hoa văn", "Hoàng bào của vua Lê Dụ Tông khai quật năm 1958 có rồng mây và sóng nước rất gần mãng bào cuối Minh. Năm 1777, đình thần xin cho chúa Trịnh Sâm mặc áo thêu “Long vân đại hội” như vua (Ngàn năm áo mũ, tr. 166)."],
        ["Thường phục", "Ngày thường chúa đội mũ Tam Sơn, mặc áo tía (Ngàn năm áo mũ, tr. 168)."]
      ],
      ai: "Bố cục rồng, cánh phú hậu và hia là phần dựng thêm theo kiểu mãng bào cuối Minh.",
      sources: [NNAM + ", chương III, phần vua chúa thời Lê Trung Hưng, tr. 164–170"]
    },
    "dan-lth-nam": {
      lead: "Đàn ông thường dân Đàng Ngoài thời Lê Trung Hưng.",
      parts: [
        ["Áo", "Áo giao lĩnh tràng vạt là “quốc phục” của triều Lê: không chiết eo, hai bên nách may khép lại, nam nữ mặc giống nhau (Ngàn năm áo mũ, tr. 191)."],
        ["Khố", "Đàn ông đóng khố, khoác áo bên ngoài (Ngàn năm áo mũ, tr. 191)."],
        ["Màu và nón", "Màu trắng phổ biến nhất (Jerome Richard, 1778). Mỗi tầng lớp đội một kiểu nón, như nón lá sen, nón dâu, nón khùa, nón Nghệ (Phạm Đình Hổ; Ngàn năm áo mũ, tr. 192–194)."],
        ["Tóc", "Triều đình cấm búi tóc bọc lưới kiểu người Minh, nên nam nữ đều xoã tóc dài (Ngàn năm áo mũ, tr. 194)."]
      ],
      ai: "Màu khố và dáng nón là phần AI tự dựng.",
      sources: [NNAM + ", chương III, phần dân gian thời Lê Trung Hưng, tr. 191–199"]
    },
    "dan-lth-nu": {
      lead: "Phụ nữ thường dân Đàng Ngoài thời Lê Trung Hưng.",
      parts: [
        ["Áo", "Phụ nữ mặc váy quây và yếm; áo tứ thân, váy đụp, yếm đều đã có từ thời Lý – Trần (Ngàn năm áo mũ, tr. 191–192)."],
        ["Tóc", "Phụ nữ quấn khăn để giấu tóc; gặp bậc tôn quý phải thả tóc xuống mới là lễ phép (Ngàn năm áo mũ, tr. 196, 199)."],
        ["Răng", "Người Việt nhai trầu, nhuộm răng đen, coi là nét đẹp (William Dampier 1688, Mân Ám 1691; Ngàn năm áo mũ, tr. 195)."]
      ],
      ai: "Màu áo nâu non, yếm trắng và thắt lưng xanh là giả định theo lối mặc dân gian Bắc Bộ.",
      sources: [NNAM + ", chương III, phần dân gian thời Lê Trung Hưng, tr. 191–199"]
    },
    "linh-lth": {
      lead: "Lính cấm vệ trong đoàn lỗ bộ thời Lê Trung Hưng.",
      parts: [
        ["Mũ và áo", "560 lính cấm vệ trong đoàn lỗ bộ đội mũ Đa La đỏ, mặc áo Thanh Cát có một tay rộng, một tay hẹp (Ngàn năm áo mũ, tr. 181)."],
        ["Vải Thanh Cát", "Vải cát nhuộm chàm, rồi nhuộm nâu, thêm keo, đập nện (Ngàn năm áo mũ, tr. 167–168)."],
        ["Lính khác", "Lính canh lăng đội mũ Trụ, mặc áo giao lĩnh; lính tiểu tốt đội Trách đỏ, tục gọi “mũ mào gà” (Ngàn năm áo mũ, tr. 188, 190)."]
      ],
      ai: "Dáng mũ Đa La, đai đỏ và quần nâu là phần dựng thêm.",
      sources: [NNAM + ", chương III, phần quân đội thời Lê Trung Hưng, tr. 181, 188–190"]
    },
    "dan-dang-trong-nam": {
      lead: "Đàn ông thường dân Đàng Trong sau cuộc đổi áo năm 1744.",
      parts: [
        ["Áo", "Năm 1778, Chapman thấy đàn ông và đàn bà Nam Hà mặc giống nhau: áo dài thả lỏng, cổ nhỏ cài cúc, ống tay rất dài rộng (Ngàn năm áo mũ, tr. 203). Áo năm thân may bằng năm khổ vải (Ngàn năm áo mũ, tr. 203)."],
        ["Quần và khăn", "Nam nữ đều mặc quần hai ống, vấn khăn (Dã sử lược biên; Ngàn năm áo mũ, tr. 201). John Barrow năm 1792 tả đàn ông có người chít khăn (Ngàn năm áo mũ, tr. 207)."]
      ],
      ai: "Màu nâu của áo là giả định theo mô tả áo nữ của Barrow.",
      sources: [NNAM + ", phụ khảo Cải cách y phục Đàng Trong năm 1744, tr. 200–207"]
    },
    "linh-tay-son": {
      lead: "Lính Tây Sơn cuối thế kỷ XVIII.",
      parts: [
        ["Màu áo và nón", "Bùi Dương Lịch chép quân Tây Sơn mặc áo màu, phần nhiều đỏ tía, đỉnh nón mũ đính lông chiên đỏ (Ngàn năm áo mũ, tr. 207)."],
        ["Ý nghĩa màu đỏ", "Tác giả đồng tình với Tạ Chí Đại Trường rằng màu đỏ trên cờ và mũ áo gắn với yếu tố tôn giáo của phong trào (Ngàn năm áo mũ, tr. 207)."],
        ["Ghi chép khác", "Năm 1778, Chapman tả 12 lính gác mặc dạ xanh lơ, đội mũ bọc giấy sơn trang trí hoa và hoạ tiết sắt (Ngàn năm áo mũ, tr. 205)."]
      ],
      ai: "Kiểu áo ngắn năm thân, quần nâu và xà cạp là phần dựng thêm.",
      sources: [NNAM + ", chương IV: Trang phục thời Tây Sơn, tr. 205–207"]
    },
    "vua-nguyen": {
      lead: "Triều phục Đại triều của hoàng đế nhà Nguyễn.",
      parts: [
        ["Mũ Cửu Long", "Mũ Cửu Long Thông Thiên, dân gian gọi là mũ Xung Thiên, có hai cánh chuồn chĩa lên trời, đính 31 rồng vàng, 30 ngọn lửa, 140 hạt ngọc (Ngàn năm áo mũ, tr. 216–217)."],
        ["Hoàng bào", "Màu vàng chính sắc, thêu rồng mây, sóng nước, chữ Phúc Thọ, sau lưng có hai cánh phú hậu (Ngàn năm áo mũ, tr. 216–217)."],
        ["Bối cảnh", "Đại triều mồng một, rằm ở điện Thái Hoà (Ngàn năm áo mũ, tr. 216). Năm 1830, Minh Mạng còn khôi phục Cổn Miện 12 lưu cho lễ tế Nam Giao (Ngàn năm áo mũ, tr. 211–213)."]
      ],
      ai: "Hia thêu rồng và đai ngọc là phần dựng thêm.",
      sources: [NNAM + ", chương V: Trang phục thời Nguyễn, tr. 211–217"]
    },
    "dan-nguyen-nam": {
      lead: "Đàn ông Trung, Nam Kỳ năm 1835, theo ghi chép của Thái Đình Lan.",
      parts: [
        ["Ghi chép", "Năm 1835, Thái Đình Lan thấy đàn ông Trung, Nam Kỳ vấn lụa đen, mặc áo đen hẹp tay, quần lĩnh đỏ, đi chân đất (Ngàn năm áo mũ, tr. 246)."],
        ["Quần", "Quần trắng đi với áo năm thân chỉ phổ biến từ đầu thế kỷ XX; trước đó hầu hết mặc quần thâm hoặc đỏ (Ngàn năm áo mũ, tr. 246)."],
        ["Khăn", "Sau các sắc lệnh 1828–1842, đàn ông cả nước hầu hết búi tóc, vấn khăn theo lối Đàng Trong; khăn xếp may sẵn chỉ có từ khoảng 1920–1930 (Ngàn năm áo mũ, tr. 247–248)."]
      ],
      ai: "Đây là một trong những bộ bám sát tư liệu nhất; độ dài áo là phần dựng thêm.",
      sources: [NNAM + ", chương V, phần dân gian thời Nguyễn, tr. 246–248"]
    },
    "dan-nguyen-nu": {
      lead: "Phụ nữ Bắc Kỳ thời Nguyễn, sau khi lệnh đổi áo của Minh Mạng không còn được giữ.",
      parts: [
        ["Áo và váy", "Phụ nữ Bắc Kỳ vẫn mặc áo tứ thân, váy đụp, thắt lưng, thoát khỏi các cấm lệnh khắt khe đời Minh Mạng (Ngàn năm áo mũ, tr. 247)."],
        ["Khăn", "Phụ nữ Đàng Ngoài vẫn vấn khăn, đội khăn mỏ quạ bất chấp lệnh cấm (Ngàn năm áo mũ, tr. 248)."],
        ["Nón", "Đàn bà đội nón ba tầm, nón Nghệ, nón quai thao (Ngàn năm áo mũ, tr. 248)."],
        ["Lệnh cấm", "Năm 1830 cấm đàn bà mặc váy không đáy; năm 1832 ai còn đội khăn vuông, thắt lưng phải đeo gông một tháng (Ngàn năm áo mũ, tr. 202)."]
      ],
      ai: "Màu áo, yếm đỏ và guốc gỗ là phần dựng thêm.",
      sources: [NNAM + ", chương V, phần dân gian thời Nguyễn, tr. 202, 247–248"]
    },
    "linh-nguyen": {
      lead: "Lính triều Nguyễn cuối thế kỷ XIX.",
      parts: [
        ["Quân phục", "Lính không còn giáp trụ, phần lớn đội nón, đi chân đất, mặc áo song khai có vân kiên; phân hạng chủ yếu qua kiểu nón (Ngàn năm áo mũ, tr. 244–245)."],
        ["Năm 1898", "Vua Thành Thái phê châu bản chê nón lính “chưa được nhã”, tự định kiểu mới: nón đen, áo lục viền đỏ (Ngàn năm áo mũ, tr. 245)."],
        ["Thời Minh Mạng", "Năm 1836, quân phục may bằng dạ, mỗi đội một màu, có thêm áo giáp nỉ lót bông (Quân lực, phần binh phục)."]
      ],
      ai: "Dáng nón, quần trắng và đai đỏ là phần dựng thêm.",
      sources: [NNAM + ", chương V, phần quân đội thời Nguyễn, tr. 244–245", QL]
    }
  };
  Object.keys(add).forEach(function (k) { NV.notes[k] = add[k]; });
})();
