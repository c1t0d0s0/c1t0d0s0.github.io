/* ==========================================================================
   THE LEARNING ZOO - pictures for 「今日は 何に なる？」 (assets/study/nani.js)
   Each picture is 16 x 16 blocks, one character per block (see COLORS; '.' = background).
   A row written with only 8 characters is the left half: it is mirrored to make 16.
   To add a picture, add { name, grid } anywhere in ART (the order of the days is
   shuffled by year, so adding one changes which picture comes on which day).
   ========================================================================== */

export const COLORS = {
  K: '#2C2A27', // くろ
  W: '#FFFFFF', // しろ
  R: '#D94E3B', // あか
  r: '#A8352A', // こいあか（かげ）
  P: '#F472B6', // ピンク
  p: '#F9C6D6', // うすいピンク
  O: '#F08A24', // オレンジ
  o: '#C4621A', // こいオレンジ（かげ）
  Y: '#F59E0B', // こがねいろ
  y: '#FBD34D', // きいろ
  G: '#2E9E5B', // みどり
  g: '#8BCB5A', // きみどり
  L: '#56B4E9', // みずいろ
  B: '#2B5B84', // あお
  V: '#8E5CC2', // むらさき
  v: '#B48AE0', // うすむらさき
  u: '#5E3A8C', // こいむらさき（かげ）
  N: '#8D5B4C', // ちゃいろ
  n: '#D9A066', // うすちゃ
  A: '#9AA0A6', // はいいろ
  a: '#D5D8DC', // うすいはいいろ
};

