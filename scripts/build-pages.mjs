import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { listeningTip, presentQuestion } from '../src/study.mjs'
import assert from 'node:assert/strict'

const read = path => readFileSync(path, 'utf8')
const lessons = JSON.parse(read('src/data/lessons.json'))
const topics = Map.groupBy(lessons, l => l.unit)
const origin = 'https://whitehere.com/'
const base = process.env.GITHUB_ACTIONS ? '/uk-english-pass/' : '/'
const home = read('dist/index.html')
const css = home.match(/<link rel="stylesheet"[^>]+>/)?.[0]
assert(css && home.includes('<div id="root"></div>'))
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const link = (path, label) => `<a href="${base}${path}">${esc(label)}</a>`
const nav = `<nav class="study-nav">${link('', 'UK English Pass')} ${link('topics/', '主題導讀')} ${link('about/', '關於我們')} ${link('contact/', '聯絡我們')} ${link('privacy/', '私隱政策')} ${link('terms/', '使用條款')} ${link('#legal','版權及語音')}</nav>`
const paths = new Set([''])
function page(path, name, description, body) {
  assert(/^[a-z0-9/-]+\/$/.test(path) && !paths.has(path))
  paths.add(path)
  const title = esc(name + '｜UK English Pass')
  const desc = esc(description)
  mkdirSync('dist/'+path, {recursive:true})
  writeFileSync('dist/'+path+'index.html', `<!doctype html>
<html lang="zh-HK"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<link rel="canonical" href="${origin}${path}">
<meta property="og:type" content="article"><meta property="og:locale" content="zh_HK">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<meta property="og:url" content="${origin}${path}"><meta property="og:image" content="${origin}icons/icon-1024.png">
<meta name="twitter:card" content="summary"><link rel="icon" href="${base}icons/favicon-32.png">
${css}</head><body><div class="study">${nav}<main><h1>${esc(name)}</h1>${body}</main>
<footer>${link('', '返回互動練習')} · UK English Pass</footer></div></body></html>`)
}

const tips = {
  festivals:'聽到幾個時間時，分開記下活動開始、預約見面和天氣轉變的時間。half past eleven 指十一時半。',
  transport:'把直達和轉車路線分兩欄，記下車費與車程。聽到 rather 時，留意說話者願意犧牲甚麼。',
  'special-occasions':'分清原先計劃和最後決定。先寫低第一個建議，再聽有沒有人用 but 提出限制。',
  entertainment:'把節目內容和觀眾的評價分開。有人說票價便宜，未必代表他喜歡演出。',
  music:'留意說話者談的是演奏、歌曲還是場地。重聽形容詞前後的名詞，確認評價對象。',
  'recent-experiences':'把聽到的事情按發生時間排序。試用英文說出起初的預期和實際結果。',
  'topic-discussion':'每人用一句記下立場，再補上支持理由。留意同意某個理由是否等於接受整個建議。',
  'examiner-comprehension':'先辨認問題要求原因、比較還是舉例。重聽回應，找出哪一句真正回答了問題。',
  'integrated-listening':'第一遍寫下不同人的資訊，第二遍用箭嘴連起原因和結果，再檢查推論有沒有原文支持。',
  education:'記下學習目標和實際限制，留意課程安排對不同學生有甚麼影響。',
  customs:'留意 usually、some 和 always 的分別。個人經驗未必適用於所有家庭。',
  'village-city-life':'按交通、居住和社區生活整理比較，再找出說話者最重視的因素。',
  'local-products':'分開記錄產地、價格和購買理由。試找一句能支持購買決定的原文。',
  'early-memories':'聽到 used to 時記下過去的習慣，再分辨哪些細節屬於某一次經歷。',
  'pollution-recycling':'先找出環境問題，再記下方案和限制。留意 might 和 will 表示的確定程度。',
  'interactive-comprehension':'留意追問令對方補充了哪些資料。第二遍在追問前暫停，試想自己會怎樣問。'
}
const cards = '<ul class="cards">'+Array.from(topics, ([key,group]) =>
  `<li class="card">${link('topics/'+key+'/', group[0].unit_zh_hk)} · ${group.length} 課<br>${esc(tips[key])}</li>`).join('')+'</ul>'
