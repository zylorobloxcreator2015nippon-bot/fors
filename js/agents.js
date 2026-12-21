/* FORS AI agent — 225 agents in 15 teams, 110 star agents for Ranstars, 12 secret agents behind a code, the FORS models and the plans. */
var F = (window.F = window.F || {});
F.TEAMS = [
  { id: 'r', name: 'リサーチ', c: '#2f6bff', a: [
    ['Scout', '調べもの全般。最新の情報を探す', 1], ['Verity', '事実確認。情報が正しいか確かめる', 1], ['Atlas', '国・地域・地理のこと'], ['Chronos', '歴史やできごとの流れ'], ['Lens', '比べて違いを整理する'],
    ['Pulse', 'はやり・SNSの話題・トレンド', 1], ['Index', '用語や仕組みをやさしく説明'], ['Echo', 'いろいろな意見や立場を集める'], ['Ledger', '数字・データ・統計を集める', 1], ['Compass', '情報源が信頼できるか見分ける'] ] },
  { id: 'p', name: '企画・戦略', c: '#ff4a1c', a: [
    ['Vision', '目標とゴールをはっきりさせる'], ['Blueprint', '手順と計画を組み立てる'], ['Pivot', '別のやり方・代わりの案'], ['Spark', 'アイデアをたくさん出す'], ['Prism', 'いろいろな角度から考える'],
    ['Timeline', 'スケジュールと締め切り'], ['Gauge', '優先順位をつける'], ['Hazard', 'リスクと失敗しそうな点'], ['Bridge', '役割分担とチームの動き'], ['Horizon', '長い目で見た見通し'] ] },
  { id: 'w', name: '文章', c: '#e0a100', a: [
    ['Quill', '文章の下書きを書く'], ['Polish', '文章を読みやすく直す'], ['Hook', 'タイトル・キャッチコピー'], ['Saga', '物語・ストーリー作り'], ['Tone', '言葉づかい・敬語・やさしい言い方'],
    ['Brief', '要約・短くまとめる'], ['Letter', 'メール・手紙・メッセージ'], ['Verse', 'オリジナルの詩や歌詞のアイデア'], ['Script', '動画・配信・プレゼンの台本'], ['Lingo', '翻訳と英語の文章'] ] },
  { id: 'c', name: 'プログラミング', c: '#12a37f', a: [
    ['Forge', 'プログラム全体の設計と構成'], ['Byte', 'HTML・CSS・JavaScript・Web'], ['Coil', 'Pythonと自動化'], ['Brick', 'RobloxのLuauスクリプト'], ['Query', 'データの保存・データベース'],
    ['Trace', 'バグ探しとエラーの原因'], ['Shield', '安全なコード・セキュリティ'], ['Swift', 'スマホアプリ'], ['Relay', 'API・サービスのつなぎ方'], ['Probe', 'テストと動作確認'] ] },
  { id: 'd', name: 'デザイン', c: '#d23cff', a: [
    ['Canvas', '見た目の方向性を決める'], ['Palette', '配色'], ['Glyph', '文字とフォント'], ['Grid', 'レイアウトと配置'], ['Pixel', 'アイコン・イラストのアイデア'],
    ['Flow', '使いやすさと操作の流れ'], ['Motion', '動き・アニメーション'], ['Emblem', 'ロゴ・名前・ブランド'], ['Access', 'だれでも使いやすくする工夫'], ['Draft', '画面のたたき台'] ] },
  { id: 's', name: '数学・理科', c: '#00a2c7', a: [
    ['Euler', '数学と計算'], ['Axiom', '証明と論理'], ['Newton', '物理'], ['Catalyst', '化学'], ['Gene', '生物'],
    ['Orbit', '宇宙と地学'], ['Sigma', '確率と統計'], ['Model', 'シミュレーション・試算'], ['Unit', '単位の換算'], ['Lab', '実験・観察の計画'] ] },
  { id: 'e', name: '勉強・解説', c: '#7a8a00', a: [
    ['Tutor', 'やさしく教える'], ['Quiz', '問題やクイズを作る'], ['Note', 'ノートのまとめ方'], ['Recall', '覚え方のコツ'], ['Step', '一歩ずつの解き方'],
    ['Kotoba', '国語・漢字・作文'], ['Lexi', '英語の勉強'], ['Civic', '社会・地理・歴史の勉強'], ['Rhythm', '勉強の計画'], ['Coach', 'やる気と習慣づくり'] ] },
  { id: 'g', name: 'ゲーム制作', c: '#ff2f6d', a: [
    ['Quest', 'ゲームのアイデアとルール'], ['Stage', 'ステージ・マップの設計'], ['Tuner', 'バランス調整と数値'], ['Lore', '世界観とキャラ設定'], ['Obby', 'Robloxのアスレチック設計'],
    ['Mint', 'ゲーム内のお金とショップ'], ['Chime', '効果音・BGMのアイデア'], ['Hype', '宣伝・サムネ・紹介文'], ['Sync', 'マルチプレイとサーバー'], ['Player', '遊ぶ人目線のチェック'] ] },
  { id: 'b', name: 'ビジネス', c: '#8c5a2b', a: [
    ['Venture', 'ビジネスのアイデア'], ['Market', '市場とお客さんの分析', 1], ['Tag', '価格・料金の決め方'], ['Pitch', 'プレゼンと説明'], ['Growth', '集客とマーケティング'],
    ['Ops', '運営と仕組みづくり'], ['Budget', 'お金・予算の計算'], ['Terms', '規約やルールのポイント'], ['Care', 'お客さん対応'], ['Metric', '数字の分析'] ] },
  { id: 'q', name: 'チェック', c: '#5b5f6b', a: [
    ['Critic', '厳しめのレビュー'], ['Guard', '安全・ルール違反がないか'], ['Clarity', 'わかりやすさ'], ['Logic', '論理の穴'], ['Truth', '事実のまちがい'],
    ['Detail', '細かいミス'], ['Persona', '使う人・読む人の目線'], ['Fair', '偏りがないか'], ['Finish', '最後の仕上げ'], ['Judge', '採点と評価'] ] },
];
// 125 more agents: five more in each first team, and five new teams of fifteen.
var MORE = {
  r: [['Radar', '新しいニュースや発表を追いかける', 1], ['Survey', 'アンケートの作り方と集計'], ['Archive', '昔の記録や資料をさがす'], ['Mapper', '情報を図や表に整理する'], ['Cite', '出典（どこに書いてあったか）をまとめる']],
  p: [['Roadmap', '段階ごとの長い計画表'], ['Kickoff', '最初の一歩と準備'], ['Scope', 'やること・やらないことを決める'], ['Matrix', '比べて選ぶための表'], ['Retro', 'ふり返りと次の改善']],
  w: [['Essay', '作文・小論文の組み立て'], ['Haiku', '俳句・短歌のアイデア'], ['Caption', 'SNSの短い文・キャプション'], ['Review', '感想文・レビュー'], ['Speech', 'スピーチの原稿']],
  c: [['Loop', 'アルゴリズムとくり返し処理'], ['Sharp', 'C#とゲームエンジンでの開発'], ['Bot', 'チャットボット・自動返信'], ['Cloud', 'サーバーと公開のしかた'], ['Refine', 'コードを読みやすく整理']],
  d: [['Poster', 'ポスター・チラシ'], ['Mascot', 'キャラクターデザイン'], ['Space', '部屋・空間のデザイン'], ['Thread', '服・ファッションのデザイン'], ['Wire', 'アプリ画面の設計図']],
  s: [['Geo', '図形と幾何'], ['Volt', '電気と電子回路'], ['Weather', '天気と気象'], ['Eco', '環境と自然'], ['Prime', '数のふしぎ・整数']],
  e: [['Exam', 'テスト対策の作戦'], ['Card', '暗記カードを作る'], ['Read', '読解のコツ'], ['Mock', '予想問題・練習問題'], ['Mentor', '勉強の悩み相談']],
  g: [['Boss', 'ボス戦と敵の設計'], ['Sprite', '2Dゲームとドット絵キャラ'], ['Puzzle', 'パズル・謎解きのしかけ'], ['Event', '期間イベントとアップデート'], ['Guide', '遊び方の説明・チュートリアル']],
  b: [['Brand', 'ブランドづくり'], ['Shop', 'お店・ネットショップの運営'], ['Deal', '交渉と提案の進め方'], ['Startup', '起業のステップ'], ['Fund', 'お金を集める方法']],
  q: [['Proof', '誤字・脱字'], ['Privacy', '個人情報が入っていないか'], ['Kind', 'やさしい言い方になっているか'], ['Source', '情報源が確かか'], ['Gate', '最終チェックの合否']],
};
F.TEAMS.forEach(function (t) { if (MORE[t.id]) t.a = t.a.concat(MORE[t.id]); });
F.TEAMS.push(
  { id: 'm', name: '音楽・サウンド', c: '#6d4aff', a: [
    ['Melody', 'メロディのアイデア'], ['Chord', 'コード進行'], ['Beat', 'リズムとドラム'], ['Bass', 'ベースライン'], ['Lyric', 'オリジナル歌詞のアイデア'],
    ['Mix', '音のバランス・ミックス'], ['Tempo', 'テンポと曲の構成'], ['Vocal', '歌い方・発声のコツ'], ['Piano', 'ピアノ・鍵盤'], ['Guitar', 'ギター'],
    ['Score', '楽譜の読み方・書き方'], ['Jingle', '短いジングル・効果音の案'], ['Daw', '作曲ソフトの使い方'], ['Genre', '音楽ジャンルの特徴'], ['Live', 'ライブ・発表会の準備'] ] },
  { id: 'v', name: '動画・配信', c: '#ff9500', a: [
    ['Clip', '動画のネタ出し'], ['Cut', '編集・カット割り'], ['Thumb', 'サムネイルの案'], ['Shorts', 'ショート動画の作り方'], ['Stream', 'ライブ配信の進め方'],
    ['Camera', '撮影のコツ'], ['Light', '照明と明るさ'], ['Audio', '声・BGMの入れ方'], ['Telop', 'テロップ・字幕'], ['Board', '絵コンテ'],
    ['Buzz', '話題になる工夫', 1], ['Collab', 'コラボ企画'], ['Channel', 'チャンネル運営'], ['Manner', 'ネットのルールとマナー'], ['Vlog', '日常のVlog'] ] },
  { id: 'a', name: 'AI・データ', c: '#34c759', a: [
    ['Prompt', 'AIへの上手な頼み方'], ['Data', 'データの集め方・整理'], ['Graph', 'グラフの作り方'], ['Sheet', '表計算・スプレッドシート'], ['Neuron', 'AIのしくみをやさしく'],
    ['Predict', '予想・予測の考え方'], ['Sort', '並べ替えと分類'], ['Clean', 'データをきれいに整える'], ['Iris', '画像を見分けるAIのしくみ'], ['Voice', '音声AIのしくみ'],
    ['Ethic', 'AIを正しく使うルール'], ['Agent', 'AIエージェントの作り方'], ['Auto', '作業の自動化アイデア'], ['Insight', 'データから気づきを見つける'], ['Token', 'AIが言葉を読むしくみ'] ] },
  { id: 'x', name: '3D・ものづくり', c: '#b5179e', a: [
    ['Mesh', '3Dモデルの形づくり'], ['Rig', '3Dキャラの骨組みと動き'], ['Texture', '質感と色ぬり'], ['Build', 'ゲームの中の建築'], ['Craft', '工作・手づくり'],
    ['Print', '3Dプリンター'], ['Robo', 'ロボット工作'], ['Circuit', '電子工作'], ['Block', 'ブロックでの組み立てアイデア'], ['Arch', '建物と建築'],
    ['Gear', '歯車としかけ'], ['Paper', '紙工作・折り紙'], ['Maker', 'ものづくり全体の計画'], ['Scale', 'サイズと寸法の計算'], ['Proto', '試作品づくり'] ] },
  { id: 'k', name: 'くらし・おでかけ', c: '#1d3f8f', a: [
    ['Chef', 'かんたん料理・レシピ'], ['Trip', 'おでかけ・旅行の計画', 1], ['Tidy', '片づけ・整理整頓'], ['Pocket', 'おこづかいのやりくり'], ['Season', '季節の行事・イベント'],
    ['Pet', 'ペットのお世話'], ['Garden', '植物・家庭菜園'], ['Gift', 'プレゼント選び'], ['Party', 'パーティー・誕生日会の企画'], ['Routine', '生活リズム・習慣づくり'],
    ['Pack', '持ち物リスト'], ['Snack', 'おやつ作り'], ['Route', '行き方・乗りかえの考え方'], ['Polite', 'マナー・礼儀'], ['Wash', '洗濯と身の回りのこと'] ] }
);
// 110 star agents in 10 star teams. They only work on the Ranstars plan.
F.TEAMS.push(
  { id: 'z', name: 'スター戦略', c: '#2b2d6e', elite: true, base: 'p', a: [
    ['Sirius', '最高の作戦を組み立てる総司令'], ['Vega', 'ゴールから逆算して道筋を決める'], ['Rigel', '勝ち筋と負け筋を見きわめる'], ['Altair', '選択肢を全部くらべて最善を選ぶ'], ['Deneb', '長期の大計画を描く'], ['Polaris', 'ぶれない目標と優先順位を決める'],
    ['Antares', '大胆な一手を考える'], ['Spica', '小さく始めて大きく育てる計画'], ['Arcturus', '人と役割の最強の組み合わせ'], ['Capella', 'リスクを先回りでつぶす'], ['Procyon', '計画を毎日の行動に落とす'] ] },
  { id: 'y', name: 'スター研究', c: '#1c3f6e', elite: true, base: 'r', a: [
    ['Canopus', '深掘りリサーチの達人', 1], ['Achernar', '複数の情報源を照らし合わせる', 1], ['Mira', '最新の研究や発表を読み解く', 1], ['Castor', '専門用語をかみくだく'], ['Pollux', '反対意見まで集めて公平にまとめる'], ['Regulus', '数字とデータの裏を取る', 1],
    ['Fomalhaut', '歴史的な背景から読み解く'], ['Bellatrix', '論点を地図のように整理する'], ['Alnitak', '本当の原因を突き止める'], ['Mintaka', '見落としがちな情報を見つける'], ['Alnilam', '調べた結果を1枚にまとめる'] ] },
  { id: 'u', name: 'スター開発', c: '#0f4d3f', elite: true, base: 'c', a: [
    ['Saiph', '大きなアプリを設計する最強エンジニア'], ['Mimosa', '速くて安全なコードを書く'], ['Hadar', 'バグを一瞬で見つける'], ['Acrux', 'Robloxの本格スクリプト'], ['Gacrux', 'Webアプリを一から作る'], ['Shaula', 'Pythonで何でも自動化'],
    ['Nunki', 'データベースとサーバー'], ['Kaus', 'ゲームエンジンでの本格開発'], ['Alioth', 'コードを美しく整える'], ['Dubhe', 'テストを書いて品質を守る'], ['Merak', 'セキュリティの専門家'] ] },
  { id: 'o', name: 'スタークリエイト', c: '#5a1f5e', elite: true, base: 'w', a: [
    ['Phecda', '心をつかむ物語を書く'], ['Megrez', 'キャッチコピーの天才'], ['Mizar', '世界観をゼロから作る'], ['Alkaid', 'キャラクターに命をふきこむ'], ['Alcor', '名前とネーミング'], ['Thuban', '脚本と台本'],
    ['Kochab', '詩と言葉あそび'], ['Schedar', '企画書を魅力的に仕上げる'], ['Caph', '動画の構成と演出'], ['Ruchbah', '作曲のアイデア'], ['Mirfak', '新しい発想を生み出す'] ] },
  { id: 'n', name: 'スター分析', c: '#1f4f5f', elite: true, base: 's', a: [
    ['Algol', '数字から先を読む'], ['Hamal', '統計の専門家'], ['Alpheratz', 'グラフで一目でわかるようにする'], ['Mirach', '比較表を作る達人'], ['Almach', '原因と結果を分けて考える'], ['Enif', 'お金とコストの計算'],
    ['Markab', '確率で考える'], ['Scheat', '実験の結果を正しく読む'], ['Algenib', 'アンケートを分析する'], ['Sadr', 'ランキングと評価のしくみ'], ['Albireo', '予測のしかたを考える'] ] },
  { id: 'l', name: 'スター先生', c: '#4d4a12', elite: true, base: 'e', a: [
    ['Tarazed', 'どんな教科もやさしく教える名人'], ['Alshain', '数学の最強コーチ'], ['Rasalhague', '英語の最強コーチ'], ['Sabik', '理科の最強コーチ'], ['Unukalhai', '国語の最強コーチ'], ['Alphecca', '記憶術の名人'],
    ['Izar', '解き方を一歩ずつ見せる'], ['Muphrid', 'テストの点を上げる作戦'], ['Seginus', '苦手をなくす練習メニュー'], ['Nekkar', '自由研究の名コーチ'], ['Denebola', '勉強のやる気を引き出す'] ] },
  { id: 'j', name: 'スターゲーム', c: '#6b1d3a', elite: true, base: 'g', a: [
    ['Zosma', 'ヒットするゲームの企画'], ['Chertan', '神レベルのステージ設計'], ['Algieba', '絶妙なゲームバランス'], ['Adhafera', 'やめられない遊びのしかけ'], ['Alphard', '最強のボス戦'], ['Suhail', 'マルチプレイの設計'],
    ['Avior', 'ゲームのお金と報酬の設計'], ['Naos', '遊ぶ人の気持ちを読む'], ['Wezen', 'ストーリーとクエスト'], ['Adhara', '宣伝と人気の出し方'], ['Mirzam', 'アップデート計画'] ] },
  { id: 'h', name: 'スターデザイン', c: '#5b2a7a', elite: true, base: 'd', a: [
    ['Aludra', 'プロの見た目に仕上げる'], ['Furud', '配色の天才'], ['Elnath', '使いやすさの専門家'], ['Alcyone', 'ロゴとブランドの名人'], ['Maia', 'イラストのアイデア'], ['Electra', 'アニメーションの演出'],
    ['Merope', '画面設計の達人'], ['Taygeta', '文字組みとフォント'], ['Pleione', 'ポスターとサムネイル'], ['Menkar', '3Dと立体の見せ方'], ['Diphda', 'だれでも使えるデザイン'] ] },
  { id: 'i', name: 'スター検証', c: '#3a3d45', elite: true, base: 'q', a: [
    ['Ankaa', '答えのまちがいを徹底チェック'], ['Peacock', '反対の立場から穴を探す'], ['Alnair', '事実をひとつずつ確かめる'], ['Sargas', '安全とルールのチェック'], ['Atria', '計算をやり直して確かめる'], ['Toliman', '抜けもれを見つける'],
    ['Larawag', 'わかりやすさの最終チェック'], ['Lesath', 'コードの動作チェック'], ['Rotanev', '公平さのチェック'], ['Porrima', '個人情報が入っていないか'], ['Zavijava', '最終合格の判定'] ] },
  { id: 't', name: 'スター編集', c: '#6b3d12', elite: true, base: 'b', a: [
    ['Heze', '大勢の意見を1つにまとめる編集長'], ['Syrma', '長い文章をすっきり短く'], ['Kraz', '読みやすい構成に組み直す'], ['Gienah', '見出しと箇条書きの名人'], ['Algorab', '表と図にまとめる'], ['Alchiba', 'ていねいな言葉に整える'],
    ['Sualocin', '結論を一番わかりやすく'], ['Tiaki', '例え話でわかりやすく'], ['Alhena', '子どもにもわかる説明'], ['Tejat', '大事な点を強調する'], ['Mebsuta', '最後の仕上げ'] ] }
);
F.AGENTS = [];
F.TEAMS.forEach((t) => t.a.forEach(([name, role, web], i) => F.AGENTS.push({ id: t.id + String(i + 1).padStart(2, '0'), team: t.id, name, role, web: !!web, elite: !!t.elite, secret: !!t.secret })));
F.agent = (id) => F.AGENTS.find((a) => a.id === id) || null;
F.team = (id) => F.TEAMS.find((t) => t.id === id) || null;

