/* ============================================================
   script.js - 性格診断サイト ロジック
   ============================================================ */


/* ============================================================
   1. 質問データ
   ============================================================
   各質問は以下の構造を持ちます：
   {
     text: "質問文",
     options: [
       {
         text: "選択肢の文",
         scores: [チャレンジャー, バランス, 慎重派, 分析型]
         // 各タイプに加算される点数（0〜3）
       },
       ...
     ]
   }
   ============================================================ */
const QUESTIONS = [
  {
    text: "休日、急に予定がなくなったらどうしますか？",
    options: [
      { text: "すぐに新しい予定を立てて動き出す",           scores: [3, 1, 0, 0] },
      { text: "状況を見て、気分で決める",                   scores: [1, 3, 0, 1] },
      { text: "家でゆっくり休む",                           scores: [0, 1, 3, 0] },
      { text: "行きたい場所をリサーチしてから決める",       scores: [0, 0, 1, 3] }
    ]
  },
  {
    text: "友人から新しいレストランに誘われました。どう返答しますか？",
    options: [
      { text: "「いいね！すぐ行こう」と即答する",           scores: [3, 1, 0, 0] },
      { text: "「いいよ、日程合わせよう」と柔軟に返す",     scores: [1, 3, 0, 1] },
      { text: "「人気かどうか確認してから行こうかな」と慎重に返す", scores: [0, 0, 3, 1] },
      { text: "「口コミをチェックしてから連絡する」と答える", scores: [0, 1, 0, 3] }
    ]
  },
  {
    text: "仕事や学校で難しい課題が出ました。最初にすることは？",
    options: [
      { text: "まず手を動かして試してみる",                 scores: [3, 0, 0, 1] },
      { text: "チームで相談しながら進める",                 scores: [0, 3, 1, 0] },
      { text: "リスクを整理してから慎重に進める",           scores: [0, 0, 3, 1] },
      { text: "関連情報を集めてから計画を立てる",           scores: [1, 0, 0, 3] }
    ]
  },
  {
    text: "旅行の計画はどのように立てますか？",
    options: [
      { text: "行き先だけ決めて、あとは現地で決める",       scores: [3, 1, 0, 0] },
      { text: "大まかなプランを立て、当日は臨機応変に",     scores: [1, 3, 0, 0] },
      { text: "安心できる宿と交通手段を先に確保する",       scores: [0, 0, 3, 1] },
      { text: "細かいスケジュールを事前に全部決める",       scores: [0, 1, 1, 3] }
    ]
  },
  {
    text: "仕事・勉強で失敗したとき、どう感じますか？",
    options: [
      { text: "「次はうまくいく！」と前向きに考える",       scores: [3, 1, 0, 0] },
      { text: "「まあ仕方ない」とうまく気持ちを切り替える", scores: [1, 3, 0, 0] },
      { text: "「なぜ失敗したか」をじっくり反省する",       scores: [0, 0, 3, 1] },
      { text: "失敗の原因を徹底的に分析して次に活かす",     scores: [0, 0, 1, 3] }
    ]
  },
  {
    text: "新しいスマホアプリを使い始めるとき、どうしますか？",
    options: [
      { text: "説明書を読まずにとにかく使ってみる",         scores: [3, 1, 0, 0] },
      { text: "とりあえず試して、詰まったら調べる",         scores: [1, 3, 0, 1] },
      { text: "まずチュートリアルをしっかり読む",           scores: [0, 0, 3, 1] },
      { text: "レビューやガイドを事前に確認する",           scores: [0, 0, 1, 3] }
    ]
  },
  {
    text: "グループでの話し合い、あなたはどんな役割になりがちですか？",
    options: [
      { text: "率先して意見を出したり進行したりする",       scores: [3, 0, 0, 0] },
      { text: "全体をまとめたり調整したりする",             scores: [0, 3, 0, 0] },
      { text: "慎重に発言し、リスクを指摘する",             scores: [0, 0, 3, 0] },
      { text: "データや情報を整理して提供する",             scores: [0, 0, 0, 3] }
    ]
  },
  {
    text: "大きな買い物（家電など）をするとき、どうしますか？",
    options: [
      { text: "「いいな」と思ったらすぐ買う",               scores: [3, 0, 0, 0] },
      { text: "何店か見て気分で決める",                     scores: [1, 3, 0, 0] },
      { text: "予算内かどうか慎重に確認してから買う",       scores: [0, 1, 3, 1] },
      { text: "スペック・口コミ・価格を徹底比較してから買う", scores: [0, 0, 1, 3] }
    ]
  },
  {
    text: "自分が目指すゴールに対して、どのように進みますか？",
    options: [
      { text: "ひたすら行動あるのみ、まず動く",             scores: [3, 0, 0, 0] },
      { text: "状況を見ながら柔軟にルートを変える",         scores: [0, 3, 0, 0] },
      { text: "無理なく確実に一歩ずつ進む",                 scores: [0, 0, 3, 0] },
      { text: "最適な方法を調べてから計画的に進む",         scores: [0, 0, 0, 3] }
    ]
  },
  {
    text: "知らない人が多いパーティーに参加したとき、どうしますか？",
    options: [
      { text: "積極的に声をかけて新しい友達を作る",         scores: [3, 0, 0, 0] },
      { text: "気が合いそうな人を見つけて自然に交流する",   scores: [0, 3, 0, 0] },
      { text: "知り合いの近くにいて安心しながら過ごす",     scores: [0, 0, 3, 0] },
      { text: "まずは場の雰囲気を観察してから行動する",     scores: [0, 0, 0, 3] }
    ]
  }
];