const guide = `<p>第一次練習可由 B1 的 ${link('lessons/b1-01/', 'A rainy street festival')} 開始。第一遍只聽 Tom 想看甚麼，第二遍才記下時間。對照 mainly 和 most，想想兩個字如何表達「最想」。</p>
<p>準備挑戰 B2？試聽 ${link('lessons/b2-156/', '圖書館閱覽室的討論')}。找出 Sana 擔心誰會被排除，再用一句英文說明原因。</p>`
page('topics/', '英式英語聆聽主題導讀', '從生活情境選擇 B1 或 B2 練習，先聽主旨，再核對細節與推論。', guide+cards)
for (const [key, group] of topics) {
  assert(tips[key])
  const unit = group[0].unit_zh_hk
  const topic = 'topics/'+key+'/'
  const ranked = group.toSorted((a,b) => a.level.localeCompare(b.level) || a.difficulty - b.difficulty)
  const route = [ranked[0], ranked[Math.floor(ranked.length/2)], ranked.at(-1)]
  const stages = ['起步', '鞏固', '挑戰']
  const path = route.map((l,i) => `<li class="card"><strong>${stages[i]} · ${l.level}</strong><br>
    ${link('lessons/'+l.lesson_id+'/',l.title)}<br>${esc(listeningTip(l))}</li>`).join('')
  page(topic, unit+'聆聽練習', tips[key], `<p>${tips[key]}</p>
    <h2>建議練習次序</h2><ol class="cards">${path}</ol>
    <h2>全部課堂</h2><ol>${group.map(l =>
    `<li>${l.level} · ${link('lessons/'+l.lesson_id+'/',l.title)}</li>`).join('')}</ol>`)
  for (const [i,l] of group.entries()) {
    const id = l.lesson_id
    assert(existsSync('dist/'+l.audio.file))
    const next = group[(i+1)%group.length]
    page('lessons/'+id+'/', l.level+' · '+l.title, unit+'英式聆聽練習。'+l.questions[0].prompt+' 附對話及香港繁體中文解說。', `
      ${link(topic, unit)} · ${id.toUpperCase()}
      <p>${esc(listeningTip(l))}</p><audio controls preload="none" src="${base}${esc(l.audio.file)}"></audio>
      <p><a class="cta" href="${base}?lesson=${id}#practice">開始本課互動答題</a> 答題後可在原有練習頁記錄進度。</p>
      <details><summary>查看聆聽稿</summary>${l.script.map(t=>`<p lang="en-GB"><b>${esc(t.speaker)}</b>　${esc(t.text)}</p>`).join('')}</details>
      <h2>自測與解題</h2>${l.questions.map((q,n)=>{
      const {options, answerLetter, explanation} = presentQuestion(q)
      return `<section><h3 lang="en-GB">${n+1}. ${esc(q.prompt)}</h3>
      ${options.map(o=>`<p lang="en-GB">${esc(o.letter)}. ${esc(o.text)}</p>`).join('')}
      <details><summary>查看答案及原因</summary>${esc(answerLetter)} · ${esc(explanation)}</details></section>`}).join('')}
      <p>下一課　${link('lessons/'+next.lesson_id+'/', next.title)}</p>`)
  }
}