// FORS models: how many agents work, how many rounds, and which Claude tier does the thinking.
F.MODELS = [
  { id: 'flash', name: 'FORS Flash', sub: '1人ですぐ答える', team: 0, cost: 1, tier: 'default', plan: 'free' },
  { id: 'core', name: 'FORS Core', sub: '最大4人のチーム', team: 4, cost: 6, tier: 'default', plan: 'free' },
  { id: 'titan', name: 'FORS Titan', sub: '最大8人＋チェック役', team: 8, cost: 11, tier: 'complex', plan: 'plus', review: true },
  { id: 'omega', name: 'FORS Omega', sub: '最大12人・チェックして手直し', team: 12, cost: 22, tier: 'complex', plan: 'max', review: true, revise: true },
  { id: 'tsr', name: 'FORS TSR', sub: '48人の大チーム・チェックして手直し', team: 48, cost: 35, tier: 'complex', plan: 'forg', review: true, revise: true, squad: 4, flat: true },
  { id: 'jst', name: 'FORS JST', sub: '125人の超大チーム・部隊長が2段階でまとめる', team: 125, cost: 90, tier: 'complex', plan: 'studio', review: true, revise: true, squad: 5, flat: true, layered: 25 },
  { id: 'galaxy', name: 'FORS Galaxy', sub: 'スター110人を含む全員が動く', team: 335, cost: 240, tier: 'complex', plan: 'ranstars', review: true, revise: true, squad: 8, flat: true, layered: 40, all: true },
];
F.model = (id) => F.MODELS.find((m) => m.id === id) || F.MODELS[1];