/* ============================================================
   2. 診断結果タイプデータ
   ============================================================
   scores配列のインデックスと対応：
   [0]チャレンジャー  [1]バランス  [2]慎重派  [3]分析型
   ============================================================ */
const TYPES = [
  {
    id: 0,
    emoji: "🔥",
    name: "チャレンジャー型",
    desc: "新しいことに積極的に飛び込む行動派。失敗を恐れず、挑戦することでエネルギーを得るタイプです。",
    traits: [
      { icon: "⚡", text: "行動力が高く、即断即決が得意" },
      { icon: "🌟", text: "リーダーシップを発揮しやすい" },
      { icon: "💪", text: "逆境でも折れない強さがある" },
      { icon: "🚀", text: "変化をチャンスととらえる" }
    ],
    color: "#E76F51" /* スコアバーの色 */
  },
  {
    id: 1,
    emoji: "⚖️",
    name: "バランス型",
    desc: "状況を読みながら柔軟に対応できる万能タイプ。人との調和を大切にし、チームの潤滑油になれます。",
    traits: [
      { icon: "🤝", text: "人間関係の調整が上手" },
      { icon: "🌊", text: "変化への適応力が高い" },
      { icon: "😊", text: "場の雰囲気を和らげる力がある" },
      { icon: "🎯", text: "バランス感覚に優れた判断ができる" }
    ],
    color: "#52B788"
  },
  {
    id: 2,
    emoji: "🛡️",
    name: "慎重派型",
    desc: "リスクを見極め、確実に前進する堅実タイプ。計画的で信頼感があり、周囲から頼られる存在です。",
    traits: [
      { icon: "🏗️", text: "着実に積み上げる忍耐力がある" },
      { icon: "🔒", text: "責任感が強く信頼される" },
      { icon: "🗓️", text: "計画をしっかり守ることができる" },
      { icon: "🌿", text: "落ち着いた判断力が強み" }
    ],
    color: "#2D6A4F"
  },
  {
    id: 3,
    emoji: "🔭",
    name: "分析型",
    desc: "情報を集めて深く考えてから動く知的タイプ。論理的思考と洞察力で、質の高い判断をします。",
    traits: [
      { icon: "🧠", text: "論理的に物事を整理するのが得意" },
      { icon: "📊", text: "データや根拠を重視する" },
      { icon: "🔍", text: "細部まで注意を払う観察眼がある" },
      { icon: "💡", text: "深い洞察で本質を見抜く力がある" }
    ],
    color: "#4A90D9"
  }
];


