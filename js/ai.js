"use strict";
// Gợi ý câu tâm trạng: Gemini (khoá của người dùng) → Groq dự phòng → kho câu có sẵn.
window.AI = (() => {
  const KEY_G = "dsn.key.gemini", KEY_Q = "dsn.key.groq";
  const get = k => { try { return localStorage.getItem(k) || ""; } catch { return ""; } };
  const keys = () => ({ gemini: get(KEY_G).trim(), groq: get(KEY_Q).trim() });
  function setKeys(g, q) { try { localStorage.setItem(KEY_G, g || ""); localStorage.setItem(KEY_Q, q || ""); } catch {} }
  const GEMINI_MODELS = ["gemini-3.8-flash", "gemini-flash-latest", "gemini-flash-lite-latest", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-3.5-flash"]; // bản lite ít bị quá tải (~2 giây); 2.5 đã bị khoá với khoá mới (11/2026)

  // Những câu page đã đăng: AI không được viết lại các ý này.
  const POSTED = [
    "Việc chọn giữa: nghèo mà hạnh phúc, giàu mà buồn. Thì đâu ai biết nghèo, nó có hạnh phúc khó cỡ nào",
    "Có những chuyện tưởng đã quên, nhưng chỉ cần một khoảnh khắc yên tĩnh là lại ùa về. Muốn tâm sự với ai đó, nhưng rồi lại sợ chẳng ai hiểu, thế là lại chọn im lặng...",
    "Đôi lúc mình cảm thấy sau này bản thân nên ở một mình, vì sợ rằng những suy nghĩ tiêu cực và tính cách của mình sẽ làm phiền đến người khác.",
    "Đôi khi cảm thấy buồn nhưng chẳng dám chia sẻ, chỉ vì sợ rằng trong mắt người khác, đó chỉ là chuyện nhỏ, chẳng đáng để bận tâm.",
    "Cảm giác thật tệ khi khóc trước mặt nhiều người. Càng tệ hơn khi họ không quan tâm đến. Nhưng khi họ dỗ mình thì lại càng khóc nhiều hơn.",
    "Giống như khi trời đổ mưa bất chợt, có những nỗi buồn cũng đến mà mình chẳng kịp chuẩn bị gì cả.",
    "Phải trong hoàn cảnh đó mới hiểu được nó như nào.",
  ];
  // Mỗi lần gợi ý bốc ngẫu nhiên vài chủ đề đời thường khác nhau để AI không xoay quanh mưa / đêm / im lặng mãi.
  const TOPICS = [
    "tiền bạc cuối tháng", "bố mẹ đang già đi", "bạn thân dần xa nhau", "đi làm xa nhà", "crush đã có người khác", "tuổi 25 chưa có gì trong tay",
    "bị so sánh với con nhà người ta", "nhắn tin mà không ai trả lời", "Tết không muốn về vì bị hỏi han", "ăn cơm một mình", "áp lực thi cử, điểm số",
    "mất ngủ vì nghĩ linh tinh", "sinh nhật chẳng ai nhớ", "người cũ đã sống tốt hơn", "cố gắng mà không ai ghi nhận", "tự lập, tự lo hết mọi thứ",
    "lướt mạng thấy ai cũng vui", "nghỉ việc / thất nghiệp", "nhớ nhà nhưng không dám nói", "làm người lớn mệt hơn tưởng tượng", "được thương nhưng không biết giữ",
    "giả vờ ổn trước gia đình", "mối quan hệ một phía", "chuyện học hành bỏ dở", "đứa em / anh chị trong nhà", "đồng nghiệp nói sau lưng",
    "tình bạn hồi cấp ba", "thói quen chờ đợi một người", "lựa chọn giữa đam mê và cơm áo", "sức khoẻ đi xuống vì làm quá sức", "nghèo nhưng vẫn muốn tử tế",
    "cảm giác bị bỏ lại phía sau bạn bè", "nói lời xin lỗi quá muộn", "một lần tin nhầm người", "vui vẻ ở chỗ đông người, trống rỗng khi về phòng",
    "cuối tuần không có ai để rủ đi đâu", "trưởng thành là học cách im lặng", "mẹ gọi điện hỏi ăn cơm chưa", "đứng giữa hai lựa chọn", "ước được làm trẻ con lại",
  ];
  const FORMS = [
    "một câu tự sự ngắn, kết lửng bằng \"...\"",
    "dạng đối lập liệt kê, ví dụ cấu trúc \"Việc chọn giữa:\\n- A\\n- B\\n\\nThì ...\" (chỉ mượn cấu trúc, không mượn ý)",
    "hai đoạn, cách nhau một dòng trống: đoạn đầu kể, đoạn sau là cú chốt bất ngờ",
    "câu hỏi tu từ nói với \"bạn\"",
    "kể một khoảnh khắc nhỏ rất cụ thể trong ngày",
    "tự nhủ với bản thân, hơi chua chát",
  ];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Câu đã gợi ý gần đây (lưu trên máy) để lần sau tránh.
  const SEEN_KEY = "dsn.seen";
  function seen() { try { return JSON.parse(localStorage.getItem(SEEN_KEY) || "[]"); } catch { return []; } }
  function remember(texts) { try { const s = seen().filter(t => !texts.includes(t)).concat(texts).slice(-120); localStorage.setItem(SEEN_KEY, JSON.stringify(s)); } catch {} }
  const short = t => String(t).replace(/\s+/g, " ").trim().slice(0, 90);

  const SYSTEM = `Bạn viết chữ cho page Facebook "Điều suy nghĩ": video ngắn cảnh đêm tối, quay chậm, chữ trắng ở giữa khung, hashtag #tamtrang.
Giọng văn: tự sự, ngôi "mình" (thỉnh thoảng "bạn"), thật lòng, đời thường như người trẻ Việt tâm sự lúc khuya, đôi khi hơi chua chát hay hài nhẹ. Không sến, không triết lý sáo rỗng, không khuyên đời, không emoji, không hashtag trong câu.
Độ dài mỗi câu chữ: 1–3 câu, khoảng 12–45 từ. Có thể xuống dòng hoặc chừa 1 dòng trống giữa hai ý.
Ví dụ chỉ để học GIỌNG (đã đăng rồi, KHÔNG được viết lại ý này): "Việc chọn giữa:\n- nghèo mà hạnh phúc\n- giàu mà buồn\n\nThì đâu ai biết nghèo, nó có hạnh phúc khó cỡ nào"
QUAN TRỌNG: mỗi lần phải ra ý MỚI. Không lặp lại ý, hình ảnh hay cách mở đầu của các câu trong danh sách "ĐÃ DÙNG". Tránh các mô-típ đã quá quen: mưa bất chợt, đèn đường, chọn im lặng, sợ làm phiền người khác, buồn mà không dám chia sẻ, khóc trước mặt người khác. Không mở đầu bằng "Có những", "Đôi khi", "Đôi lúc".
Mỗi gợi ý kèm "caption": 1 câu ngắn (4–14 từ) làm caption bài đăng, khác câu chữ, gợi tò mò hoặc đồng cảm.
Viết tiếng Việt có dấu chuẩn. Chỉ trả JSON: {"items":[{"text":"...","caption":"..."}]}`;

  // Chế độ "Viết lại": bám đúng ý người dùng, không tự đổi chủ đề.
  // Chế độ "Viết lại": lấy câu / ý người dùng gõ, viết DÀI HƠN, HAY HƠN, mỗi bản một kiểu để chọn.
  const STYLES = [
    ["Tâm sự nhẹ nhàng", "kể chậm rãi như đang tâm sự lúc khuya, 2–4 câu, kết lửng bằng \"...\""],
    ["Hai đoạn + câu chốt", "đoạn đầu kể lại chuyện, chừa 1 dòng trống, đoạn sau là một câu chốt thấm, bất ngờ"],
    ["Kể khoảnh khắc", "đặt ý vào một khoảnh khắc rất cụ thể, đời thường (một buổi tối, một tin nhắn, một bữa cơm...)"],
    ["Đối lập", "cấu trúc so sánh hai vế, ví dụ \"Việc chọn giữa:\\n- ...\\n- ...\\n\\nThì ...\" hoặc \"Ngày xưa... / Bây giờ...\""],
    ["Chua chát", "giọng hơi chua chát, tự giễu nhẹ, nhưng vẫn buồn và thật"],
    ["Hỏi người đọc", "nói với \"bạn\", có một câu hỏi khiến người xem thấy mình trong đó"],
  ];
  const SYSTEM_REWRITE = `Bạn là người viết chữ cho page Facebook "Điều suy nghĩ" (video #tamtrang cảnh đêm tối, quay chậm, chữ trắng giữa khung).
Người dùng gõ một câu hoặc một ý của họ. Nhiệm vụ: viết lại thành câu chữ cho video DÀI HƠN, HAY HƠN, chạm cảm xúc hơn, theo từng kiểu viết được yêu cầu.
LUẬT BẮT BUỘC:
- Giữ ĐÚNG ý, tình huống, nhân vật và cảm xúc người dùng đưa ra. Không đổi sang chủ đề khác, không đảo ngược ý.
- Được thêm chi tiết đời thường, hình ảnh, cảm giác để câu đầy đặn hơn, miễn là cùng ý.
- Mỗi bản dài khoảng 30–70 từ (dài hơn câu gốc rõ rệt), có thể xuống dòng hoặc chừa 1 dòng trống giữa hai ý cho dễ đọc trên video.
- Mỗi bản phải đúng kiểu viết được giao, các bản khác nhau rõ ràng.
Giọng: ngôi "mình" (hoặc "bạn" khi kiểu viết yêu cầu), thật lòng, đời thường như người trẻ Việt tâm sự. Không sến, không khuyên đời, không emoji, không hashtag.
Mỗi bản kèm "caption": 1 câu ngắn (4–14 từ) làm caption bài đăng, cùng ý. Và "style": đúng tên kiểu viết được giao.
Viết tiếng Việt có dấu chuẩn. Chỉ trả JSON: {"items":[{"style":"...","text":"...","caption":"..."}]}`;
  function rewritePrompt({ n, idea, current }) {
    const st = STYLES.slice(0, n);
    let s = `Viết ${st.length} bản, mỗi bản một kiểu:\n` + st.map(([k, d], i) => `${i + 1}. "${k}": ${d}`).join("\n");
    if (idea && current) s += `\n\nCÂU CỦA NGƯỜI DÙNG: "${current}"\nYÊU CẦU THÊM: "${idea}"`;
    else s += `\n\nCÂU / Ý CỦA NGƯỜI DÙNG: "${idea || current}"`;
    s += "\n→ Viết lại dài hơn, hay hơn, giữ nguyên ý.";
    return s;
  }

  function userPrompt({ n, idea, current, hasImage, kind, avoid }) {
    let s = `Viết ${n} gợi ý, mỗi gợi ý một chủ đề và một kiểu viết khác nhau.`;
    if (!idea) {
      const tp = shuffle(TOPICS).slice(0, n), fm = shuffle(FORMS);
      s += "\nChủ đề + kiểu viết cho từng gợi ý:\n" + tp.map((t, i) => `${i + 1}. ${t} — ${fm[i % fm.length]}`).join("\n");
    }
    if (hasImage) s += `\nẢnh đính kèm là khung hình của ${kind === "post" ? "ảnh nền bài post" : "video"}: chỉ dùng để bắt tâm trạng, KHÔNG tả cảnh trong ảnh.`;
    if (idea) s += `\nÝ tưởng của người dùng: "${idea}". Bám sát ý này, mỗi gợi ý một góc nhìn khác.`;
    if (current) s += `\nCâu hiện tại: "${current}". ${idea ? "Viết lại theo ý tưởng trên." : "Viết các phiên bản khác hay hơn, cùng cảm xúc."}`;
    if (avoid && avoid.length) s += "\n\nĐÃ DÙNG (không lặp lại):\n" + avoid.map(t => "- " + short(t)).join("\n");
    s += `\n(mã ngẫu nhiên ${Math.random().toString(36).slice(2, 8)})`;
    return s;
  }
  function parse(txt) {
    const t = String(txt).trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
    let j; try { j = JSON.parse(t); } catch { const m = t.match(/\{[\s\S]*\}/); if (m) j = JSON.parse(m[0]); }
    const items = (j && (j.items || j.suggestions)) || (Array.isArray(j) ? j : []);
    return items.map(x => (typeof x === "string" ? { text: x, caption: "" } : { text: String(x.text || "").trim(), caption: String(x.caption || "").trim(), style: String(x.style || "").trim() })).filter(x => x.text);
  }
  async function gemini(key, sys, user, image, onStatus, temp = 1.2) {
    const parts = [{ text: user }]; if (image) { const m = /^data:([^;]+);base64,(.*)$/s.exec(image); parts.push({ inlineData: { mimeType: m[1], data: m[2] } }); }
    const body = JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents: [{ role: "user", parts }], generationConfig: { responseMimeType: "application/json", temperature: temp, topP: 0.97, thinkingConfig: { thinkingLevel: "low" } } });
    let last;
    for (const [i, model] of GEMINI_MODELS.entries()) {
      if (onStatus) onStatus(i ? `Gemini đang bận, thử cách ${i + 1}…` : "Đang hỏi Gemini…");
      let r;
      try { r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body, signal: AbortSignal.timeout ? AbortSignal.timeout(25000) : undefined }); }
      catch (e) { last = new Error("Gemini trả lời quá lâu hoặc mất mạng"); continue; }
      const j = await r.json().catch(() => ({}));
      if (r.ok) {
        const c = (j.candidates || [])[0] || {}; const txt = ((c.content && c.content.parts) || []).filter(p => p.text && !p.thought).map(p => p.text).join("");
        const items = parse(txt); if (items.length) return items; last = new Error("Gemini không trả câu nào"); continue;
      }
      last = new Error(r.status === 429 ? "Gemini hết lượt miễn phí, đợi một lúc rồi thử lại" : r.status === 503 ? "Gemini đang quá tải, thử lại sau ít phút" : `Gemini báo lỗi: ${(j.error && j.error.message) || r.status}`);
      if (r.status === 401 || r.status === 403) throw last; // khoá sai thì thử model khác cũng vô ích
    }
    throw last;
  }
  async function groq(key, sys, user, image, temp = 1.1) {
    const content = image ? [{ type: "text", text: user }, { type: "image_url", image_url: { url: image } }] : user;
    const model = image ? "meta-llama/llama-4-scout-17b-16e-instruct" : "llama-3.3-70b-versatile";
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
      body: JSON.stringify({ model, temperature: temp, response_format: { type: "json_object" }, messages: [{ role: "system", content: sys }, { role: "user", content }] }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error("Groq báo lỗi: " + ((j.error && j.error.message) || r.status));
    return parse(j.choices[0].message.content);
  }

  // trả { items, source, note }
  async function suggest({ n = 5, idea = "", current = "", image = null, kind = "video", tags = [], used = [], onStatus = null } = {}) {
    const k = keys(), errs = [], recent = seen();
    if (idea || current) { // Viết lại: chỉ dùng AI, không lấy câu có sẵn (câu có sẵn không theo ý người dùng)
      if (!k.gemini && !k.groq) throw new Error("Viết lại theo ý cần khoá AI — dán khoá Gemini ở ⚙︎ Cài đặt.");
      const user = rewritePrompt({ n: 6, idea, current }); n = 6;
      if (k.gemini) { try { return { items: (await gemini(k.gemini, SYSTEM_REWRITE, user, null, onStatus, 0.8)).slice(0, n), source: "Gemini" }; } catch (e) { errs.push(e.message); } }
      if (k.groq) { try { if (onStatus) onStatus("Đang hỏi Groq…"); return { items: (await groq(k.groq, SYSTEM_REWRITE, user, null, 0.8)).slice(0, n), source: "Groq" }; } catch (e) { errs.push(e.message); } }
      throw new Error(errs[0] + " — bấm nút lần nữa sau ít phút.");
    }
    const avoid = [...new Set([...POSTED, ...used, ...recent.slice(-40)])].slice(-70);
    const user = userPrompt({ n, idea, current, hasImage: !!image, kind, avoid });
    const fresh = items => { const bad = new Set([...POSTED, ...used, ...recent].map(short)); const f = items.filter(x => !bad.has(short(x.text))); return f.length ? f : items; };
    const done = (items, source, note) => { items = items.slice(0, n); remember(items.map(x => x.text)); return { items, source, note }; };
    if (k.gemini) { try { return done(fresh(await gemini(k.gemini, SYSTEM, user, image, onStatus)), "Gemini"); } catch (e) { errs.push(e.message); } }
    if (k.groq) { try { if (onStatus) onStatus("Đang hỏi Groq…"); return done(fresh(await groq(k.groq, SYSTEM, user, image)), "Groq"); } catch (e) { errs.push(e.message); } }
    const items = QUOTES.pick(n, tags, [current, ...POSTED, ...used, ...recent].filter(Boolean)).map(q => ({ text: q.text, caption: q.caption }));
    return done(items, "kho", errs.length ? errs[0] + " — đang dùng câu có sẵn." : (!k.gemini && !k.groq ? "Chưa có khoá AI (⚙︎ Cài đặt) — đang dùng câu có sẵn." : ""));
  }
  async function test() {
    const k = keys(); if (!k.gemini && !k.groq) throw new Error("Chưa dán khoá nào.");
    const r = await suggest({ n: 1 }); if (r.source === "kho") throw new Error(r.note || "AI không trả lời"); return r;
  }
  return { suggest, keys, setKeys, test };
})();