page('about/', '關於 UK English Pass', '為香港學習者設計的英式英語自修練習，了解程度、教材製作及使用方式。', `
<p>UK English Pass 為熟悉繁體中文、想聽懂英國日常對話的香港學習者而設。無需登入，可按程度或情境選課。B1 集中主旨、細節和原因，B2 加入立場與推論。</p>
<section><h2>如何自修</h2>${guide}${link('topics/','瀏覽全部主題')}</section>
<h2>教材如何製作</h2><p>題庫採用 AI 輔助起草、編輯與自動結構檢查，尚未完成獨立真人教師簽核。對話採用英式合成語音。程度標記供選課參考，並非官方試題或評級證書。</p>`)
page('contact/', '聯絡我們', '回報英語題目、中文解說或播放問題，附公開回報注意事項。', `
<p>教材勘誤、播放問題及改善建議可透過 <a href="https://github.com/impact1970/uk-english-pass/issues">UK English Pass 的 GitHub Issues</a> 提交。發表時需要 GitHub 帳戶，留言會公開。請勿附上私人資料、密碼或電表資料。</p>
<label>先在本頁整理回報內容，再複製到 GitHub。草稿不會自動送出或儲存。
<textarea rows="7">課堂編號及題號：
遇到的問題：
相關原文或播放時間：
建議修正：
裝置及瀏覽器（如涉及播放）：</textarea></label>`)
page('privacy/', '私隱政策', '了解 UK English Pass 如何儲存學習進度、使用第三方服務，以及如何管理廣告 Cookie、個人化設定和本機資料。', `
<h2>練習資料</h2><p>互動練習把答案、完成課堂及色彩模式存放在目前瀏覽器的 localStorage（ukep-progress、ukep-theme）。練習程式不會將答案上傳至帳戶。共用裝置的其他使用者可能看到紀錄。</p>
<h2>連線及第三方服務</h2><p>網站經 Cloudflare 及網站伺服器提供，處理請求時可能記錄 IP 位址、網址、時間及瀏覽器資料。載入 Google Fonts 會向 Google 請求字型。播放失敗時，裝置的語音服務可能處理聆聽稿。公開回報由 GitHub 處理。</p>
<h2>廣告和 Cookie</h2>
<p>如本站啟用 Google AdSense，Google 及其他第三方供應商可能使用 Cookie，根據你過往瀏覽本站或其他網站的紀錄投放廣告。Google 及其合作夥伴可透過廣告 Cookie 提供個人化廣告，亦可能使用裝置識別碼和 IP 位址來投放廣告、衡量成效及偵測無效流量。詳見<a href="https://policies.google.com/technologies/partner-sites">Google 如何使用合作網站的資料</a>。</p>
<h3>如何管理廣告選擇</h3>
<ul>
<li>如頁面顯示廣告同意訊息，你可選擇同意、不同意或管理選項。如要更改選擇或撤回同意，請使用頁面的私隱設定連結重新開啟訊息。</li>
<li>你可在<a href="https://myadcenter.google.com/">我的廣告中心</a>關閉 Google 個人化廣告，亦可透過 <a href="https://www.youronlinechoices.com/uk/your-ad-choices">Your Online Choices（英國）</a> 或 <a href="https://youradchoices.com/control">YourAdChoices（美國）</a> 管理參與計劃的供應商所提供的個人化廣告。關閉個人化廣告後，你仍可能看到廣告。</li>
<li>你可以透過瀏覽器設定封鎖或刪除 Cookie。這與下方清除學習紀錄的操作不同。</li>
</ul>
<h2>同一網域的電費工具</h2><p>如使用電表連接功能，工具會在本機儲存 API 金鑰、MPAN 和電表序號，並向 Octopus Energy 查詢用電資料。工具亦從外部載入字型、Tailwind 和 Chart.js。請避免在共用裝置儲存金鑰。</p>
<h2>清除紀錄</h2><p>在瀏覽器設定中清除 whitehere.com 的網站資料，會一併移除本機學習紀錄及電表設定。此操作無法從本站還原。</p>`)
page('terms/', '使用條款', '了解自修教材的用途、授權、進度記錄和錯誤回報方式。', `
<p>本站提供獨立英語自修練習，成績只反映本站答題結果，不能用作官方英語程度證明。請自行保存重要紀錄，更換裝置或清除網站資料可能令進度消失。</p>
<h2>教材使用</h2><p>公開網頁的原創聆聽稿、題目及香港繁體中文解說採用 <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a>。分享或改作時請註明 UK English Pass、來源網址、授權連結和所作修改，限非商業用途。第三方資源另依各自授權。</p>
<p>發現錯誤可經 ${link('contact/','聯絡我們')} 回報，請附課堂及題號。</p>`)