/* ============================================================
   3. アプリの状態管理
   ============================================================ */
let current = 0;                     // 現在表示中の質問インデックス（0〜9）
let answers = new Array(10).fill(null); // 各質問の回答（選択肢インデックス or null）
let scores  = [0, 0, 0, 0];         // タイプ別の合計スコア


/* ============================================================
   4. 画面切り替え
   ============================================================ */

/**
 * 指定したIDの画面を表示し、それ以外を非表示にする
 * @param {string} id - 表示する画面要素のID
 */
function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}


/* ============================================================
   5. 診断スタート
   ============================================================ */

/**
 * 状態をリセットして診断を開始する
 * トップページの「診断スタート」ボタンから呼び出される
 */
function startQuiz() {
  current = 0;
  answers = new Array(10).fill(null);
  scores  = [0, 0, 0, 0];
  renderQ();
  show('screen-quiz');
}


/* ============================================================
   6. 質問の描画
   ============================================================ */

/**
 * 現在の質問（current）をHTMLに描画する
 * 選択肢・プログレスバー・ボタン状態を更新する
 */
function renderQ() {
  const q = QUESTIONS[current];
  const letters = ['A', 'B', 'C', 'D'];

  /* --- プログレスバー更新 --- */
  const progressPct = Math.round(current / 10 * 100);
  document.getElementById('q-label').textContent = `質問 ${current + 1} / 10`;
  document.getElementById('q-pct').textContent   = `${progressPct}%`;
  document.getElementById('prog').style.width    = `${progressPct}%`;

  /* --- 質問文更新 --- */
  document.getElementById('q-num').textContent  = `Q${current + 1}`;
  document.getElementById('q-text').textContent = q.text;

  /* --- 選択肢ボタン生成 --- */
  const container = document.getElementById('options');
  container.innerHTML = q.options.map((o, i) => `
    <button
      class="option-btn${answers[current] === i ? ' selected' : ''}"
      onclick="select(${i})"
    >
      <span class="option-letter">${letters[i]}</span>
      <span>${o.text}</span>
    </button>
  `).join('');

  /* --- 「次へ」ボタンの活性/非活性 --- */
  const btnNext = document.getElementById('btn-next');
  if (answers[current] !== null) {
    btnNext.classList.add('ready');     // 回答済みならクリック可能に
  } else {
    btnNext.classList.remove('ready');  // 未回答ならクリック不可
  }

  /* --- 最後の質問では「結果を見る」に変更 --- */
  btnNext.textContent = (current === 9) ? '結果を見る 🎯' : '次へ →';

  /* --- 1問目は「戻る」ボタンを非表示 --- */
  document.getElementById('btn-back').style.visibility = (current === 0) ? 'hidden' : 'visible';
}


/* ============================================================
   7. 選択肢を選んだとき
   ============================================================ */

/**
 * ユーザーが選択肢を選んだときの処理
 * @param {number} i - 選んだ選択肢のインデックス（0〜3）
 */
function select(i) {
  answers[current] = i; // 回答を保存

  /* 全ボタンのselectedクラスをリセットし、選択したものだけON */
  document.querySelectorAll('.option-btn').forEach((btn, idx) => {
    btn.classList.toggle('selected', idx === i);
  });

  /* 「次へ」ボタンをアクティブ化 */
  document.getElementById('btn-next').classList.add('ready');

  /* 選択後300ms後に自動で次の質問へ（最後の質問以外） */
  setTimeout(() => {
    if (current < 9) nextQ();
  }, 300);
}


/* ============================================================
   8. ナビゲーション（次へ・戻る）
   ============================================================ */

