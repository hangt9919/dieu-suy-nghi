"use strict";
// Kho câu tâm trạng viết sẵn (dùng khi chưa có khoá AI hoặc mất mạng). tag: mua | dem | den | chung
window.QUOTES = [
  { tag: "mua", text: "Mưa thì rồi cũng sẽ tạnh.\n\nChỉ là có những ngày, mình mong nó rơi lâu thêm một chút, để chẳng ai nhận ra mình đang khóc.", caption: "Mong mưa rơi lâu thêm một chút" },
  { tag: "mua", text: "Có những cơn mưa không làm ướt áo, nhưng lại làm lòng mình nặng trĩu cả một buổi chiều.", caption: "Cơn mưa làm lòng mình nặng trĩu" },
  { tag: "mua", text: "Ngồi nghe mưa rơi mới thấy, hoá ra mình đã giữ trong lòng nhiều chuyện đến vậy.", caption: "Nghe mưa rơi mới thấy" },
  { tag: "mua", text: "Trời mưa, đường vắng, mình cũng chẳng biết nên về đâu cho lòng nhẹ đi một chút.", caption: "Không biết nên về đâu" },
  { tag: "mua", text: "Người ta sợ mưa vì sợ ướt.\nCòn mình thích mưa, vì những lúc đó buồn một chút cũng chẳng ai để ý.", caption: "Thích mưa vì buồn chẳng ai để ý" },
  { tag: "mua", text: "Có những ngày mưa, mình chỉ muốn được ai đó hỏi một câu: \"Hôm nay cậu có ổn không?\"", caption: "Hôm nay cậu có ổn không?" },
  { tag: "mua", text: "Mưa rơi trên phố, rơi cả vào những điều mình chưa từng nói ra.", caption: "Những điều chưa từng nói ra" },
  { tag: "dem", text: "Ban ngày cười nói bình thường, đến đêm mới dám thật lòng với chính mình.", caption: "Đêm mới dám thật lòng" },
  { tag: "dem", text: "Đêm nay lại là một đêm mình nghĩ quá nhiều, về những chuyện chẳng thể thay đổi được nữa.", caption: "Lại một đêm nghĩ quá nhiều" },
  { tag: "dem", text: "Có những lúc mệt đến mức chẳng muốn giải thích gì nữa, chỉ muốn ngồi yên một mình thật lâu.", caption: "Chỉ muốn ngồi yên một mình" },
  { tag: "dem", text: "Thành phố về đêm đẹp thật, chỉ tiếc là người mình muốn kể cho nghe thì không còn ở đây nữa.", caption: "Người mình muốn kể không còn ở đây" },
  { tag: "dem", text: "Đi qua bao nhiêu con đường, cuối cùng vẫn là mình tự ôm lấy mình mà về.", caption: "Tự ôm lấy mình mà về" },
  { tag: "dem", text: "Càng lớn càng hiểu, có những nỗi buồn chỉ có thể kể cho màn đêm nghe.", caption: "Kể cho màn đêm nghe" },
  { tag: "dem", text: "Mình không sợ cô đơn.\nMình chỉ sợ cái cảm giác có người bên cạnh mà vẫn thấy một mình.", caption: "Có người bên cạnh mà vẫn một mình" },
  { tag: "den", text: "Ánh đèn đường vẫn sáng như mọi đêm, chỉ có lòng mình là tối đi một chút.", caption: "Lòng mình tối đi một chút" },
  { tag: "den", text: "Đứng dưới ánh đèn đường mới nhận ra, mình đã một mình lâu đến vậy rồi.", caption: "Một mình lâu đến vậy rồi" },
  { tag: "den", text: "Mỗi ô cửa sáng đèn là một câu chuyện. Còn câu chuyện của mình, chắc chẳng ai muốn nghe.", caption: "Câu chuyện chẳng ai muốn nghe" },
  { tag: "den", text: "Có những con đường quen, đi mãi rồi cũng thấy lạ, vì người đi cùng đã không còn.", caption: "Con đường quen bỗng thấy lạ" },
  { tag: "chung", text: "Không phải mình không buồn, chỉ là mình đã quen với việc tự mình vượt qua.", caption: "Quen với việc tự mình vượt qua" },
  { tag: "chung", text: "Có những người mình không thể giữ, chỉ có thể lặng lẽ nhìn họ rời đi.", caption: "Lặng lẽ nhìn họ rời đi" },
  { tag: "chung", text: "Mình đã từng nghĩ, chỉ cần cố gắng là sẽ được thương. Hoá ra không phải vậy.", caption: "Cố gắng chưa chắc được thương" },
  { tag: "chung", text: "Lớn rồi, buồn cũng phải chọn lúc. Khóc cũng phải chọn chỗ.", caption: "Lớn rồi buồn cũng phải chọn lúc" },
  { tag: "chung", text: "Có những câu \"không sao đâu\" nói ra nhẹ tênh, nhưng là cả một bầu trời mệt mỏi phía sau.", caption: "Không sao đâu" },
  { tag: "chung", text: "Mình không giận đâu, mình chỉ đang học cách không còn mong đợi nữa.", caption: "Học cách không còn mong đợi" },
  { tag: "chung", text: "Có những mối quan hệ không kết thúc bằng một cuộc cãi vã, mà bằng những lần im lặng kéo dài.", caption: "Kết thúc bằng im lặng" },
  { tag: "chung", text: "Người ta hay hỏi sao dạo này ít nói. Thật ra là vì nói ra cũng chẳng ai hiểu.", caption: "Sao dạo này ít nói" },
  { tag: "chung", text: "Nhiều khi chỉ cần một cái ôm thôi, mà sao khó tìm đến vậy.", caption: "Chỉ cần một cái ôm" },
  { tag: "chung", text: "Mình vẫn ổn, chỉ là đôi khi thấy mệt vì phải tỏ ra ổn.", caption: "Mệt vì phải tỏ ra ổn" },
  { tag: "chung", text: "Có những vết thương không ai thấy, nên cũng chẳng ai hỏi mình có đau không.", caption: "Vết thương không ai thấy" },
  { tag: "chung", text: "Thứ làm mình buồn nhất không phải là bị bỏ lại, mà là đã từng tin rằng sẽ không bị bỏ lại.", caption: "Đã từng tin sẽ không bị bỏ lại" },
  { tag: "chung", text: "Đến một lúc nào đó, mình sẽ thôi chờ một tin nhắn không bao giờ đến.", caption: "Thôi chờ một tin nhắn" },
  { tag: "chung", text: "Hy vọng sau tất cả, mình vẫn giữ được sự dịu dàng với chính bản thân mình.", caption: "Dịu dàng với chính mình" },
  { tag: "chung", text: "Việc chọn giữa:\n- ở lại vì thương\n- rời đi vì mệt\n\nThì đâu ai biết, người ở lại cũng mệt cỡ nào.", caption: "Ở lại cũng mệt lắm chứ" },
  { tag: "chung", text: "Lương về ba ngày, tiền đi ba mươi ngày.\nVậy mà gọi về nhà vẫn phải nói: \"Con ổn, mẹ đừng lo.\"", caption: "Con ổn, mẹ đừng lo" },
  { tag: "chung", text: "Hồi nhỏ mong lớn thật nhanh.\n\nGiờ lớn rồi mới biết, thứ khó nhất không phải bài toán, mà là trả tiền nhà đúng hạn.", caption: "Ước gì được nhỏ lại" },
  { tag: "chung", text: "Bố mẹ bắt đầu hay quên, hay hỏi lại một chuyện nhiều lần. Lúc đó mới giật mình, hoá ra mình đã đi xa nhà lâu như vậy.", caption: "Bố mẹ già đi lúc nào không hay" },
  { tag: "chung", text: "Nhóm bạn ngày xưa vẫn còn đó, chỉ là giờ cả năm mới nhắn nhau một câu chúc mừng sinh nhật.", caption: "Nhóm bạn ngày xưa" },
  { tag: "chung", text: "Đi làm cả ngày cười nói với người lạ, về phòng thì chẳng nói được với ai câu nào.", caption: "Về phòng là im lặng" },
  { tag: "chung", text: "Tết này về, chắc lại có người hỏi lương bao nhiêu, bao giờ lấy chồng. Mà mình còn chưa trả lời được cho chính mình.", caption: "Tết này về lại bị hỏi" },
  { tag: "chung", text: "Lướt mạng thấy ai cũng đi chơi, ai cũng có đôi. Tắt máy rồi mới thấy căn phòng mình yên lặng đến lạ.", caption: "Tắt máy rồi mới thấy" },
  { tag: "chung", text: "Thứ đáng sợ của tuổi hai mươi mấy không phải là thất bại, mà là nhìn bạn bè đi xa dần còn mình vẫn đứng yên.", caption: "Bạn bè đi xa, mình đứng yên" },
  { tag: "chung", text: "Mẹ gọi hỏi ăn cơm chưa.\nMình nói ăn rồi.\n\nThật ra hôm nay mình chưa ăn gì cả.", caption: "Mẹ hỏi ăn cơm chưa" },
  { tag: "chung", text: "Người ta nói cố lên. Mà có ai biết mình đã cố tới mức không còn sức để cố nữa.", caption: "Cố tới hết sức rồi" },
  { tag: "chung", text: "Nhắn một tin dài thật dài, đọc lại, rồi xoá hết. Cuối cùng chỉ gửi đi một chữ: \"ừ\".", caption: "Cuối cùng chỉ gửi một chữ" },
  { tag: "chung", text: "Có tiền thì không có thời gian. Có thời gian thì không có tiền. Có cả hai thì lại chẳng còn ai để đi cùng.", caption: "Có cả hai thì lại thiếu người" },
  { tag: "chung", text: "Sinh nhật năm nay, người nhớ đầu tiên là ngân hàng gửi tin nhắn chúc mừng.", caption: "Sinh nhật năm nay" },
  { tag: "chung", text: "Làm người lớn là khi mệt cũng không dám nghỉ, buồn cũng không dám khóc lâu, vì mai còn phải đi làm.", caption: "Mai còn phải đi làm" },
  { tag: "chung", text: "Mình không ghen tị với người khác giàu hơn. Mình chỉ ghen tị với những người có nhà để về mỗi tối.", caption: "Có nhà để về mỗi tối" },
  { tag: "chung", text: "Từng nghĩ người cũ rời đi thì sẽ hối hận. Hoá ra họ sống tốt hơn, chỉ có mình là đứng lại chỗ cũ.", caption: "Chỉ có mình đứng lại" },
  { tag: "chung", text: "Bạn có bao giờ đang cười rất vui, rồi tự nhiên thấy trống rỗng, như thể mình chỉ đang diễn cho người khác xem không?", caption: "Bạn có bao giờ như vậy không" },
  { tag: "chung", text: "Việc chọn giữa:\n- theo đam mê\n- lo cơm áo\n\nThì cơm áo chưa bao giờ hỏi ý kiến đam mê.", caption: "Đam mê hay cơm áo" },
  { tag: "chung", text: "Ở chỗ đông người mình nói nhiều nhất. Về đến nhà mình lại là người im lặng nhất.", caption: "Người im lặng nhất" },
  { tag: "chung", text: "Có lúc chỉ muốn tắt điện thoại, đi thật xa, ngủ một giấc dài mà không cần đặt báo thức.", caption: "Ngủ không cần báo thức" },
  { tag: "chung", text: "Thương một người không thương mình, giống như đứng chờ xe ở bến mà chuyến cuối đã chạy từ lâu.", caption: "Chuyến cuối đã chạy từ lâu" },
];
QUOTES.pick = function (n = 5, tags = [], exclude = []) {
  const norm = t => String(t || "").replace(/\s+/g, " ").trim().slice(0, 90);
  const ex = new Set(exclude.map(norm));
  const shuf = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  let pool = shuf(QUOTES.filter(q => !ex.has(norm(q.text))));
  if (pool.length < n) pool = shuf(QUOTES.slice()); // đã dùng hết kho → quay vòng lại
  const pref = pool.filter(q => tags.includes(q.tag)), rest = pool.filter(q => !tags.includes(q.tag));
  return [...pref.slice(0, Math.min(2, Math.ceil(n / 2))), ...rest].slice(0, n);
};