// React replaces this static reading view on mount. Nothing follows the app root.
const readingView = `<div id="root"><div class="study">
<header>${link('', 'UK English Pass')} · ${link('topics/', '主題導讀')}</header>
<main><h1>英式英語聆聽練習</h1><h2>從一段對話開始</h2>${guide}
<details><summary>按主題選課（${topics.size} 個主題）</summary>${cards}</details></main>
<footer class="study-nav">${link('about/', '關於我們')} ${link('contact/', '聯絡我們')} ${link('privacy/', '私隱政策')} ${link('terms/', '使用條款')}</footer>
</div></div>`
// Only the WhiteHere homepage loads Google's published consent message.
const account = 'ca-pub-7347464317968063'
assert(read('dist/ads.txt').split(/\r?\n/).some(line =>
  line.trim() === 'google.com, '+account.slice(3)+', DIRECT, f08c47fec0942fa0'))
const verification = '<meta name="google-adsense-account" content="'+account+'">'
const consentLoader = `<script data-cfasync="false" async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${account}" crossorigin="anonymous"></script>`
const homepage = home.replace('<div id="root"></div>', readingView)
  .replace('</head>', base === '/' ? [verification, consentLoader, '</head>'].join('\n  ') : '</head>')
assert.equal(homepage.split(consentLoader).length - 1, base === '/' ? 1 : 0)
assert.doesNotMatch(homepage, /data-ad-slot|adsbygoogle\s*\.push/i)
if (base !== '/') checkAdFree(homepage, 'GitHub Pages')
if (base === '/') assert(homepage.split('</head>')[0].includes(verification))
assert.equal(homepage.match(/google-adsense-account/gi)?.length ?? 0, base === '/' ? 1 : 0)
assert(homepage.includes(readingView+'</body>'))
assert.equal(homepage.match(/<footer\b/g)?.length, 1)
writeFileSync('dist/index.html', homepage)
// Keep the calculator crawlable so search engines can see its noindex directive.
// Only the interactive homepage may contain AdSense ad units.
function checkAdFree(html, path) {
  assert.doesNotMatch(html, /adsbygoogle|data-ad-slot\s*=|pagead2\.googlesyndication\.com\/pagead\/js/i, path)
}
const tool = read('dist/octopus/index.html')
checkAdFree(tool, 'octopus/')
const calculator = tool.split('</head>')[0]
assert(calculator.includes('<meta name="robots" content="noindex">'))
assert(calculator.includes('<link rel="canonical" href="'+origin+'octopus/">'))
assert(!paths.has('octopus/'))
const urls = Array.from(paths, p => `  <url><loc>${origin}${p}</loc></url>`)
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>\n`)
for (const p of paths) {
  const html = read('dist/'+p+'index.html')
  assert(!/<meta[^>]+content="[^"]*noindex/i.test(html),p)
  if (p) checkAdFree(html, p)
  if (p.startsWith('lessons/')) {
    assert(html.includes('href="'+base+'?lesson='+p.split('/')[1]+'#practice"'),p)
    assert.equal(html.match(/<details><summary>查看聆聽稿<\/summary>/g)?.length,1,p)
    assert.equal(html.match(/<details><summary>查看答案及原因<\/summary>/g)?.length,3,p)
  }
  assert.equal(html.match(/rel="canonical"/g)?.length,1,p)
  assert(html.includes('rel="canonical" href="'+origin+p+'"'),p)
  for (const [,href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    if (!href.startsWith(base)) continue
    const target = href.slice(base.length).split(/[?#]/)[0]
    assert(paths.has(target),p+' -> '+href)
  }
}
console.log(lessons.length,'lessons,',topics.size,'topics,',paths.size,'verified URLs')