const RAW = [
  /* ---------- どうぶつ ---------- */
  { name: 'ネコ', grid: [
    '..KK........KK..', '.KPKK......KKPK.', '.KPPKKKKKKKKPPK.', '.KPPYYYYYYYYPPK.',
    '.KKYYYYYYYYYYKK.', 'KYYYYYYYYYYYYYYK', 'KYYKKYYYYYYKKYYK', 'KYYKKYYYYYYKKYYK',
    'KYYYYYYPPYYYYYYK', 'KYYPPYYYYYYPPYYK', '.KYYYYKKKKYYYYK.', '..KKYYYYYYYYKK..',
    '....KKKKKKKK....', '...KYYYYYYYYK...', '...KYYKYYKYYK...', '....KK.KK.KK....'] },
  { name: 'ペンギン', grid: [
    '.....BBBBBB.....', '....BBBBBBBB....', '...BBBBBBBBBB...', '...BBWWBBWWBB...',
    '...BBKWBBKWBB...', '...BBBBYYBBBB...', '....BBYYYYBB....', '..BBBBWWWWBBBB..',
    '.BBBBWWWWWWBBBB.', 'BBBBWWWWWWWWBBBB', 'BBBBWWWWWWWWBBBB', 'BB.BWWWWWWWWB.BB',
    '...BWWWWWWWWB...', '....BBBBBBBB....', '...YYY....YYY...', '..YYYY....YYYY..'] },
  { name: 'イヌ', grid: [
    '........', '.NNN....', 'NNNNnnnn', 'NNNnnnnn', 'NNnnnnnn', 'NNnnKnnn', 'NNnnKnnn', 'NNnnnnnn',
    '.NnnnnWW', '..nnnWWK', '..nnnWWW', '...nnnWP', '....nnnn', '........', '........', '........'] },
  { name: 'クマ', grid: [
    '........', '.NNN....', 'NnnNNNNN', 'NnNNNNNN', '.NNNNNNN', '.NNNNNNN', 'NNNNNNNN', 'NNNKNNNN',
    'NNNKNNNN', 'NNNNNnnn', 'NNNNnnKK', '.NNNnnnn', '.NNNNnnn', '..NNNNNN', '....NNNN', '........'] },
  { name: 'シロクマ', grid: [
    '........', '.WWW....', 'WaaWWWWW', 'WaWWWWWW', '.WWWWWWW', '.WWWWWWW', 'WWWWWWWW', 'WWWKWWWW',
    'WWWKWWWW', 'WWWWWaaa', 'WWWWaaKK', '.WWWaaaa', '.WWWWaaa', '..WWWWWW', '....WWWW', '........'] },
  { name: 'パンダ', grid: [
    '........', '.KKK....', 'KKKKWWWW', 'KKWWWWWW', '.WWWWWWW', '.WWWWWWW', 'WWKKKWWW', 'WKKWKWWW',
    'WKKKKWWW', 'WWKKWWWW', 'WWWWWWKK', '.WWWWWWK', '.WWWWWWW', '..WWWWWW', '....WWWW', '........'] },
  { name: 'ブタ', grid: [
    '........', '.PP.....', '.PPP.ppp', '..PPpppp', '.ppppppp', '.ppppppp', 'pppppppp', 'pppKpppp',
    'pppppppp', 'pppppPPP', 'pppppPKP', '.ppppPPP', '.ppppppp', '..pppppp', '....pppp', '........'] },
  { name: 'カエル', grid: [
    '........', '.GGG....', 'GWWWG...', 'GWKWGGGG', 'GWWWGGGG', 'GGGGGGGG', 'GGGGGGGG', 'GGGGGGGG',
    'GPGGGGGG', 'GGKGGGGG', 'GGGKKKKK', '.GGGGGGG', '..GGGGGG', '..GGGGGG', '.GGG..GG', '........'] },
  { name: 'ヒヨコ', grid: [
    '........', '......y.', '....yyyy', '...yyyyy', '..yyyyyy', '..yKyyyy', '..yyyyOO', '..yyyyyO',
    '.yyyyyyy', 'yyyyyyyy', 'yyyyyyyy', 'yyyyyyyy', '.yyyyyyy', '..yyyyyy', '.....OO.', '........'] },
  { name: 'ウサギ', grid: [
    '..WW....', '.WpW....', '.WpW....', '.WpW....', '.WWWWWWW', '.WWWWWWW', 'WWWWWWWW', 'WWWKWWWW',
    'WWWKWWWW', 'WpWWWWWW', 'WWWWWWWP', '.WWWWWWK', '.WWWWWWW', '..WWWWWW', '....WWWW', '........'] },
  { name: 'ネズミ', grid: [
    '........', 'AAA.....', 'AppA....', 'AppAAAAA', '.AAAAAAA', '..AAAAAA', '.AAAAAAA', '.AAKAAAA',
    '.AAAAAAA', '..AAAAAA', '...AAAAP', '....AAAA', '.....AAA', '........', '........', '........'] },
  { name: 'サル', grid: [
    '........', '....NNNN', '..NNNNNN', '.NNNNNNN', '.NNnnnNN', 'nNnnnnnn', 'nNnKnnnn', 'nNnnnnnn',
    '.Nnnnnnn', '.NNnnnnn', '..Nnnnnn', '..NnnKKK', '...Nnnnn', '....NNNN', '........', '........'] },
  { name: 'ゾウ', grid: [
    '........', '........', '....AAAA', 'AA.AAAAA', 'AAAAAAAA', 'AAAAAAAA', 'AaaAKAAA', 'AaaAAAAA',
    'AaaAAAAA', 'AAAAAAAA', '.AA...AA', '......AA', '......AA', '......AA', '........', '........'] },
  { name: 'ライオン', grid: [
    '..OO.OOO', '.OOOOOOO', 'OOOOOOOO', 'OOOyyyyy', 'OOyyyyyy', 'OOyKyyyy', 'OOyKyyyy', 'OOyyyyyy',
    'OOyyyyyN', 'OOyyyyyK', 'OOOyyyyy', 'OOOOyyyy', '.OOOOOOO', '..OOOOOO', '....OOOO', '........'] },
  { name: 'キツネ', grid: [
    '.O......', '.OO.....', '.OKO....', '.OOOO...', '.OOOOOOO', 'OOOOOOOO', 'OOOKOOOO', 'OOOOOOOO',
    'WWOOOOOO', '.WWWOOOO', '..WWWOOO', '...WWWOO', '....WWWK', '......WW', '........', '........'] },
  { name: 'コアラ', grid: [
    '........', 'AAA.....', 'AWWA....', 'AWWAAAAA', 'AAAAAAAA', '.AAAAAAA', '.AAKAAAA', '.AAAAAKK',
    '.AAAAKKK', '.AAAAKKK', '.AAAAAKK', '..AAAAAA', '...AAAAA', '.....AAA', '........', '........'] },
  { name: 'フクロウ', grid: [
    '........', '.N......', '.NNNNNNN', 'NNWWWNNN', 'NWWWWWNN', 'NWWKKWNN', 'NWWKKWNN', 'NNWWWNNO',
    'NNNnnnnn', 'NNnnNnnn', 'NNnnnnNn', 'NNnnNnnn', '.NNnnnnn', '..NNNNNN', '.....OO.', '........'] },
  { name: 'ヒツジ', grid: [
    '........', '...WW.WW', '..WWWWWW', '.WWWWWWW', 'NNWWnnnn', 'NNnnnnnn', '..nnKnnn', '..nnnnnn',
    '...nnnnn', '...nnnnP', '....nnnn', '.....nnn', '........', '........', '........', '........'] },
  { name: 'ウシ', grid: [
    'y.......', '.y......', '.yyWWWWW', '..WWKKWW', 'NNWWWWWW', '..WKWWWW', '..WWWWWW', '..WWWWWW',
    '..pppppp', '..ppKppp', '..pppppp', '...ppppp', '........', '........', '........', '........'] },
  { name: 'タコ', grid: [
    '........', '....RRRR', '..RRRRRR', '.RRRRRRR', '.RRRRRRR', 'RRRRRRRR', 'RRWWRRRR', 'RRWKRRRR',
    'RRRRRRRR', '.RRRRRRR', 'RRRRRRRR', 'RR.RR.RR', 'R..R..R.', 'RR.RR.R.', '........', '........'] },
  { name: 'カニ', grid: [
    '........', '.RR.....', 'R..R....', 'RRRR....', '.RR..K..', '..R..R..', '..RRRRRR', '.RRRRRRR',
    'RRRRRRRR', 'RRRRRRRR', '.RRRRRRR', 'R.RRRRRR', 'R..R.R..', '...R.R..', '........', '........'] },
  { name: 'サカナ', grid: [
    '................', '................', '................', '......LLLL......',
    '....LLLLLLLL...L', '..LLLLLLLLLLL.LL', '.LLWKLLLBLLLLLLL', 'LLLWWLLBLLLLLLL.',
    'LLLLLLLBLLLLLLL.', '.LLLLLLLBLLLLLLL', '..LLLLLLLLLLL.LL', '....LLLLLLLL...L',
    '......LLLL......', '................', '................', '................'] },
  { name: 'クジラ', grid: [
    '...L..L.........', '....LLL.........', '.....L..........', '................',
    '..BBBBBBB.......', '.BBBBBBBBBB.....', 'BBBBBBBBBBBB...B', 'BBKBBBBBBBBBB.BB',
    'BBBBBBBBBBBBBBB.', 'WWWWWBBBBBBBBB..', '.WWWWWWBBBBBB...', '..WWWWWWWBB.....',
    '................', '................', '................', '................'] },
  { name: 'カメ', grid: [
    '................', '................', '................', '................',
    '.....GGGGG......', '...GGgGGgGGG....', '..GGgggGgggGG...', '.GGGGgGGGgGGGnn.',
    '.GGGGGGGGGGGGnKn', '.NNNNNNNNNNNNnnn', '..nn......nn....', '................',
    '................', '................', '................', '................'] },
  { name: 'テントウムシ', grid: [
    '........', '.....K..', '......K.', '.....KKK', '...KKKKK', '..RRRRRK', '.RRKKRRK', '.RRKKRRK',
    'RRRRRRRK', 'RKKRRRRK', 'RKKRRRRK', 'RRRRKKRK', '.RRRKKRK', '.RRRRRRK', '...RRRRK', '........'] },
  { name: 'チョウ', grid: [
    '.....K..', '......K.', 'VVVV...K', 'VyyVV..K', 'VyyVVV.K', 'VVVVVVVK', '.VVVVVVK', '..VVVVVK',
    '..PPPPPK', '.PPyPPPK', '.PPPPP.K', '..PPP..K', '........', '........', '........', '........'] },
  { name: 'ハチ', grid: [
    '.....K..', '......K.', '.LL...KK', 'LLLL.KKK', 'LLLLLKKK', '.LLLyyyy', '..yyyyyy', '..KKKKKK',
    '.yyyyyyy', '.KKKKKKK', '.yyyyyyy', '..KKKKKK', '...yyyyy', '.....yyy', '.......K', '........'] },
  { name: 'カタツムリ', grid: [
    '................', '................', '................', '.......OOOO.....',
    '.....OOOOOOOO...', '....OONNNNNOOO..', '....ONOOOONNOO..', 'K..KONONNOONOO..',
    '.K.KONONOONOOO..', '..nnONOONNOOOO..', '.nnnnOOOOOOOOnn.', 'nnnnnnnnnnnnnnnn',
    '.nnnnnnnnnnnnnn.', '................', '................', '................'] },
  { name: 'イカ', grid: [
    '......WW', '.....WWW', '...WWWWW', '..WWWWWW', 'WWWWWWWW', '..WWWWWW', '...WWWWW', '...WKWWW',
    '...WWWWW', '...WWWWW', '...WW.WW', '..W..W.W', '..W..W.W', '.W...W..', '........', '........'] },

  /* ---------- たべもの ---------- */
  { name: 'リンゴ', grid: [
    '........NN......', '.......NN.GGG...', '.......N.GGGGG..', '....RRRR.GGGG...',
    '..RRRRRRRRRRRR..', '.RRRRWWRRRRRRRR.', '.RRRWWRRRRRRRRR.', 'RRRRRRRRRRRRRRRR',
    'RRRRRRRRRRRRRRRR', 'RRRRRRRRRRRRRRRR', 'RRRRRRRRRRRRRRRR', '.RRRRRRRRRRRRRR.',
    '.RRRRRRRRRRRRRR.', '..RRRRRRRRRRRR..', '...RRRR..RRRR...', '................'] },
  { name: 'ハンバーガー', grid: [
    '................', '....YYYYYYYY....', '..YYYYYYYYYYYY..', '.YYYWYYYYYWYYYY.',
    '.YYYYYYYYYYYYYY.', 'YYYYYYYYYYYYYYYY', 'GGGGGGGGGGGGGGGG', '.GGRRRRRRRRRRGG.',
    'RRRRRRRRRRRRRRRR', 'YYYYYYYYYYYYYYYY', 'NNNNNNNNNNNNNNNN', 'NNNNNNNNNNNNNNNN',
    '.YYYYYYYYYYYYYY.', '..YYYYYYYYYYYY..', '....YYYYYYYY....', '................'] },
  { name: 'イチゴ', grid: [
    '........', '....G.GG', '...GGGGG', '..RRRGGG', '.RRRRRRR', '.RyRRRyR', 'RRRRRRRR', 'RRyRRRRy',
    '.RRRRyRR', '.RyRRRRR', '..RRRyRR', '..RRRRRR', '...RyRRR', '....RRRR', '......RR', '........'] },
  { name: 'バナナ', grid: [
    '................', '................', '............NN..', '...........yyN..',
    '..........yyy...', '.........yyyy...', '........yyyyY...', '.......yyyyY....',
    '......yyyyY.....', '....yyyyyY......', '.yyyyyyYY.......', 'NyyyyYY.........',
    '.YYYY...........', '................', '................', '................'] },
  { name: 'ブドウ', grid: [
    '.......N.Gg.....', '.......NGgG.....', '.......N.GGG....', 'vVV.vVV.vVV.vVV.',
    'VVu.VVu.VVu.VVu.', 'Vuu.Vuu.Vuu.Vuu.', '..vVV.vVV.vVV...', '..VVu.VVu.VVu...',
    '..Vuu.Vuu.Vuu...', '....vVV.vVV.....', '....VVu.VVu.....', '....Vuu.Vuu.....',
    '......vVV.......', '......VVu.......', '......Vuu.......', '................'] },
  { name: 'スイカ', grid: [
    '........', '........', '........', '........', 'RRRRRRRR', 'RRRKRRRR', 'WRRRRRKR', 'GWRRRRRR',
    '.GWRRKRR', '.GWWRRRR', '..GWWRRR', '...GWWWW', '....GGGG', '........', '........', '........'] },
  { name: 'ミカン', grid: [
    '........', '.....GGN', '....OOOO', '..OOOOOO', '.OOWOOOO', '.OWOOOOO', 'OOOOOOOO', 'OOOOOOOO',
    'OOOOOOOO', 'OOOOOOOO', 'OOOOOOOO', '.OOOOOOO', '.OOOOOOO', '..OOOOOO', '....OOOO', '........'] },
  { name: 'サクランボ', grid: [
    '......GN', '......N.', '.....N..', '....N...', '...N....', '..N.....', '.RRRR...', 'RRWRRR..',
    'RWRRRR..', 'RRRRRR..', 'RRRRRR..', '.RRRR...', '........', '........', '........', '........'] },
  { name: 'おにぎり', grid: [
    '........', '.......W', '......WW', '.....WWW', '....WWWW', '....WWWW', '...WWWWW', '...WWWWW',
    '..WWWWWW', '..WWWKKK', '.WWWWKKK', '.WWWWKKK', 'WWWWWKKK', 'WWWWWKKK', '.WWWWKKK', '........'] },
  { name: 'ケーキ', grid: [
    '........', '.......G', '......RR', '.....RRR', '..WWWWWW', '.WWWWWWW', 'WWWWWWWW', 'yyyyyyyy',
    'yyyyyyyy', 'WWWWWWWW', 'WRRWRRWR', 'yyyyyyyy', 'yyyyyyyy', 'WWWWWWWW', 'AAAAAAAA', '........'] },
  { name: 'ソフトクリーム', grid: [
    '.......W', '......WW', '.....WWW', '....WWWW', '...WWWWW', '..WWWWWW', '.WWWWWWW', '..WWWWWW',
    '..nnnnnn', '...nnNnn', '...nNnnn', '....nnNn', '....nnnn', '.....nnn', '......nn', '.......n'] },
  { name: 'ドーナツ', grid: [
    '......NNNN......', '....NNnnnnNN....', '..NNPPPPPPPPNN..', '..NPPyPPPWPPPN..',
    '.NnPPPLNNPPPgnN.', '.NnWPPN..NPPPnN.', 'NnnPPN....NPLnnN', 'NnPyPN....NPPPnN',
    'NPPPPN....NPPyPN', '.NPPPN....NPPPN.', '.NPPLPNNNNPWPPN.', '.NnPPPPPPPPPPnN.',
    '..NnnPPyPLPnnN..', '...NNnPPPPnNN...', '.....NNNNNN.....', '................'] },
  { name: 'プリン', grid: [
    '........N.......', '.......RR.......', '......WRrW......', '.....NNNNNN.....',
    '....NnnNNNNN....', '....NNNNNNNN....', '....yNNyyyNY....', '...yWyNyyyyYY...',
    '...yWyyyyyyyY...', '...yyyyyyyyyY...', '..yWyyyyyyyyYY..', '..yyyyyyyyyyYY..',
    '..YYYYYYYYYYYY..', '.WWWWWWWWWWWWWW.', '..aaaaaaaaaaaa..', '................'] },
  { name: 'ピザ', grid: [
    '......NNNN......', '....NNnnnnNN....', '...NnyyyyyynN...', '..NnyryGyyyynN..',
    '.NnyRRryyyRRynN.', '.NyyRRyyyrRRyyN.', 'NnyyyyyyyyryyynN', 'NnyyyyyyyyyyGynN',
    'NnyyyGyyyyyyyynN', 'NnyrryyyyyyryynN', '.NyRRryyGyRRryN.', '.NnrryyrryRRynN.',
    '..NnyyyRRyyynN..', '...NnyyRRyynN...', '....NNnnnnNN....', '......NNNN......'] },
  { name: 'キノコ', grid: [
    '................', '.....rrrrrr.....', '...rrRRRRRRrr...', '..rRRWWRRRRRRr..',
    '.rRRWWWRRRWWRRr.', '.rRRRWWRRRRWWRr.', 'rRWWRRRRRRRRRRRr', 'rRWWRRRWWRRRRRRr',
    'rRRRRRRWWRRRRRRr', '.rrrrrrrrrrrrrr.', '.....aWWWWa.....', '.....aWWWWa.....',
    '....aWWWWWWa....', '....aWWWWWWa....', '.....aaaaaa.....', '................'] },
  { name: 'ニンジン', grid: [
    '............G...', '..........G.gGG.', '...........GGg.G', '.........o..GGg.',
    '........oOo..GG.', '........oOOo..GG', '.......oOOOOo...', '......oOOOOOOo..',
    '......oOOoOoo...', '.....oOOOOo.....', '.....oOooo......', '....oOOo........',
    '...oOoo.........', '...oo...........', '..oo............', '................'] },
  { name: 'トマト', grid: [
    '........', '.......G', '....G.GG', '..RRRRGG', '.RRRRRRR', 'RRWRRRRR', 'RWRRRRRR', 'RRRRRRRR',
    'RRRRRRRR', 'RRRRRRRR', 'RRRRRRRR', '.RRRRRRR', '..RRRRRR', '....RRRR', '........', '........'] },
  { name: 'パイナップル', grid: [
    '.....G..G..G....', '......GgGgG.....', '...G..GgGGG..G..', '....GGgGGgGGG...',
    '......GGGG......', '.......oo.......', '.....ooOyoo.....', '....oyOyOyOo....',
    '....oOyyyOyo....', '...oOyOyOyOyo...', '...oyyyOyyyOo...', '...oOyOyOyOyo...',
    '...oyOyyyOyyo...', '....oyOyOyOo....', '....ooyOyyoo....', '......oooo......'] },
  { name: 'マンボウ', grid: [
    '........BBB.....', '........BAAB....', '.......BAAAB....', '....BBBAAAAB....',
    '...BAAAAAAAAAB..', '..BAAAAAAAAAAaB.', '.BaWKaaaaaaaaaaB', '.BaaaaaaaaaaaaB.',
    'BKaaaaaAAaaaaaaB', '.BaaaaaAaaaaaaB.', '.BaWWWWWWWWaaaaB', '..BWWWWWWWWWaaB.',
    '...BWWWWWWWWAB..', '....BBBAAAAB....', '........BAAB....', '........BBB.....'] },
  { name: 'めだまやき', grid: [
    '................', '................', '......aaaa......', '....aaWWWWaa....',
    '...aWWWWWWWWa...', '..aWWWWWWWWWWaa.', '.aWWWWyyyyWWWWa.', '.aWWWyWyyyYWWWa.',
    'aWWWWyyyyyYWWWWa', 'aWWWWyyyyYYWWWa.', '.aWWWWYYYYWWWa..', '.aWWWWWWWWWWWa..',
    '..aWWWWWWWWWa...', '...aaWWWWWaa....', '.....aaaaa......', '................'] },

  /* ---------- のりもの ---------- */
  { name: 'ロケット', grid: [
    '.......RR.......', '......RRRR......', '.....RRRRRR.....', '.....WWWWWW.....',
    '....WWWWWWWW....', '....WWLLLLWW....', '....WLLWWLLW....', '....WWLLLLWW....',
    '....WWWWWWWW....', '...RWWWWWWWWR...', '..RRWWWWWWWWRR..', '.RRRWWWWWWWWRRR.',
    'RRRR.WWWWWW.RRRR', 'RR...KKKKKK...RR', '......YYYY......', '.......RR.......'] },
  { name: 'くるま', grid: [
    '................', '................', '................', '................',
    '....RRRRRRR.....', '...RLLLRLLLLR...', '..RRLLLRLLLLRR..', 'RRRRRRRRRRRRRRRR',
    'YRRRRRRRRRRRRRRR', 'RRRRRRRRRRRRRRRR', 'RRKKKRRRRRRKKKRR', '.KKaKK....KKaKK.',
    '..KKK......KKK..', '................', '................', '................'] },
  { name: 'バス', grid: [
    '................', '................', '................', '.yyyyyyyyyyyyyy.',
    'yyyyyyyyyyyyyyyy', 'yLLyLLyLLyLLyLLy', 'yLLyLLyLLyLLyLLy', 'yyyyyyyyyyyyyyyy',
    'yGGGGGGGGGGGGGGy', 'yyyyyyyyyyyyyyyy', 'yyKKKyyyyyyKKKyy', '.KKaKK....KKaKK.',
    '..KKK......KKK..', '................', '................', '................'] },
  { name: 'しんかんせん', grid: [
    '................', '................', '................', '................',
    '................', '.......WWWWWWWWW', '....WWWWWWWWWWWW', '..WWLLLWLLWLLWLL',
    '.WWWWWWWWWWWWWWW', 'WWWWWWWWWWWWWWWW', 'BBBBBBBBBBBBBBBB', '.WWWWWWWWWWWWWWW',
    '...KK....KK....K', 'AAAAAAAAAAAAAAAA', '................', '................'] },
  { name: 'ひこうき', grid: [
    '.......B', '.......W', '.......W', '.......W', '......WW', '....WWWW', '.WWWWWWW', 'WWWWWWWW',
    'BB.....W', '.......W', '.......W', '.....WWW', '....BWWW', '.......W', '........', '........'] },
  { name: 'ヨット', grid: [
    '................', '.......K........', '......WK........', '.....WWK........',
    '....WWWKR.......', '...WWWWKRR......', '..WWWWWKRRR.....', '.WWWWWWKRRRR....',
    'WWWWWWWKRRRRR...', '.......K........', 'NNNNNNNNNNNNNNNN', '.NNNNNNNNNNNNNN.',
    '..NNNNNNNNNNNN..', 'LLLLLLLLLLLLLLLL', 'LLLLLLLLLLLLLLLL', '................'] },
  { name: 'ユーフォー', grid: [
    '................', '................', '................', '................',
    '......LLLL......', '.....LWLLLL.....', '....LWLLLLLL....', '....LLLLLLLL....',
    '..aaaaaaaaaaaa..', '.aWaaaaaaaaaaaA.', 'AAyAAAyAAAyAAAyA', '.AAAAAAAAAAAAAA.',
    '....AAAAAAAA....', '................', '................', '................'] },
  { name: 'ききゅう', grid: [
    '.....RRy', '...RRRyy', '..RRRRyy', '.yRRRRyy', '.yRRRRyy', 'yyRRRRyy', 'yyRRRRyy', '.yRRRRyy',
    '.yyRRRyy', '..yRRRyy', '...yRRyy', '.....A..', '.....A..', '.....NNN', '.....NNN', '........'] },

  /* ---------- しぜん・そら ---------- */
  { name: 'たいよう', grid: [
    '.......OO.......', '.......OO.......', '..OO........OO..', '..OO.YYyyYY.OO..',
    '....YWWyyyyY....', '...YWWyyyyyyY...', '...YyyyyyyyyY...', 'OO.yyyyyyyyyy.OO',
    'OO.yyyyyyyyyy.OO', '...YyyyyyyyyY...', '...YyyyyyyyyY...', '....YyyyyyyY....',
    '..OO.YYyyYY.OO..', '..OO........OO..', '.......OO.......', '.......OO.......'] },
  { name: 'おつきさま', grid: [
    '................', '.....yyyy.......', '...yyyyy........', '..yyyyy.....y...',
    '.yyyyy.....yyy..', '.yyyy.......y...', 'yyyyy...........', 'yyyyy...........',
    'yyyyy...........', 'yyyyy.......y...', '.yyyy.......y...', '.yyyyy..........',
    '..yyyyy.........', '...yyyyy........', '.....yyyy.......', '................'] },
  { name: 'ほし', grid: [
    '.......y', '.......y', '......yy', '......yy', '.....yyy', 'yyyyyyyy', '.yyyyyyy', '..yyyyyy',
    '...yyyyy', '...yyyyy', '..yyyyyy', '..yyy...', '.yyy....', '.yy.....', 'y.......', '........'] },
  { name: 'ゆきのけっしょう', grid: [
    '.....W.L.W......', '......WWW.......', '..L....W....L...', '...W..WWW..W....',
    '....W..W..W.....', 'W....W.W.W....W.', '.W.W..WLW..W.W..', 'LWWWWWLLLWWWWWL.',
    '.W.W..WLW..W.W..', 'W....W.W.W....W.', '....W..W..W.....', '...W..WWW..W....',
    '..L....W....L...', '......WWW.......', '.....W.L.W......', '................'] },
  { name: 'にじ', grid: [
    '................', '................', '................', '.....RRRRRR.....',
    '...RROOOOOORR...', '..RROyyyyyyORR..', '..ROyyGGGGyyOR..', '.ROyyGLLLLGyyOR.',
    '.ROyGLVVVVLGyOR.', 'ROyyGLV..VLGyyOR', 'ROyGLV....VLGyOR', 'WWWWW......WWWWW',
    'WWWWWW....WWWWWW', '.WWWW......WWWW.', '................', '................'] },
  { name: 'チューリップ', grid: [
    '........', '...R...R', '...RR.RR', '...RRRRR', '...RRRRR', '...RRRRR', '....RRRR', '.....RRR',
    '.......G', '.GG....G', '..GG...G', '...GG..G', '....GG.G', '.....GGG', '.......G', '........'] },
  { name: 'ひまわり', grid: [
    '......yy', '...y.yyy', '..yyyyyy', '.yyyyNNN', 'yyyyNNNN', 'yyyyNNNN', '.yyyyNNN', '..yyyyyy',
    '...y.yyy', '.......G', '..GG...G', '...GG..G', '.....GGG', '.......G', '.......G', '........'] },
  { name: 'さくら', grid: [
    '................', '......p..p......', '.....pppppp.....', '.....pppppp.....',
    '..pppppppppppp..', '.pppppppppppppp.', '..ppppPPPPpppp..', 'ppppppPyyPpppppp',
    '.ppppPyyyyPpppp.', '..ppppPyyPpppp..', '...pppPPPPppp...', '..pppppppppppp..',
    '..pppppppppppp..', '..pppppppppppp..', '....ppp..ppp....', '................'] },
  { name: 'き', grid: [
    '......GG', '....GGGG', '...GGGGG', '..GGGgGG', '.GGgGGGG', '.GGGGGGG', 'GGGGGGgG', 'GGgGGGGG',
    'GGGGGGGG', '.GGGGGGG', '..GGGGGG', '......NN', '......NN', '......NN', '.....NNN', '....NNNN'] },
  { name: 'サボテン', grid: [
    '......PP', '.....GGG', '.....GGG', '.G...GGG', 'GG...GGG', 'GG...GgG', 'GGG.GGGG', '.GGGGGGG',
    '.....GGG', '.....GGG', '.....GGG', '...OOOOO', '...OOOOO', '....OOOO', '....OOOO', '........'] },
  { name: 'よつば', grid: [
    '........', '..GGG...', '.GGGGG..', '.GGgGGG.', '..GGGgGG', '...GGGGG', '.......G', '...GGGGG',
    '..GGGgGG', '.GGgGGG.', '.GGGGG..', '..GGG...', '.......G', '.......G', '.......G', '........'] },
  { name: 'かみなり', grid: [
    '.......YYYYYY...', '......YYYYYY....', '.....YYYYYY.....', '....YYYYYY......',
    '...YYYYYY.......', '..YYYYYYYYYYY...', '.....YYYYYYY....', '......YYYYY.....',
    '.....YYYYY......', '....YYYYY.......', '....YYYY........', '...YYYY.........',
    '...YYY..........', '..YYY...........', '..YY............', '..Y.............'] },
  { name: 'ほのお', grid: [
    '.......R', '......RR', '......RR', '.....RRR', '..R..RRR', '..RRRROO', '..RRROOO', '.RRROOOO',
    '.RRROOyy', 'RRROOyyy', 'RRROOyyy', 'RRROOyyy', '.RRROOyy', '.RRROOOO', '..RRRRRR', '....RRRR'] },
  { name: 'ふじさん', grid: [
    '........', '........', '........', '........', '......WW', '.....WWW', '....WWWW', '...WWBWB',
    '...BBBBB', '..BBBBBB', '.BBBBBBB', '.BBBBBBB', 'BBBBBBBB', 'BBBBBBBB', 'GGGGGGGG', 'GGGGGGGG'] },
  { name: 'ちきゅう', grid: [
    '................', '.....BBBBBB.....', '...BBggGLLLBB...', '..BWggGGGWWLGB..',
    '.BWLgGGGLLLWGGB.', '.BLLLGGGLLLGGGB.', 'BLLLLLGLLLLLGGLB', 'BLGLLLLLLLLLLGLB',
    'BGGGLLLLLLGLLLLB', 'BGGGGLLLLGGGLLLB', 'BLGGGGLLLGGGGLBB', '.BLGGLLLLLGGGBB.',
    '.BLWWLLLLLLGBBB.', '..BLLWLLLLLBBB..', '...BBLLLLLBBB...', '.....BBBBBB.....'] },
  { name: 'どせい', grid: [
    '........', '........', '........', '.....yyy', '....yyyy', '...yyyyy', '...yyyyy', 'nnnnnnnn',
    '.nnnnnnn', '...yyyyy', '....yyyy', '.....yyy', '........', '........', '........', '........'] },

  /* ---------- もの ---------- */
  { name: 'はた', grid: [
    '..KK............', '..KKRRRRRRRR....', '..KKRRRRRRRRRR..', '..KKRRYYYYRRRRR.',
    '..KKRYYYYYYRRRR.', '..KKRRYYYYRRRRR.', '..KKRRRRRRRRRR..', '..KKRRRRRRRR....',
    '..KK............', '..KK............', '..KK............', '..KK............',
    '..KK............', '.KKKK...........', 'KKKKKK..........', 'GGGGGGGGGGGGGGGG'] },
  { name: 'かさ', grid: [
    '................', '.......KK.......', '....RRRRRRRR....', '..RRRRRRRRRRRR..',
    '.RRRRRRRRRRRRRR.', 'RRRRRRRRRRRRRRRR', 'RRRRRRRRRRRRRRRR', 'R...RR.KK.RR...R',
    '.......KK.......', '.......KK.......', '.......KK.......', '.......KK.......',
    '.......KK.......', '...KK..KK.......', '....KKKK........', '................'] },
  { name: 'ハート', grid: [
    '........', '........', '.RRRR...', 'RRRRRRR.', 'RRRRRRRR', 'RRRRRRRR', 'RRRRRRRR', 'RRRRRRRR',
    '.RRRRRRR', '..RRRRRR', '...RRRRR', '....RRRR', '.....RRR', '......RR', '.......R', '........'] },
  { name: 'おうち', grid: [
    '........', '.......R', '......RR', '.....RRR', '....RRRR', '...RRRRR', '..RRRRRR', '.RRRRRRR',
    'RRRRRRRR', '.nnnnnnn', '.nLLnnNN', '.nLLnnNN', '.nnnnnNN', '.nnnnnNN', 'GGGGGGGG', '........'] },
  { name: 'めざましどけい', grid: [
    '..KK........KK..', '.KKK........KKK.', '....RRRRRRRR....', '...RWWWKKWWWR...',
    '..RWWWWKKWWWWR..', '.RWWWWWKKWWWWWR.', '.RWWWWWKKWWWWWR.', '.RKWWWWKKKKKWKR.',
    '.RWWWWWWWWWWWWR.', '.RWWWWWWWWWWWWR.', '..RWWWWWWWWWWR..', '...RWWWKKWWWR...',
    '....RRRRRRRR....', '...KK......KK...', '................', '................'] },
  { name: 'えんぴつ', grid: [
    '........', '.......K', '......nn', '.....nnn', '.....yYy', '.....yYy', '.....yYy', '.....yYy',
    '.....yYy', '.....yYy', '.....yYy', '.....yYy', '.....AAA', '.....PPP', '.....PPP', '........'] },
  { name: 'ほん', grid: [
    '................', '...rrRRRRRRRR...', '...rrRRRRRRRRW..', '...yyRyyyyyyRW..',
    '...rrRyNNNNyRW..', '...rrRyyyyyyRW..', '...rrRRRRRRRRW..', '...rrRRRRRRRRW..',
    '...rrRRRRRRRRW..', '...rrRRRRRRRRW..', '...rrRRRRRRRRW..', '...yyRRRRRRRRW..',
    '...rrRRRRRRRRW..', '....aWWWWWWWWa..', '.....aaaaaaaaa..', '................'] },
  { name: 'おうかん', grid: [
    '........', '........', '.y.....y', '.yy...yy', '.yyy.yyy', '.yyyyyyy', '.yRyyyLy', '.yyyyyyy',
    '.YYYYYYY', '.YYYYYYY', '........', '........', '........', '........', '........', '........'] },
  { name: 'ほうせき', grid: [
    '.............W..', '............WWW.', '....WWLLLLBB.W..', '...WWWLLLLBBB...',
    '..WWLLLLLLLLBB..', '.WLLLLLLLLLLLLB.', '..WLLLLLLLLLLB..', '...WLLLLLLLLB...',
    '....WLLLLLLB....', '.....WLLLLB.....', '......WLLB......', '.......LB.......',
    '................', '................', '................', '................'] },
  { name: 'かぎ', grid: [
    '................', '................', '................', '................',
    '................', '..YYYY..........', '.YY..YY.........', '.Y....YYYYYYYYYY',
    '.Y....YYYYYYYYYY', '.YY..YY.....YY.Y', '..YYYY......YY..', '................',
    '................', '................', '................', '................'] },
  { name: 'ベル', grid: [
    '.....RRR', '......RR', '......yy', '.....yyy', '....yyyy', '....yyyy', '...yyyyy', '...yyyyy',
    '...yyyyy', '..yyyyyy', '.yyyyyyy', 'YYYYYYYY', '......NN', '........', '........', '........'] },
  { name: 'でんきゅう', grid: [
    '........', '....yyyy', '...yyyyy', '..yWyyyy', '..yWyyyy', '..yyyyyy', '..yyyyyy', '...yyyyy',
    '....yyyy', '.....yyy', '.....AAA', '.....aaa', '.....AAA', '......KK', '........', '........'] },
  { name: 'おんぷ', grid: [
    '................', '.....KKKKKKKKKK.', '.....KKKKKKKKKK.', '.....K........K.',
    '.....K........K.', '.....K........K.', '.....K........K.', '.....K........K.',
    '.....K........K.', '.....K........K.', '..KKKK.....KKKK.', '.KKKKK....KKKKK.',
    '.KKKK.....KKKK..', '................', '................', '................'] },
  { name: 'めがね', grid: [
    '................', '................', '................', '................',
    '................', '.KKKKK....KKKKK.', 'KLLLWLKKKKLLLWLK', 'KLLWLLK..KLLWLLK',
    'KLLLLLK..KLLLLLK', 'KLLLLLK..KLLLLLK', '.KKKKK....KKKKK.', '................',
    '................', '................', '................', '................'] },
  { name: 'ふうせん', grid: [
    '......rrrr......', '.....rWRRRr.....', '....WWRRRRRr....', '...rWRRRRRRRr...',
    '...rWRRRRRRRr...', '...rRRRRRRRRr...', '...rRRRRRRRRr...', '...rRRRRRRRRr...',
    '...rRRRRRRRrr...', '....rRRRRRRr....', '....rrRrrrrr....', '......rrrr......',
    '.......rr.......', '........K.......', '.......K........', '........K.......'] },
  { name: 'プレゼント', grid: [
    '........', '........', '....yy.y', '...y..yy', '.RRRRRRy', '.RRRRRRy', 'yyyyyyyy', '.RRRRRRy',
    '.RRRRRRy', '.RRRRRRy', '.RRRRRRy', '.RRRRRRy', '.RRRRRRy', '.RRRRRRy', '........', '........'] },
  { name: 'ロボット', grid: [
    '.......R', '.......A', '...AAAAA', '...AAAAA', '...AALLA', '...AAAAA', '...AARRR', '...AAAAA',
    '..BBBBBB', 'AABBBByy', 'A.BBBBBB', 'A.BBBBBB', '..BBBBBB', '....AA..', '...AAA..', '........'] },
  { name: 'てがみ', grid: [
    '........', '........', '........', '........', 'AAAAAAAA', 'AAWWWWWW', 'AWAAWWWW', 'AWWWAAWW',
    'AWWWWWAR', 'AWWWWWWW', 'AWWWWWWW', 'AWWWWWWW', 'AAAAAAAA', '........', '........', '........'] },
  { name: 'トロフィー', grid: [
    '........', '..yyyyyy', 'yyyyyyyy', 'y.yyyyyy', 'y.yyyyyy', '.yyyyyyy', '..yyyyyy', '...yyyyy',
    '.....yyy', '......yy', '......yy', '....YYYY', '...NNNNN', '...NNNNN', '...NNNNN', '........'] },

  /* ---------- きせつ・ふしぎ ---------- */
  { name: 'かぼちゃおばけ', grid: [
    '.......G', '.......G', '...OOOOO', '.OOOOOOO', 'OOOOOOOO', 'OOOKOOOO', 'OOKKOOOO', 'OOOOOOOK',
    'OOOOOOOO', 'OOKKKKKK', 'OOOKKOKK', '.OOOOOOO', '..OOOOOO', '....OOOO', '........', '........'] },
  { name: 'クリスマスツリー', grid: [
    '.......y', '......yy', '......GG', '.....GGG', '....GRGG', '...GGGGG', '....GGGG', '...GGGyG',
    '..GGGGGG', '.GRGGGGG', '...GGLGG', '.GGGGGGG', 'GGLGGGGG', '......NN', '......NN', '....RRRR'] },
  { name: 'だるま', grid: [
    '......rrrr......', '....rrRRRRrr....', '...rRRRRRRRRr...', '..rRRWWWWWWRRr..',
    '..rRWKKWWKKWRr..', '.rRWWWWWWWWWWRr.', '.rRWKKWWWWKKWRr.', '.rRWKKWWWWKKWRr.',
    '.rRWWWWWWWWWWRr.', '.rRRWNNWWNNWRRr.', '.rRRRRWWWWRRRRr.', 'rRRRRRRRRRRRRRRr',
    'rRRRyyyyyyyyRRRr', '.rRRRRRRRRRRRRr.', '..rrRRRRRRRRrr..', '....rrrrrrrr....'] },
  { name: 'かがみもち', grid: [
    '........', '........', '.......G', '.....OOO', '....OOOO', '...WWWWW', '..WWWWWW', '..WWWWWW',
    '.WWWWWWW', 'WWWWWWWW', 'WWWWWWWW', '.WWWWWWW', 'RRRRRRRR', '.NNNNNNN', '.N....N.', '........'] },
  { name: 'ゆきだるま', grid: [
    '.....BBB', '.....BBB', '...BBBBB', '.....WWW', '....WWWW', '....WKWW', '....WWWO', '.....WWW',
    '....RRRR', '..WWWWWW', '.WWWWWWW', '.WWWWWWK', '.WWWWWWW', '.WWWWWWK', '..WWWWWW', '....WWWW'] },
  { name: 'おばけ', grid: [
    '................', '.....aaaaaa.....', '...aaWWWWWWaa...', '..aWWWWWWWWWWa..',
    '.aWWWWWWWWWWWWa.', '.aWWKKWWWWKKWWa.', 'aWWWKKWWWWKKWWWa', 'aWWPWWWKKWWWPWWa',
    'aWWWWWWWWWWWWWWa', 'aWWWWWWWWWWWWWWa', 'aWWWWWWWWWWWWWWa', 'aWWWWWWWWWWWWWWa',
    'aWWWWWWWWWWWWWWa', 'aWWaaWWaaWWaaWWa', '.aa..aa..aa..aa.', '................'] },
  { name: 'こいのぼり', grid: [
    '................', 'y...............', 'K...............', 'K..RRRRRRRRRRR..',
    'K.RRWWRRyRRyRR.R', 'KRRWKWRRRRRRRRRR', 'KRRWWRRyRRyRR.RR', 'K.RRRRRRRRRRR...',
    'K..BBBBBBBBBBB..', 'K.BBWWBBLBBLBB.B', 'KBBWKWBBBBBBBBBB', 'K.BBWWBBLBBLBB.B',
    'K..BBBBBBBBBBB..', 'K...............', 'K...............', 'K...............'] },
  { name: 'うちゅうじん', grid: [
    '...y........y...', '....K......K....', '.....K....K.....', '....gggggggg....',
    '...gggggggggg...', '..gggggggggggg..', '..gKKKggggKKKg..', '..gKWKKggKKWKg..',
    '..ggKKKggKKKgg..', '...gggggggggg...', '....ggKggKgg....', '.....ggKKgg.....',
    '.....VVVVVV.....', '....VVyVVyVV....', '...VVVVVVVVVV...', '...VV......VV...'] },
];

const mirror = (row) => (row.length === 8 ? row + [...row].reverse().join('') : row);

/** The pictures, every row 16 characters long */
export const ART = RAW.map(({ name, grid }) => ({ name, grid: grid.map(mirror) }));
