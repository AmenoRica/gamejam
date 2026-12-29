// 제목에 넣은 줄바꿈은 화면에 그대로 표시됩니다.
const games = [
  ['이게 다\n테이저건\n때문이야', '조리우스', 'https://its-all-the-tasers-fault.cordbox.workers.dev/'],
  ['장마감\n30초 전', 'SecretMay', './games/market-close/index.html'],
  ['티피나그\n언어 산성비', '더블AAA', 'https://tifinagh-typing-rain.vercel.app/'],
  ['30초\n난장판', 'Que', 'https://game30s-nanjangpan.jqtest.chatgpt.site/'],
  ['30초 공장', '구독좋아요', 'https://thirty-sec-factory.wakingsquirrel16.chatgpt.site/'],
  ['MEMENTO', '본1도', 'https://bon1do.itch.io/memento'],
  ['Half Minute,\nOne Solution', '서도화'],
  ['30초 카레', '티나냥'],
  ['STAKING\n30', '아인', 'https://ainforge.itch.io/staking-30'],
  ['돌이\n되어라', 'Storm', 'https://travel8356.itch.io/become-stone'],
  ['동창회', 'zz', 'https://reunion-30s.vercel.app/'],
  ['엄벌기 CS', '민냥 · 파파', 'https://linminyang.itch.io/eombeolgi-cs'],
  ['reload', 'nut'],
  ['세션이\n만료되었습니다\n(Session Expired)', 'majiro', 'https://chomuscleguy.itch.io/session-expired'],
  ['30초 체스', 'NORU']
];
const main = document.querySelector('main');
for (const [title, author, url] of games) {
  if (!url?.trim()) continue;
  const card = document.createElement('a');
  Object.assign(card, {href: url, target: '_blank', rel: 'noopener noreferrer'});
  const heading = document.createElement('h2');
  const [name, subtitle] = title.split('\n(');
  heading.textContent = name;
  if (subtitle) {
    const translation = document.createElement('small');
    translation.textContent = '(' + subtitle;
    heading.append(translation);
  }
  const credit = document.createElement('footer');
  credit.textContent = author;
  card.append(heading, credit);
  main.append(card);
}

// 1월 3일 23:59까지 노출합니다. 응답 마감은 Google 설문지에서 별도로 설정합니다.
const vote = document.querySelector('.vote');
const closeAt = Date.parse('2027-01-04T00:00:00+09:00');
function updateVote() {
  const remaining = closeAt - Date.now();
  if (remaining <= 0) vote.remove();
  else setTimeout(updateVote, Math.min(remaining, 86400000));
}
updateVote();
