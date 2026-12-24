/* Landing page i18n. Korean is the source: static text lives in index.html and is read from the DOM.
   Each row below is [en, ja, vi, tl]. KO holds only strings that scripts compose at runtime. */
(function(){
'use strict';
var LANGS=['ko','en','ja','vi','tl'];

/* IMAGE SWAP POINT — text is baked into these images. To localize one, add
   assets/<name>-<lang>.webp and list <lang> here. Unlisted languages show the -ko file. */
var IMAGES={
  'frame-short':['ko'],   /* TODO images: frame-short-{en,ja,vi,tl}.webp */
  'frame-long':['ko'],    /* TODO images: frame-long-{en,ja,vi,tl}.webp */
  'frame-photo':['ko']    /* TODO images: frame-photo-{en,ja,vi,tl}.webp */
};

var KO={
  'msg.hello':'안녕하세요, 바오 스튜디오랩에 문의드립니다.','msg.type':'· 작업 종류: ','msg.want':'· 만들고 싶은 것: ',
  'msg.have':'· 보유 자료(사진/영상/링크): ','msg.when':'· 희망 일정: ','msg.end':'콘티 먼저 확인하고 진행하고 싶습니다.',
  'copy.ok':'복사됐어요. 크몽 메시지에 붙여넣으세요.','copy.manual':'문구를 선택했어요. 직접 복사해 주세요.'
};

var T={
'meta.title':['BAO Studio Labs — Short-form, Long-form & AI Video','BAO Studio Labs — ショート・ロング・AI動画','BAO Studio Labs — Video ngắn, video dài & AI','BAO Studio Labs — Short-form, Long-form at AI Video'],
'meta.desc':['Shorts and Reels editing, long-form editing, AI photo-to-video. BAO Studio Labs makes the one cut that stops the scroll.','ショート・リールのカット編集、長尺編集、AIで写真を動画に。スクロールを止める一カットをつくるBAO Studio Labs。','Dựng Shorts, Reels, video dài và biến ảnh thành video bằng AI. BAO Studio Labs tạo nên khung hình khiến người xem dừng lướt.','Pag-edit ng Shorts at Reels, long-form, at AI photo-to-video. Gumagawa ang BAO Studio Labs ng cut na nagpapahinto sa pag-scroll.'],
'brand':['BAO Studio Labs<small>BAO STUDIO LABS</small>','BAO Studio Labs<small>BAO STUDIO LABS</small>','BAO Studio Labs<small>BAO STUDIO LABS</small>','BAO Studio Labs<small>BAO STUDIO LABS</small>'],
'brand.home':['BAO Studio Labs home','BAO Studio Labs ホーム','Trang chủ BAO Studio Labs','Home ng BAO Studio Labs'],
'brand.logo':['BAO Studio Labs logo','BAO Studio Labs ロゴ','Logo BAO Studio Labs','Logo ng BAO Studio Labs'],
'nav.label':['Main menu','メインメニュー','Menu chính','Pangunahing menu'],
'nav.pov':['View','視点','Góc nhìn','Pananaw'],
'nav.work':['Work','制作内容','Dịch vụ','Gawa'],
'nav.process':['Process','進め方','Quy trình','Proseso'],
'nav.cta':['Contact →','相談する →','Liên hệ →','Kontak →'],

'hero.label':['Scroll parallax hero','スクロール連動ヒーロー','Phần mở đầu chuyển động theo cuộn','Hero na gumagalaw sa pag-scroll'],
'hero.bg':['Dark minimal edit suite lit in cobalt blue, with acoustic panels, monitors and speakers','コバルトブルーの光に包まれた暗くミニマルな編集室。吸音パネル、モニター、スピーカー','Phòng dựng tối giản ánh xanh coban với tấm tiêu âm, màn hình và loa','Madilim at minimal na editing room na may cobalt blue na ilaw, acoustic panel, monitor, at speaker'],
'hero.ui':['Floating glass multitrack timeline with three 9:16 short cards: chicken close-up, neon café at night, serum bottle macro','宙に浮くガラス調のマルチトラックタイムラインと9:16のカード3枚:チキンの接写、ネオンカフェの夜景、美容液ボトルのマクロ','Timeline nhiều lớp bằng kính lơ lửng cùng ba thẻ 9:16: cận cảnh gà, quán cà phê đèn neon, chai serum','Lumulutang na glass multitrack timeline at tatlong 9:16 card: close-up ng manok, neon café sa gabi, macro ng serum'],
'hero.tori':['Tori, a white rabbit mascot in studio headphones, pressing the timeline playhead','スタジオヘッドホンを着け、再生ヘッドを押す白うさぎのマスコット「トリ」','Tori, linh vật thỏ trắng đeo tai nghe, đang bấm đầu phát trên timeline','Si Tori, puting kunehong mascot na naka-headphone, pinipindot ang playhead'],
'v.chicken':['Looping shot of steam rising over chicken','チキンから湯気が立ちのぼるループ映像','Đoạn lặp: hơi nóng bốc lên từ món gà','Loop ng usok na umaangat mula sa manok'],
'v.cafe':['Looping shot of neon lights in a rainy café alley','雨の夜、カフェ前の路地に光るネオンのループ映像','Đoạn lặp: đèn neon trước quán cà phê trong đêm mưa','Loop ng neon na ilaw sa maulang eskinita ng café'],
'v.serum':['Looping shot of studio light sweeping across a matte black serum bottle','マットブラックの美容液ボトルを光がなぞるループ映像','Đoạn lặp: ánh đèn lướt qua chai serum đen nhám','Loop ng ilaw na dumaraan sa matte black na bote ng serum'],
'c1.hook':['Tonight’s snack','夜食はこれ一択','Ăn khuya món này','Midnight snack goals'],
'c1.cap':['SO CRISPY','サクサク最高','GIÒN RỤM','ANG LUTONG'],
'c2.a':['A rainy night,','雨の夜、','Đêm mưa,','Gabing maulan,'],
'c2.b':['one photo, transformed','一枚の写真が動き出す','một tấm ảnh đổi khác','isang larawang nag-iba'],
'h1':['Stop<br><span class="blue">the</span><br><span class="outline">scroll.</span>','指を<br><span class="blue">止める</span><br><span class="outline">一カット。</span>','Một cảnh<br><span class="blue">khiến bạn</span><br><span class="outline">dừng lướt.</span>','Isang cut<br><span class="blue">na</span><br><span class="outline">pipigil.</span>'],
'hero.lead':['We focus on video: Shorts and Reels editing, long-form editing and AI photo-to-video.','ショート・リールのカット編集、長尺編集、AIによる写真の動画化まで、映像制作に集中しています。','Tập trung vào video: dựng Shorts, Reels, video dài và biến ảnh thành video bằng AI.','Nakatutok kami sa video: Shorts at Reels, long-form, at AI photo-to-video.'],
'hero.sub':['<strong>BAO Studio Labs</strong> runs planning, storyboard, production and delivery as one flow to make screens that are hard to pass by.','<strong>BAO Studio Labs</strong>は企画・絵コンテ・制作・納品をひとつの流れでつなぎ、素通りできない画面をつくります。','<strong>BAO Studio Labs</strong> gộp lên ý tưởng, storyboard, sản xuất và bàn giao thành một mạch để tạo nên những khung hình khó lướt qua.','Pinag-iisa ng <strong>BAO Studio Labs</strong> ang pagpaplano, storyboard, produksiyon, at delivery para sa mga eksenang mahirap lampasan.'],
'hero.see':['See the work ↓','制作内容を見る ↓','Xem dịch vụ ↓','Tingnan ang gawa ↓'],
'hero.make':['Draft an inquiry','問い合わせ文を作る','Soạn tin hỏi','Gumawa ng mensahe'],
'hero.example':['Example image · Concept frame ·','例・イメージ画像 · Concept frame ·','Ví dụ minh họa · Concept frame ·','Halimbawa · Concept frame ·'],
'mq.1':['Short-form editing','ショート編集','Dựng video ngắn','Short-form editing'],
'mq.2':['Long-form editing','長尺編集','Dựng video dài','Long-form editing'],
'mq.3':['AI photo→video','AI 写真→動画','AI ảnh→video','AI larawan→video'],
'mq.4':['Product & brand film','商品・ブランド映像','Video sản phẩm & thương hiệu','Product at brand video'],
'mq.5':['Captions & hook design','字幕・フック設計','Phụ đề & thiết kế hook','Caption at hook design'],
'mq.6':['Storyboard approval first','絵コンテ承認が先','Duyệt storyboard trước','Storyboard muna'],
'mq.7':['The cut that stops the scroll','指を止める一カット','Cảnh khiến bạn dừng lướt','Cut na pipigil sa pag-scroll'],

'pov.h':['Not just video,<br>a <span class="blue">point of view.</span>','ただの映像ではなく、<br><span class="blue">視点。</span>','Không chỉ là video,<br>mà là <span class="blue">góc nhìn.</span>','Hindi basta video,<br>kundi <span class="blue">pananaw.</span>'],
'pov.p':['Technology only opens the door. What you show first, where you cut, which line you leave behind — <strong>those choices lead to views and inquiries.</strong> At BAO Studio Labs, every cut and every sentence has a reason.','技術は扉を開けるだけです。何を最初に見せ、どこで切り、どんな言葉を残すか。<strong>その選択が再生数と問い合わせにつながります。</strong>BAO Studio Labsは、一カット、一文にも理由を持って制作します。','Công nghệ chỉ mở cánh cửa. Cho xem gì trước, cắt ở đâu, để lại câu nào — <strong>chính lựa chọn đó dẫn đến lượt xem và liên hệ.</strong> BAO Studio Labs làm mỗi cảnh, mỗi câu đều có lý do.','Nagbubukas lang ng pinto ang teknolohiya. Ano ang unang ipapakita, saan puputulin, anong linya ang iiwan — <strong>ang mga pasyang iyon ang nauuwi sa views at inquiry.</strong> Sa BAO Studio Labs, may dahilan ang bawat cut at pangungusap.'],
'frame.h':['Emotion,<br>held in light.','光で残す<br>感情。','Cảm xúc<br>lưu bằng ánh sáng.','Damdaming<br>iniwan sa liwanag.'],
'frame.p':['Place, lens, the pause just before action. So the screen has a pulse, <strong>every choice has a reason.</strong>','場所、レンズ、アクション直前の静止。画面に鼓動が感じられるように、<strong>すべての選択に理由を持たせます。</strong>','Địa điểm, ống kính, khoảng lặng ngay trước hành động. Để khung hình có nhịp đập, <strong>mọi lựa chọn đều có lý do.</strong>','Lugar, lente, ang paghinto bago ang aksiyon. Para may pintig ang screen, <strong>may dahilan ang bawat pasya.</strong>'],
'ba.tabs':['Choose a genre','ジャンルを選択','Chọn thể loại','Pumili ng genre'],
'ba.tab0':['Viral shorts','バズショート','Shorts viral','Viral shorts'],
'ba.tab1':['Mood reels','エモ系リール','Reels cảm xúc','Mood reels'],
'ba.tab2':['Brand film','ブランドCM','Phim thương hiệu','Brand film'],
'ba.kicker':['Before → After · one photo, transformed','Before → After · 写真1枚の変身','Before → After · biến hóa từ 1 tấm ảnh','Before → After · pagbabago ng 1 larawan'],
'ba.slider':['Before and after comparison: drag sideways or use arrow keys','Before/After比較:左右にドラッグするか矢印キーで操作','So sánh trước và sau: kéo ngang hoặc dùng phím mũi tên','Paghahambing ng before at after: i-drag o gamitin ang arrow key'],
'img.chicken':['Original photo: a plate of chicken','元の写真:チキンの一皿','Ảnh gốc: đĩa gà','Orihinal na larawan: isang platong manok'],
'img.cafe':['Original photo: neon café on a rainy night','元の写真:雨の夜のネオンカフェ','Ảnh gốc: quán cà phê đèn neon trong đêm mưa','Orihinal na larawan: neon café sa maulang gabi'],
'img.serum':['Original photo: matte black serum bottle','元の写真:マットブラックの美容液ボトル','Ảnh gốc: chai serum đen nhám','Orihinal na larawan: matte black na bote ng serum'],
'ba.before':['BEFORE · Original photo','BEFORE · 元の写真','BEFORE · Ảnh gốc','BEFORE · Orihinal na larawan'],
'ba.after':['AFTER · Finished short','AFTER · 完成ショート','AFTER · Video hoàn chỉnh','AFTER · Tapos na short'],
'g0.t':['Viral YouTube Shorts','バズるYouTubeショート','YouTube Shorts viral','Viral na YouTube Shorts'],
'g0.d':['One chicken photo becomes a <strong>live loop with rising steam</strong>. A yellow hook caption and progress bar from the first frame make it a vertical short that holds the scroll.','チキンの写真1枚を<strong>湯気が立ちのぼるループ映像</strong>に。冒頭から黄色いフック字幕と進行バーを重ね、指が止まる縦型ショートに仕上げました。','Một tấm ảnh gà thành <strong>đoạn lặp bốc khói nghi ngút</strong>. Phụ đề hook màu vàng và thanh tiến trình ngay từ khung đầu, thành video dọc giữ chân người xem.','Ang isang larawan ng manok ay naging <strong>live loop na may umaangat na usok</strong>. May dilaw na hook caption at progress bar mula sa unang frame — patayong short na pumipigil sa scroll.'],
'raw.t':['One original photo','元の写真1枚','1 tấm ảnh gốc','1 orihinal na larawan'],
'g0.raw':['A 720×1280 still: only light and composition, no motion or captions.','720×1280の静止画。光と構図だけで、動きも字幕もありません。','Ảnh tĩnh 720×1280: chỉ có ánh sáng và bố cục, không chuyển động, không chữ.','720×1280 na still: ilaw at komposisyon lang, walang galaw o caption.'],
'ai.t':['AI motion','AIで動きを生成','Tạo chuyển động bằng AI','AI motion'],
'g0.ai':['Brings out a natural flow of steam rising over the plate.','皿の上に湯気が立ちのぼる空気の流れを自然に引き出します。','Làm nổi dòng hơi nóng bốc lên tự nhiên trên đĩa.','Natural na daloy ng usok na umaangat sa plato.'],
'g0.cut.t':['Cut edit · Hook caption','カット編集・フック字幕','Dựng · Phụ đề hook','Cut edit · Hook caption'],
'g0.cut':['“Tonight’s snack” hook bar + bold “SO CRISPY” caption + progress bar, 9:16 grade.','「夜食はこれ一択」のフックバー+太字「サクサク最高」+進行バー、9:16グレーディング。','Thanh hook “Ăn khuya món này” + chữ đậm “GIÒN RỤM” + thanh tiến trình, chỉnh màu 9:16.','Hook bar na “Midnight snack goals” + makapal na “ANG LUTONG” + progress bar, 9:16 grade.'],
'ba.hint':['<i></i>Drag to compare · auto sweep resumes on release','<i></i>ドラッグで比較・指を離すと自動スイープ再開','<i></i>Kéo để so sánh · thả tay sẽ tự chạy tiếp','<i></i>I-drag para maghambing · babalik ang auto sweep pagbitaw'],
'g1.t':['Cinematic Instagram Reels','エモいInstagramリール','Instagram Reels điện ảnh','Cinematic na Instagram Reels'],
'g1.d':['One photo of a café on a rainy night becomes a <strong>reel with falling rain and neon reflections</strong>. Airy serif captions carry the mood.','雨の夜のカフェ写真1枚が、<strong>雨筋とネオンの反射が流れるリール</strong>に。余白を残した明朝の字幕で情感を添えます。','Một tấm ảnh quán cà phê đêm mưa thành <strong>reel có mưa rơi và ánh neon phản chiếu</strong>. Phụ đề có chân, nhiều khoảng thở, gợi cảm xúc.','Ang larawan ng café sa maulang gabi ay naging <strong>reel na may bumubuhos na ulan at repleksiyon ng neon</strong>. Maluwag na serif caption ang nagdadala ng damdamin.'],
'g1.raw':['A 720×1280 still: a wet alley and neon, no motion.','720×1280の静止画。濡れた路地とネオンだけで、動きはありません。','Ảnh tĩnh 720×1280: con hẻm ướt và đèn neon, không chuyển động.','720×1280 na still: basang eskinita at neon, walang galaw.'],
'g1.ai':['Adds pouring rain, neon reflections on the wet street and a slow camera breath.','降りしきる雨、濡れた路面のネオン、ゆっくりとしたカメラの呼吸を加えます。','Thêm mưa rơi, ánh neon trên mặt đường ướt và nhịp máy quay chậm rãi.','Bumubuhos na ulan, neon sa basang kalsada, at mabagal na galaw ng camera.'],
'g1.cut.t':['Mood caption · Timer','情感字幕・タイマー','Phụ đề cảm xúc · Đồng hồ','Mood caption · Timer'],
'g1.cut':['Serif caption “A rainy night, one photo, transformed” + 0:04 timer + thin progress line.','明朝字幕「雨の夜、一枚の写真が動き出す」+0:04タイマー+細い進行線。','Phụ đề “Đêm mưa, một tấm ảnh đổi khác” + đồng hồ 0:04 + vạch tiến trình mảnh.','Serif caption na “Gabing maulan, isang larawang nag-iba” + 0:04 timer + manipis na progress line.'],
'g2.t':['Luxury brand film','高級ブランドCM','Phim thương hiệu cao cấp','Luxury brand film'],
'g2.d':['One photo of a matte black serum bottle becomes a <strong>brand film swept by studio light</strong>. A refined tone with only fine lines and editorial type.','マットブラックの美容液ボトル写真1枚が、<strong>スタジオ光がなぞるブランドフィルム</strong>に。細い罫線と雑誌風の文字だけを残した上質なトーンです。','Một tấm ảnh chai serum đen nhám thành <strong>phim thương hiệu với ánh đèn studio lướt qua</strong>. Tông sang trọng chỉ với đường kẻ mảnh và chữ kiểu tạp chí.','Ang larawan ng matte black na serum ay naging <strong>brand film na dinaraanan ng studio light</strong>. Eleganteng tono: manipis na linya at editorial type lang.'],
'g2.raw':['A 720×1280 still: fixed lighting and water drops, no motion.','720×1280の静止画。固定された照明と水滴のみで、動きなし。','Ảnh tĩnh 720×1280: ánh sáng cố định và giọt nước, không chuyển động.','720×1280 na still: nakapirming ilaw at patak ng tubig, walang galaw.'],
'g2.ai':['Studio light grazes the bottle while droplets and water shift subtly.','スタジオの光がボトルを斜めにかすめ、水滴と水面がかすかに揺れます。','Đèn studio lướt chéo qua chai, giọt nước và mặt nước khẽ chuyển động.','Dumadaplis ang studio light sa bote habang bahagyang gumagalaw ang mga patak at tubig.'],
'g2.cut.t':['Brand type · Hairline','ブランド文字・ヘアライン','Chữ thương hiệu · Đường mảnh','Brand type · Hairline'],
'g2.cut':['Right-aligned “NO.03 — SERUM”, “GLOW IN 3 SEC” + hairline progress.','「NO.03 — SERUM」「GLOW IN 3 SEC」の右揃え文字+ヘアライン進行線。','Chữ “NO.03 — SERUM”, “GLOW IN 3 SEC” căn phải + vạch tiến trình mảnh.','Naka-right align na “NO.03 — SERUM”, “GLOW IN 3 SEC” + hairline na progress.'],

'work.h':['Three crafts.<br>One point of view.','3つの制作。<br>ひとつの視点。','Ba dịch vụ.<br>Một góc nhìn.','Tatlong serbisyo.<br>Iisang pananaw.'],
'work.p':['From the first conversation to final delivery, we design the screen around the person at the heart of the story. Made for <strong>brands and creators with something to say.</strong> Tap an item to see its scope.','最初の会話から最終納品まで、物語の中心にいる人を基準に画面を設計します。<strong>伝えたいことがあるブランドとクリエイター</strong>のためにつくります。項目を押すと対応範囲を確認できます。','Từ trao đổi đầu tiên đến bàn giao, chúng tôi thiết kế khung hình quanh con người ở trung tâm câu chuyện. Dành cho <strong>thương hiệu và nhà sáng tạo có điều muốn nói.</strong> Bấm vào từng mục để xem phạm vi.','Mula unang usapan hanggang delivery, dinidisenyo namin ang screen ayon sa taong sentro ng kuwento. Para sa <strong>mga brand at creator na may gustong sabihin.</strong> I-tap ang item para makita ang saklaw.'],
's1.t':['Shorts · Reels editing','ショート・リール編集','Dựng Shorts · Reels','Pag-edit ng Shorts · Reels'],
's1.d':['We pick only the strongest moments from long footage and redesign them for the vertical screen: first-second hook, caption rhythm, loop structure — editing made to be watched to the end.','長い映像から最も強い瞬間だけを選び、縦画面向けに再設計します。冒頭1秒のフック、字幕のリズム、ループ構成まで、最後まで見られる編集を目指します。','Chọn những khoảnh khắc đắt nhất từ video dài và thiết kế lại cho màn hình dọc: hook giây đầu, nhịp phụ đề, cấu trúc lặp — dựng để người xem theo đến cuối.','Pinipili namin ang pinakamalakas na sandali sa mahabang footage at muling dinidisenyo para sa patayong screen: hook sa unang segundo, ritmo ng caption, loop — edit na tinatapos panoorin.'],
's2.t':['Long-form editing','長尺編集','Dựng video dài','Long-form editing'],
's2.d':['Long videos without dull stretches. Captions, sound effects and reaction cuts are timed to land, with chapters and pacing that keep people watching to the end.','長尺でも退屈させない編集。字幕と効果音、リアクションカットのタイミングで要所を際立たせ、章立てと緩急で最後まで見せます。','Video dài mà không nhàm. Canh thời điểm phụ đề, hiệu ứng âm thanh và cảnh phản ứng để tạo điểm nhấn, chia chương và điều tiết nhịp để xem đến cuối.','Mahabang video na hindi nakababagot. Tinitiyempo ang caption, sound effect, at reaction cut, may chapter at tamang bilis para panoorin hanggang dulo.'],
's3.t':['AI photo → video','AI 写真→動画','AI ảnh → video','AI larawan → video'],
's3.d':['We create moving scenes from a single product or portrait photo. You approve the storyboard before rendering, so you never receive something off your intended direction.','商品写真1枚、人物写真1枚から動くシーンをつくります。絵コンテの承認後にレンダリングするため、意図と違う仕上がりを受け取ることはありません。','Tạo cảnh chuyển động từ một tấm ảnh sản phẩm hoặc chân dung. Bạn duyệt storyboard trước khi render nên không lo nhận kết quả lệch hướng.','Gumagawa kami ng gumagalaw na eksena mula sa isang larawan ng produkto o tao. Aaprubahan mo muna ang storyboard bago mag-render, kaya hindi ka makatatanggap ng malayo sa gusto mo.'],
's.note':['We reply with a quote and schedule after confirming the scope of work.','お見積もりと日程は、作業範囲を確認したうえで速やかにご案内します。','Báo giá và lịch sẽ được gửi nhanh sau khi xác nhận phạm vi công việc.','Ibibigay agad ang quote at iskedyul pagkatapos makumpirma ang saklaw.'],
's1.g0':['Cut editing','カット編集','Cắt dựng','Cut editing'],'s1.g1':['Captions · Type','字幕・タイポ','Phụ đề · Kiểu chữ','Caption · Type'],'s1.g2':['Hook design','フック設計','Thiết kế hook','Hook design'],'s1.g3':['9:16 format','9:16規格','Chuẩn 9:16','9:16 format'],
's2.g0':['Captions · SFX','字幕・効果音','Phụ đề · Âm thanh','Caption · SFX'],'s2.g1':['Reaction cuts','リアクションカット','Cảnh phản ứng','Reaction cut'],'s2.g2':['Chapters','章立て','Chia chương','Chapters'],'s2.g3':['Pacing','緩急の調整','Điều tiết nhịp','Pacing'],
's3.g0':['Product video','商品映像','Video sản phẩm','Product video'],'s3.g1':['People · space motion','人物・空間の動き','Chuyển động người · không gian','Galaw ng tao · lugar'],'s3.g2':['Storyboard first','絵コンテ先行承認','Duyệt storyboard trước','Storyboard muna'],'s3.g3':['Ad creatives','広告素材','Tư liệu quảng cáo','Ad materials'],

'fr.h':['The screens<br>we aim for.','目指すのは<br>こんな画面。','Những khung hình<br>chúng tôi hướng tới.','Mga eksenang<br>target namin.'],
'fr.p':['These are <strong>example images</strong> showing the direction of our three services. Concept and output for a real commission are designed anew for each project. Tap to enlarge.','3つの制作の方向性を示す<strong>例(イメージ画像)</strong>です。実際のご依頼では、コンセプトと成果物をプロジェクトごとに新しく設計します。押すと拡大できます。','Đây là <strong>ảnh ví dụ</strong> cho định hướng của ba dịch vụ. Ý tưởng và sản phẩm cho đơn thực tế được thiết kế mới theo từng dự án. Bấm để phóng to.','Ito ay mga <strong>halimbawang larawan</strong> ng direksiyon ng tatlong serbisyo. Bagong dinidisenyo ang konsepto at output ng bawat totoong proyekto. I-tap para palakihin.'],
'ex':['Example','例','Ví dụ','Halimbawa'],
'fr1.cap':['Shorts · Reels editing: composition that reads first on a vertical screen, with fast cuts (Example)','ショート・リール編集:縦画面で真っ先に目に入る構図と速いカット(例)','Dựng Shorts · Reels: bố cục bắt mắt trên màn hình dọc, cắt nhanh (Ví dụ)','Pag-edit ng Shorts · Reels: komposisyong unang napapansin sa patayong screen, mabilis na cut (Halimbawa)'],
'fr1.alt':['Example image: food close-up in a vertical short','例:縦型ショート画面の料理の接写','Ví dụ: cận cảnh món ăn trong video dọc','Halimbawa: close-up ng pagkain sa patayong short'],
'fr2.cap':['Long-form editing: travel and variety-style YouTube that stays lively at length (Example)','長尺編集:旅行・バラエティ系YouTubeのように長くても飽きさせない(例)','Dựng video dài: kiểu YouTube du lịch, giải trí, dài mà không chán (Ví dụ)','Long-form editing: parang travel at variety vlog na hindi nakababagot kahit mahaba (Halimbawa)'],
'fr2.alt':['Example image: travel vlog scene, smiling and walking through a traditional market','例:伝統市場を笑顔で歩く旅行動画の場面','Ví dụ: cảnh vlog du lịch, vừa cười vừa đi dạo chợ truyền thống','Halimbawa: eksena ng travel vlog na masayang naglalakad sa tradisyonal na palengke'],
'fr3.cap':['AI photo → video: from one product photo to a moving scene (Example)','AI 写真→動画:商品写真1枚から動くシーンへ(例)','AI ảnh → video: từ một ảnh sản phẩm thành cảnh chuyển động (Ví dụ)','AI larawan → video: mula isang larawan ng produkto patungong gumagalaw na eksena (Halimbawa)'],
'fr3.alt':['Example image: iced coffee on a café table brought to life','例:カフェのテーブルのアイスコーヒー写真が動き出すイメージ','Ví dụ: ảnh cà phê đá trên bàn trở nên sống động','Halimbawa: larawan ng iced coffee sa mesa na nagkakabuhay'],

'pr.h':['No rendering<br><span class="blue">before approval.</span>','承認前には<br><span class="blue">レンダリングしません。</span>','Chưa duyệt<br><span class="blue">thì chưa render.</span>','Walang render<br><span class="blue">hangga’t walang approval.</span>'],
'pr.p':['We don’t produce anything before the direction is settled. You see the storyboard first, and production follows <strong>the approved design exactly.</strong>','方向性が固まる前に成果物をつくることはありません。まず絵コンテをお見せし、<strong>承認された設計のまま</strong>制作に入ります。','Chúng tôi không làm sản phẩm khi hướng đi chưa chốt. Bạn xem storyboard trước, rồi sản xuất <strong>đúng theo thiết kế đã duyệt.</strong>','Hindi kami gumagawa hangga’t hindi tiyak ang direksiyon. Storyboard muna, saka produksiyon <strong>ayon mismo sa inaprubahang disenyo.</strong>'],
'st1.t':['Planning','企画','Lên ý tưởng','Pagpaplano'],
'st1.p':['First we settle the goal, the audience and the one thing to show. References and tone are aligned here too.','目的とターゲット、見せる核心を一つ決めます。参考作品とトーンもこの段階で合わせます。','Xác định mục tiêu, đối tượng và một điểm cốt lõi cần thể hiện. Tham khảo và tông màu cũng thống nhất ở bước này.','Una ang layunin, target audience, at iisang pangunahing ipapakita. Dito rin pinagtutugma ang reference at tono.'],
'st2.t':['Storyboard approval','絵コンテ承認','Duyệt storyboard','Pag-apruba ng storyboard'],
'st2.p':['You check the cuts and copy on a storyboard. No production or rendering starts before approval.','カット構成と文言を絵コンテで確認します。承認前に制作・レンダリングは始めません。','Kiểm tra bố cục cảnh và lời thoại trên storyboard. Chưa duyệt thì chưa sản xuất hay render.','Titingnan ang mga cut at teksto sa storyboard. Walang produksiyon o render bago maaprubahan.'],
'st3.t':['Production','制作','Sản xuất','Produksiyon'],
'st3.p':['We edit and generate from the approved storyboard, sharing progress at each stage.','承認された絵コンテをもとに編集・生成します。途中経過は段階ごとに共有します。','Dựng và tạo hình theo storyboard đã duyệt, chia sẻ tiến độ ở từng bước.','Pag-edit at pag-generate ayon sa aprubadong storyboard, may update sa bawat yugto.'],
'st4.t':['Delivery','納品','Bàn giao','Delivery'],
'st4.p':['Final files are delivered to your channel’s specs. The revision scope is agreed before we start.','チャンネルの規格に合わせた最終ファイルでお渡しします。修正の範囲は着手前に合意します。','Giao tệp hoàn chỉnh theo chuẩn kênh của bạn. Phạm vi chỉnh sửa được thống nhất trước khi làm.','Final file na ayon sa specs ng channel mo. Napagkakasunduan ang saklaw ng revision bago magsimula.'],
'ct.h':['What should<br><span class="blue">we show?</span>','何を<br><span class="blue">見せましょうか?</span>','Bạn muốn<br><span class="blue">cho xem gì?</span>','Ano ang<br><span class="blue">ipapakita natin?</span>'],
'ct.p':['If there’s a scene you want to make, start by telling us what you want people to feel. That’s where we begin.','つくりたいシーンがあれば、見る人に何を感じてほしいかから聞かせてください。そこから始めます。','Nếu có cảnh bạn muốn tạo, hãy kể trước bạn muốn người xem cảm thấy gì. Chúng ta bắt đầu từ đó.','Kung may eksena kang gustong gawin, sabihin muna kung ano ang gusto mong maramdaman ng manonood. Doon tayo magsisimula.'],
'ct.kmong':['Inquire on Kmong →','Kmong(クモン)で相談する →','Liên hệ qua Kmong →','Magtanong sa Kmong →'],
'ct.mail':['Inquire by email','メールで相談する','Liên hệ qua email','Magtanong sa email'],
'ct.alias':['On Kmong we go by ‘바오크리에이티브’ (BAO Creative).','Kmongでは「바오크리에이티브」(BAO Creative)として活動しています。','Trên Kmong, chúng tôi hoạt động với tên ‘바오크리에이티브’ (BAO Creative).','Sa Kmong, ‘바오크리에이티브’ (BAO Creative) ang gamit naming pangalan.'],
'iq.h':['Draft your message','問い合わせ文をすぐ作成','Soạn nhanh tin hỏi','Gumawa agad ng mensahe'],
'iq.p':['Pick a service and a message is drafted. Copy it and paste it into Kmong chat.','作業の種類を選ぶと文面ができます。コピーしてKmongのメッセージに貼り付けてください。','Chọn loại việc để tạo tin nhắn. Sao chép rồi dán vào tin nhắn Kmong.','Pumili ng uri ng gawa para mabuo ang mensahe. Kopyahin at i-paste sa Kmong chat.'],
'iq.area':['Inquiry message','問い合わせ文','Nội dung tin hỏi','Mensahe ng inquiry'],
'iq.copy':['Copy message','文面をコピー','Sao chép','Kopyahin'],
'iq.open':['Open Kmong after copying →','コピー後にKmongを開く →','Sao chép xong, mở Kmong →','Buksan ang Kmong →'],
'msg.hello':['Hello, I have an inquiry for BAO Studio Labs.','はじめまして。BAO Studio Labsに相談があります。','Xin chào, tôi muốn hỏi BAO Studio Labs.','Hello, may itatanong ako sa BAO Studio Labs.'],
'msg.type':['· Type of work: ','・作業の種類:','· Loại việc: ','· Uri ng gawa: '],
'msg.want':['· What I want to make: ','・つくりたいもの:','· Muốn làm: ','· Gustong gawin: '],
'msg.have':['· Materials I have (photos/videos/links): ','・手元の素材(写真/動画/リンク):','· Tư liệu đang có (ảnh/video/link): ','· Mayroon akong materyales (larawan/video/link): '],
'msg.when':['· Preferred schedule: ','・希望スケジュール:','· Lịch mong muốn: ','· Gustong iskedyul: '],
'msg.end':['I’d like to review the storyboard before we proceed.','まず絵コンテを確認してから進めたいです。','Tôi muốn xem storyboard trước khi tiến hành.','Gusto kong makita muna ang storyboard bago magpatuloy.'],
'copy.ok':['Copied. Paste it into Kmong chat.','コピーしました。Kmongのメッセージに貼り付けてください。','Đã sao chép. Hãy dán vào tin nhắn Kmong.','Nakopya na. I-paste sa Kmong chat.'],
'copy.manual':['Text selected. Please copy it manually.','文面を選択しました。手動でコピーしてください。','Đã chọn nội dung. Vui lòng tự sao chép.','Naka-select na ang teksto. Paki-copy nang manu-mano.'],
'ft.mid':['Short-form · Long-form · AI Video — example images are concepts only','Short-form · Long-form · AI Video — 例の画像はコンセプト用です','Short-form · Long-form · AI Video — ảnh ví dụ chỉ mang tính ý tưởng','Short-form · Long-form · AI Video — konsepto lang ang mga halimbawang larawan'],
'lb.label':['Enlarged image','画像を拡大表示','Xem ảnh lớn','Pinalaking larawan'],
'lb.close':['Close','閉じる','Đóng','Isara']
};

var lang='ko', orig=new WeakMap(), titleKo=document.title;

function t(key){return lang==='ko'?KO[key]:T[key][LANGS.indexOf(lang)-1];}

/* key -> translated value, or the element's own Korean original */
function pick(el,slot,key,read){
  var o=orig.get(el); if(!o){o={};orig.set(el,o);}
  if(!(slot in o)) o[slot]=read();
  return lang==='ko'?o[slot]:T[key][LANGS.indexOf(lang)-1];
}

function apply(root){
  root=root||document;
  root.querySelectorAll('[data-i18n]').forEach(function(el){
    var v=pick(el,'html',el.getAttribute('data-i18n'),function(){return el.innerHTML;});
    el.innerHTML=v;
    if(el.hasAttribute('data-text')) el.setAttribute('data-text',v);
  });
  root.querySelectorAll('[data-i18n-attr]').forEach(function(el){
    el.getAttribute('data-i18n-attr').split(';').forEach(function(pair){
      var p=pair.split(':');
      el.setAttribute(p[0],pick(el,p[0],p[1],function(){return el.getAttribute(p[0]);}));
    });
  });
  root.querySelectorAll('[data-i18n-img]').forEach(function(img){
    var n=img.getAttribute('data-i18n-img');
    var src='assets/'+n+'-'+(IMAGES[n].indexOf(lang)>-1?lang:'ko')+'.webp';
    if(img.getAttribute('src')!==src) img.src=src;
  });
}

function set(next){
  lang=next;
  document.documentElement.lang=next;
  document.title=next==='ko'?titleKo:t('meta.title');
  apply();
  var sel=document.getElementById('langSel');
  sel.value=next;
  document.getElementById('langName').textContent=sel.options[sel.selectedIndex].text;
  document.getElementById('langCode').textContent=next.toUpperCase();
  document.dispatchEvent(new Event('langchange'));
}

var picked=false, BY_COUNTRY={KR:'ko',JP:'ja',VN:'vi',PH:'tl'};

function saved(){
  try{var s=localStorage.getItem('bao-lang'); if(LANGS.indexOf(s)>-1) return s;}catch(e){}
  return null;
}

/* 접속 국가는 화면을 먼저 그린 뒤 반영한다. 늦은 응답은 버리고, 자동 선택은 저장하지 않는다. */
function byCountry(){
  if(saved()||!window.fetch) return;
  var from=Date.now();
  fetch('https://app.baostudio.work/api/geo',{cache:'no-store'})
    .then(function(r){return r.json();})
    .then(function(d){
      var next=BY_COUNTRY[d.country];
      if(next&&next!==lang&&!picked&&Date.now()-from<1500) set(next);
    })
    .catch(function(){});
}

function detect(){
  var s=saved(); if(s) return s;
  var prefs=navigator.languages||[navigator.language||''];
  for(var i=0;i<prefs.length;i++){
    var c=String(prefs[i]).toLowerCase().split('-')[0];
    if(c==='fil') c='tl';
    if(LANGS.indexOf(c)>-1) return c;
  }
  return 'ko';
}

window.I18N={
  t:t, apply:apply,
  init:function(){
    document.getElementById('langSel').addEventListener('change',function(){
      picked=true;
      try{localStorage.setItem('bao-lang',this.value);}catch(e){}
      set(this.value);
    });
    set(detect());
    byCountry();
  }
};
})();