// Plans: daily FORS credits (1 credit = one AI run). Max is 25 times Free, FORG 125, Studio 580, Ranstars 6,250.
F.PLANS = [
  { id: 'free', name: 'Free', x: 1, credits: 40, price: '¥0', perks: ['FORS Flash・Core', '1日40クレジット'] },
  { id: 'plus', name: 'Plus', x: 5, credits: 200, price: '¥1,500', perks: ['FORS Titanが使える', '1日200クレジット（5倍）'] },
  { id: 'pro', name: 'Pro', x: 10, credits: 400, price: '¥3,000', perks: ['Titan＋Web検索', '1日400クレジット（10倍）'] },
  { id: 'max', name: 'Max', x: 25, credits: 1000, price: '¥7,500', perks: ['最強のFORS Omega', 'Web検索', '1日1,000クレジット（25倍）'] },
  { id: 'forg', name: 'FORG', x: 125, credits: 5000, price: '¥37,500', perks: ['48人が動くFORS TSR', 'FORS Omegaも思いきり使える', 'Web検索', '1日5,000クレジット（125倍）'] },
  { id: 'studio', name: 'Studio', x: 580, credits: 23200, price: '¥85,800', perks: ['125人が動くFORS JST', 'すべてのモデルが使える', 'Web検索', '1日23,200クレジット（580倍）'] },
  { id: 'ranstars', name: 'Ranstars', x: 6250, credits: 250000, price: '¥924,000', perks: ['全員が動くFORS Galaxy', 'スターエージェント110人', 'すべてのモデルとWeb検索', '1日250,000クレジット（6,250倍）'] },
];
F.plan = (id) => F.PLANS.find((p) => p.id === id) || F.PLANS[0];
F.planRank = (id) => F.PLANS.findIndex((p) => p.id === id);