/**
 * 次の質問へ進む（または結果を表示する）
 * 「次へ」ボタンから呼び出される
 */
function nextQ() {
  if (answers[current] === null) return; // 未選択なら何もしない

  if (current === 9) {
    showResult(); // 最後の質問なら結果ページへ
    return;
  }

  current++;
  renderQ();
}

/**
 * 前の質問へ戻る
 * 「戻る」ボタンから呼び出される
 */
function prevQ() {
  if (current === 0) return; // 1問目では戻れない
  current--;
  renderQ();
}


/* ============================================================
   9. スコア集計と結果表示
   ============================================================ */

/**
 * 全回答のスコアを集計し、結果ページを表示する
 */
function showResult() {
  /* --- スコアリセットして集計 --- */
  scores = [0, 0, 0, 0];
  answers.forEach((answerIdx, questionIdx) => {
    if (answerIdx === null) return; // 未回答スキップ（念のため）
    const selectedOption = QUESTIONS[questionIdx].options[answerIdx];
    selectedOption.scores.forEach((point, typeIdx) => {
      scores[typeIdx] += point;
    });
  });

  /* --- 最高スコアのタイプを勝者とする --- */
  const maxScore   = Math.max(...scores);
  const winnerIdx  = scores.indexOf(maxScore);
  const type       = TYPES[winnerIdx];

  /* --- 結果ヘッダー表示 --- */
  document.getElementById('r-emoji').textContent = type.emoji;
  document.getElementById('r-type').textContent  = type.name;
  document.getElementById('r-desc').textContent  = type.desc;

  /* --- 特徴リスト生成 --- */
  document.getElementById('r-traits').innerHTML = type.traits.map(t => `
    <div class="trait-item">
      <span class="trait-icon">${t.icon}</span>
      <span class="trait-text">${t.text}</span>
    </div>
  `).join('');

  /* --- タイプ別スコアバー生成 --- */
  document.getElementById('r-scores').innerHTML = TYPES.map((t, i) => {
    // 最高スコアを100%として相対的なパーセントを計算
    const pct = Math.round(scores[i] / Math.max(1, maxScore) * 100);
    return `
      <div class="score-row">
        <div class="score-name" style="font-size:0.75rem; color:var(--muted);">${t.emoji}</div>
        <div class="score-bar">
          <div class="score-fill" style="width:0%; background:${t.color};" data-pct="${pct}"></div>
        </div>
        <div class="score-pct">${pct}%</div>
      </div>
    `;
  }).join('');

  /* --- 結果ページを表示 --- */
  show('screen-result');

  /* --- スコアバーのアニメーション（0%→実値）--- */
  // DOMが描画された後に幅を変更することでCSSトランジションが効く
  setTimeout(() => {
    document.querySelectorAll('.score-fill').forEach(el => {
      el.style.width = el.dataset.pct + '%';
    });
  }, 100);
}


/* ============================================================
   10. シェア機能
   ============================================================ */

/**
 * 診断結果テキストをクリップボードにコピーする
 * 「シェア」ボタンから呼び出される
 */
function copyResult() {
  const maxScore  = Math.max(...scores);
  const winnerIdx = scores.indexOf(maxScore);
  const type      = TYPES[winnerIdx];

  /* SNS投稿用のテキストを生成 */
  const shareText = `【性格診断】\n私のタイプは「${type.name}」でした！${type.emoji}\n${type.desc}\n\n#性格診断`;

  navigator.clipboard.writeText(shareText).then(() => {
    // コピー成功時にメッセージを表示
    document.getElementById('share-msg').textContent = '✓ コピーしました！SNSに貼り付けてシェアしよう';
  });
}


/* ============================================================
   11. リスタート
   ============================================================ */

/**
 * トップページに戻って最初からやり直す
 * 「もう一度診断する」ボタンから呼び出される
 */
function restart() {
  show('screen-top');
}
