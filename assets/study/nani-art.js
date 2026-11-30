/* ==========================================================================
   THE LEARNING ZOO - pictures for 「今日は 何に なる？」 (assets/study/nani.js)
   One picture for every day of the year (366, with 2/29), the same every year:
     day  - the day it comes ('MM-DD')
     note - (only on special days) shown as 「12月25日は クリスマス」 when the picture is done
     move - (days that change every year) the picture comes on that year's day instead,
            and the picture of that day comes on 'day' - see moveDay() in nani.js:
            setsubun / risshun / spring / autumn (equinoxes) / sun-M-N (N-th Sunday of month M)
            / mon-M-N / moon (十五夜)
   Each picture is 16 x 16 blocks, one character per block (see COLORS; '.' = background).
   A row written with only 8 characters is the left half: it is mirrored to make 16.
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
  D: '#1F6B40', // こいみどり
  L: '#56B4E9', // みずいろ
  l: '#BDE5F5', // うすいみずいろ
  B: '#2B5B84', // あお
  V: '#8E5CC2', // むらさき
  v: '#B48AE0', // うすむらさき
  u: '#5E3A8C', // こいむらさき（かげ）
  N: '#8D5B4C', // ちゃいろ
  n: '#D9A066', // うすちゃ
  k: '#5A3A2B', // こげちゃ
  e: '#F3E2BE', // クリーム
  S: '#F5C6A0', // はだいろ
  A: '#9AA0A6', // はいいろ
  a: '#D5D8DC', // うすいはいいろ
};

const RAW = [
  /* ---------- 1がつ ---------- */
  { day: '01-01', name: 'かがみもち', note: 'おしょうがつ', grid: [
    '........', '........', '.......G', '.....OOO', '....OOOO', '...WWWWW', '..WWWWWW', '..WWWWWW',
    '.WWWWWWW', 'WWWWWWWW', 'WWWWWWWW', '.WWWWWWW', 'RRRRRRRR', '.NNNNNNN', '.N....N.', '........'] },
  { day: '01-02', name: 'かどまつ', grid: [
    '......DeeD......', '......DGgD......', '......DGgD......', '...DeeDGgDeeD...',
    '...DGgDGgDGgD...', '...DGgDDDDGgD...', '...DGgDGgDGgD...', '...DDDDGgDDDD...',
    '.D.DGgDGgDGgD.D.', 'DGDDGgDGgDGgDDGD', '.DNNNNNNNNNNNND.', '..nnnnnnnnnnnn..',
    '..NNNNNNNNNNNN..', '..nnnnnnnnnnnn..', '..nnnnnnnnnnnn..', '..NNNNNNNNNNNN..'] },
  { day: '01-03', name: 'たこあげ', grid: [
    '................', '...KKKKKKKKKK...', '...KWWWWWWWWK...', '...KWWRRRRWWK...',
    '...KWRRRRRRWK...', '...KWRRRRRRWK...', '...KWRRRRRRWK...', '...KWWRRRRWWK...',
    '...KWWWWWWWWK...', '...KKKKKKKKKK...', '.......B........', '........B.......',
    '.........B......', '........B.......', '.......B........', '........B.......'] },
  { day: '01-04', name: 'こま', grid: [
    '.......N', '.......N', '.......k', '....KKKK', '..KKRRRR', '.KRRRRRR', 'Kyyyyyyy', 'KBBBBBBB',
    '.KBBBBBB', '..KGGGGG', '...KGGGG', '....KKnn', '......Kn', '.......K', '.......A', '........'] },
  { day: '01-05', name: 'はごいた', grid: [
    '..KKKKKK........', '.KnnnnnnK..RyG..', '.KnPPnnnK...KK..', '.KPPPPnnK...KK..',
    '.KnPPnGnK.......', '.KnnnGGnK.......', '.KnnnnnnK.......', '.KnnRRnnK.......',
    '.KnRyyRnK.......', '.KnnRRnnK.......', '.KnnnnnnK.......', '..KnnnnK........',
    '...KnnK.........', '...KnnK.........', '...KnnK.........', '...KKKK.........'] },
  { day: '01-06', name: 'だるま', grid: [
    '......rr', '....rrRR', '...rRRRR', '..rRRWWW', '..rRWKKW', '.rRWWWWW', '.rRWKKWW', '.rRWKKWW',
    '.rRWWWWW', '.rRRWNNW', '.rRRRRWW', 'rRRRRRRR', 'rRRRyyyy', '.rRRRRRR', '..rrRRRR', '....rrrr'] },
  { day: '01-07', name: 'ななくさがゆ', note: 'ななくさ', grid: [
    '.....a...a......', '......a...a.....', '.....a...a......', '................',
    '.....WWWWWW.....', '...WWGWWWgWWW...', '..WgWWWWGWWWgW..', '.KKKKKKKKKKKKKK.',
    '.KNNNNNNNNNNNNK.', '.KNNNNNNNNNNNNK.', '..KNNNNNNNNNNK..', '..KnNNNNNNNNnK..',
    '...KnNNNNNNnK...', '....KKKKKKKK....', '.....KNNNNK.....', '.....KKKKKK.....'] },
  { day: '01-08', name: 'けんだま', grid: [
    '.....KKKKK......', '....KRRRRRK.....', '...KRRWRRRRK....', '...KRRRRRRRK....',
    '...KRRRRRRRK....', '....KRRRRRK.....', '.....KKKKK......', '......KnK.......',
    '..KKKKKnKKKKK...', '..KnnnnnnnnnK...', '...KKKKnKKKK....', '......KnK.......',
    '......KnK.......', '......KnK.......', '.....KnnnK......', '.....KKKKK......'] },
  { day: '01-09', name: 'かるた', grid: [
    '................', '.KKKKKKK........', '.KBLBLBK........', '.KLBLBLK........',
    '.KBLBLKKKKKKKKK.', '.KLBLBKRRRRRRRK.', '.KBLBLKRWWWWWRK.', '.KLBLBKRWWRRWRK.',
    '.KBLBLKRWWRRWRK.', '.KLBLBKRWWWWWRK.', '.KBLBLKRWWLWWRK.', '.KLBLBKRWLBLWRK.',
    '.KKKKKKRLBBBLRK.', '......KRRRRRRRK.', '......KKKKKKKKK.', '................'] },
  { day: '01-10', name: 'てぶくろ', grid: [
    '...KKKK.', '..KRRRRK', '..KRRRRK', '.KKRRRRK', 'KRKRRRRK', 'KRKRRRRK', 'KRRRRRRK', '.KRRRRRK',
    '.KRRRRRK', '.KRWRWRK', '.KRRRRRK', '.KKKKKKK', '.KWWWWWK', '.KaWaWaK', '.KWWWWWK', '.KKKKKKK'] },
  { day: '01-11', name: 'おしるこ', note: 'かがみびらき', grid: [
    '.....a...a......', '......a...a.....', '.....a...a......', '................',
    '....WWWW.WWWW...', '.KrWWWWnrWnWWrK.', '.KrrrrrrrrrrrrK.', '.KKKKKKKKKKKKKK.',
    '.KkkkkkkkkkkkkK.', '..KkkRkkkkRkkK..', '..KkkkkkkkkkkK..', '...KkkkkkkkkK...',
    '....KKKKKKKK....', '.....KkkkkK.....', '.....KKKKKK.....', '................'] },
  { day: '01-12', name: 'ストーブ', grid: [
    '.....KKK', '.....K..', '...KKKKK', '..KAaaaa', '..KAKKKK', '..KAKOOO', '..KAKOyy', '..KAKOyR',
    '..KAKOyR', '..KAKOyy', '..KAKOOO', '..KAKKKK', '..KAaaaa', '...KKKKK', '...KK...', '........'] },
  { day: '01-13', name: 'やかん', grid: [
    '................', '................', '....KKKKKK......', '...K......K.....',
    '...K..KK..K.....', '...K.KRRK.K.....', '...KKKKKKKK.....', '..KRRRRRRRRK...K',
    '.KRWRRRRRRRRK.KK', '.KRWRRRRRRRRRKRK', 'KRRRRRRRRRRRRRK.', 'KRRRRRRRRRRRRK..',
    'KRRRRRRRRRRRRK..', '.KKKKKKKKKKKKK..', '................', '................'] },
  { day: '01-14', name: 'そり', grid: [
    '................', '................', '................', '................',
    '..............R.', '.............R..', '.nnnnnnnnnnnnR..', '.NNNNNNNNNNNNR..',
    '..R...R...R..R..', '..R...R...R...R.', '..R...R...R...R.', 'RRRRRRRRRRRRRRR.',
    '................', '................', '................', '................'] },
  { day: '01-15', name: 'イチゴ', note: 'いちごの日', grid: [
    '........', '....G.GG', '...GGGGG', '..RRRGGG', '.RRRRRRR', '.RyRRRyR', 'RRRRRRRR', 'RRyRRRRy',
    '.RRRRyRR', '.RyRRRRR', '..RRRyRR', '..RRRRRR', '...RyRRR', '....RRRR', '......RR', '........'] },
  { day: '01-16', name: 'こたつ', grid: [
    '................', '................', '.....KKK.KKK....', '....KOOOKOOOK...',
    '....KOOOKOOOK...', '..KKKKKKKKKKKK..', '.KNNNNNNNNNNNNK.', '.KKKKKKKKKKKKKK.',
    '.KRRRRRRRRRRRRK.', '.KRyRRRyRRRyRRK.', 'KRRRRRRRRRRRRRRK', 'KRRyRRRyRRRyRRRK',
    'KRRRRRRRRRRRRRRK', 'KRyRRRyRRRyRRRyK', '.KKKKKKKKKKKKKK.', '................'] },
  { day: '01-17', name: 'ゆきのけっしょう', grid: [
    '.....W.L.W......', '......WWW.......', '..L....W....L...', '...W..WWW..W....',
    '....W..W..W.....', 'W....W.W.W....W.', '.W.W..WLW..W.W..', 'LWWWWWLLLWWWWWL.',
    '.W.W..WLW..W.W..', 'W....W.W.W....W.', '....W..W..W.....', '...W..WWW..W....',
    '..L....W....L...', '......WWW.......', '.....W.L.W......', '................'] },
  { day: '01-18', name: 'ゆきだるま', grid: [
    '.....BBB', '.....BBB', '...BBBBB', '.....WWW', '....WWWW', '....WKWW', '....WWWO', '.....WWW',
    '....RRRR', '..WWWWWW', '.WWWWWWW', '.WWWWWWK', '.WWWWWWW', '.WWWWWWK', '..WWWWWW', '....WWWW'] },
  { day: '01-19', name: 'ネズミ', grid: [
    '........', 'AAA.....', 'AppA....', 'AppAAAAA', '.AAAAAAA', '..AAAAAA', '.AAAAAAA', '.AAKAAAA',
    '.AAAAAAA', '..AAAAAA', '...AAAAP', '....AAAA', '.....AAA', '........', '........', '........'] },
  { day: '01-20', name: 'ニットぼうし', grid: [
    '......aWWa......', '.....aWWWWa.....', '......aWWa......', '....KKKKKKKK....',
    '...KRRRRRRRRK...', '..KRRRRRRRRRRK..', '..KWWWWWWWWWWK..', '.KRRRRRRRRRRRRK.',
    '.KRRRRRRRRRRRRK.', '.KWWWWWWWWWWWWK.', '.KRRRRRRRRRRRRK.', '.KKKKKKKKKKKKKK.',
    '.KWaWaWaWaWaWaK.', '.KaWaWaWaWaWaWK.', '.KKKKKKKKKKKKKK.', '................'] },
  { day: '01-21', name: 'スケートぐつ', grid: [
    '................', '..KKKKK.........', '..KWWWK.........', '..KWAWK.........',
    '..KWWAK.........', '..KWAWKK........', '..KWWAWWKK......', '..KWAWWWWWKK....',
    '..KWWWWWWWWWKK..', '..KWWWWWWWWWWWK.', '..KKKKKKKKKKKKK.', '....A......A....',
    '.AAAAAAAAAAAAAA.', '................', '................', '................'] },
  { day: '01-22', name: 'カレーライス', note: 'カレーの日', grid: [
    '................', '................', '................', '....aaaaaaaa....',
    '..aaWWWWWNNNNaa.', '.aWWWWWWNNONNNa.', 'aWWWWWWNNNNNyNNa', 'aWWWWWWNyNNONNNa',
    'aWWWWWNNNNNNNNNa', '.aWWWWNNNONNNNa.', '..aaWWNNNNNyaa..', '....aaaaaaaa....',
    '................', '................', '................', '................'] },
  { day: '01-23', name: 'ゆきうさぎ', grid: [
    '................', '................', '......GG.GG.....', '.....GgG.GgG....',
    '.....GgG.GgG....', '......GG.GG.....', '....aWWWWWWa....', '...aWWWWWWWWa...',
    '..aWRWWWWWWWWa..', '.aWWWWWWWWWWWWa.', '.aWWWWWWWWWWWWa.', 'aWWWWWWWWWWWWWWa',
    'aaaaaaaaaaaaaaaa', 'NNNNNNNNNNNNNNNN', '................', '................'] },
  { day: '01-24', name: 'えんぴつ', grid: [
    '........', '.......K', '......nn', '.....nnn', '.....yYy', '.....yYy', '.....yYy', '.....yYy',
    '.....yYy', '.....yYy', '.....yYy', '.....yYy', '.....AAA', '.....PPP', '.....PPP', '........'] },
  { day: '01-25', name: 'ホットケーキ', note: 'ホットケーキの日', grid: [
    '................', '................', '................', '......yyyy......',
    '...nnnYyyYnnn...', '..nnnnnnnnnnnn..', '..oYoooooooooo..', '..nYnnnnnnnnnn..',
    '..ooooooooooYo..', '..nnnnnnnnnnYn..', '..oooooooooooo..', '.aaaaaaaaaaaaaa.',
    'aaaaaaaaaaaaaaaa', '................', '................', '................'] },
  { day: '01-26', name: 'ほのお', grid: [
    '.......R', '......RR', '......RR', '.....RRR', '..R..RRR', '..RRRROO', '..RRROOO', '.RRROOOO',
    '.RRROOyy', 'RRROOyyy', 'RRROOyyy', 'RRROOyyy', '.RRROOyy', '.RRROOOO', '..RRRRRR', '....RRRR'] },
  { day: '01-27', name: 'にくまん', grid: [
    '.....A...A......', '......A...A.....', '.....A...A......', '................',
    '......aWWa......', '....aaWaaWaa....', '...aWWaWWaWWa...', '..aWWWWWWWWWWa..',
    '.aWWWWWWWWWWWWa.', '.aWWWWWWWWWWWWa.', '.aWWWWWWWWWWWWa.', '..aaWWWWWWWWaa..',
    '..nnnnnnnnnnnn..', '................', '................', '................'] },
  { day: '01-28', name: 'ダイコン', grid: [
    '..G...G.', '...G..Gg', '....GGGg', '.....gGg', '....agWW', '....aWWW', '....aWWW', '....aWWW',
    '....aWWW', '.....aWW', '.....aWW', '.....aWW', '......aW', '......aW', '.......a', '........'] },
  { day: '01-29', name: 'おでん', grid: [
    '.......n........', '.......K........', '......KAK.......', '.....KAAAK......',
    '....KAAAAAK.....', '...KKKKKKKKK....', '.....KNNNK......', '....KNNNNNK.....',
    '....KNNNNNK.....', '.....KNNNK......', '....KnnnnnK.....', '....KeeeeeK.....',
    '....KeeeeeK.....', '....KnnnnnK.....', '.......n........', '.......n........'] },
  { day: '01-30', name: 'キツネ', grid: [
    '.O......', '.OO.....', '.OKO....', '.OOOO...', '.OOOOOOO', 'OOOOOOOO', 'OOOKOOOO', 'OOOOOOOO',
    'WWOOOOOO', '.WWWOOOO', '..WWWOOO', '...WWWOO', '....WWWK', '......WW', '........', '........'] },
  { day: '01-31', name: 'ウシ', grid: [
    'y.......', '.y......', '.yyWWWWW', '..WWKKWW', 'NNWWWWWW', '..WKWWWW', '..WWWWWW', '..WWWWWW',
    '..pppppp', '..ppKppp', '..pppppp', '...ppppp', '........', '........', '........', '........'] },
  /* ---------- 2がつ ---------- */
  { day: '02-01', name: 'ふくまめ', grid: [
    '................', '................', '......een.......', '....eneeneen....',
    '..eneenenneene..', '.neeneeneeneenn.', '.KKKKKKKKKKKKKK.', '.KnnnnnnnnnnnnK.',
    '.KKKKKKKKKKKKKK.', '.KNNNNNNNNNNNNK.', '.KNNNNRRRRNNNNK.', '.KNNNNRRRRNNNNK.',
    '.KNNNNRRRRNNNNK.', '.KNNNNNNNNNNNNK.', '.KNNNNNNNNNNNNK.', '.KKKKKKKKKKKKKK.'] },
  { day: '02-02', name: 'えほうまき', grid: [
    '................', '................', '................', '................',
    '..........KKKK..', '.KKKKKKKKKWWWWK.', 'KDKKKKKKKWWyyWWK', 'KKKKKKKKKWyRGyWK',
    'KKKKDKKKKWyGRyWK', 'KKKKKKKKKWWyyWWK', '.KKKKKKKKKWWWWK.', '..........KKKK..',
    '................', '................', '................', '................'] },
  { day: '02-03', name: 'おに', note: 'せつぶん', move: 'setsubun', grid: [
    '...yy...', '...yyKKK', '..KykkKk', '.KkkkKkk', '.KRRRRRR', 'KRRRRRRR', 'KRKKRRRR', 'KRWKRRRR',
    'KRRRRRRR', 'KRRRRRrR', 'KRRKKKKK', 'KRRKWKKK', '.KRRRRRR', '..KRRRRR', '...KKKKK', '........'] },
  { day: '02-04', name: 'ウグイス', note: 'りっしゅん', move: 'risshun', grid: [
    '................', '................', '................', '.....KKKK.......',
    '....KggggK......', '...KgKgggK......', '.KKggggggGGK....', '...KggggGGGGK...',
    '...KgeeGGGGGGK..', '...KeeeGGGGGGGK.', '....KeeeGGGGKKKK', '.....KKKKKKK....',
    '.NNNNNNKNKNNNNN.', '..P.....NN...PP.', '.PpP.........PP.', '..P.............'] },
  { day: '02-05', name: 'うめ', grid: [
    '......PP', '.....Ppp', '.....Ppp', '.....Ppp', '.PPPP.Pp', 'PppppPPP', 'PppppPRy', 'PppppPyR',
    '.PpppPRy', '..PPPPPP', '..PpppP.', '.PppppP.', '.PppppP.', '.PppppP.', '..PPPP..', '........'] },
  { day: '02-06', name: 'ブロッコリー', grid: [
    '........', '.....DDD', '...DDGGD', '..DGGgGG', '.DGgGGDG', '.DGGGgGG', 'DGgGGGGg', 'DGGDGgGG',
    '.DGGGGGD', '..DDggDD', '.....ggg', '.....ggg', '....gggg', '....gggg', '.....ggg', '........'] },
  { day: '02-07', name: 'サル', grid: [
    '........', '....NNNN', '..NNNNNN', '.NNNNNNN', '.NNnnnNN', 'nNnnnnnn', 'nNnKnnnn', 'nNnnnnnn',
    '.Nnnnnnn', '.NNnnnnn', '..Nnnnnn', '..NnnKKK', '...Nnnnn', '....NNNN', '........', '........'] },
  { day: '02-08', name: 'ハムスター', grid: [
    '........', '...KK...', '..KpOK..', '..KOOOKK', '.KOOOOOO', '.KOOKKOO', '.KOOKKOW', 'KOPPOOWW',
    'KOOOOWWK', 'KOOOWWWW', '.KOOWWNN', '.KOOWpNn', '..KOWWNN', '..KOOWWW', '...KKpKK', '........'] },
  { day: '02-09', name: 'フグ', note: 'ふくの日', grid: [
    '.......KK.......', '......KLLK......', '....KKLLLKK.....', '...KLLLLLBLK....',
    '..KKLBLLLLLLK..K', '.KWWLLLLLLLLKKKL', '.KWKLLLBLLBLLBBB', 'KLLLLLLLLLLLLLLL',
    'KLLLBLLLLLLLLBBB', 'RRWWWWKLLWWWLLLL', '.KWWWWWKLLaWLKBB', '.KWWWaWWKKWWK.KL',
    '..KWWWWWaWWK...K', '...KKWWWWWK.....', '.....KKKKK......', '................'] },
  { day: '02-10', name: 'カバ', grid: [
    '........', '..KK....', '.KApKKKK', '..KAAAAA', '..KAKAAA', '..KAAAAA', '.KAAAAAA', 'KAAAAAAA',
    'KAAKKAAA', 'KAAAAAAA', 'KAAAAAAA', 'KAKKKKKK', 'KAAAWAAA', '.KAAAAAA', '..KKKKKK', '........'] },
  { day: '02-11', name: 'ブタ', grid: [
    '........', '.PP.....', '.PPP.ppp', '..PPpppp', '.ppppppp', '.ppppppp', 'pppppppp', 'pppKpppp',
    'pppppppp', 'pppppPPP', 'pppppPKP', '.ppppPPP', '.ppppppp', '..pppppp', '....pppp', '........'] },
  { day: '02-12', name: 'レモン', grid: [
    '................', '................', '................', '...........GG...',
    '......KKKKKGGG..', '....KKyyyyyKK...', '...KyyWyyyyyyK..', '..KyyWyyyyyyyyK.',
    '.KKyyyyyyyyyyyKK', '..KyyyyyyyyyyYK.', '...KyyyyyyyyYK..', '....KKYYYYYKK...',
    '......KKKKK.....', '................', '................', '................'] },
  { day: '02-13', name: 'ココア', grid: [
    '.....a...a......', '......a...a.....', '.....a...a......', '..KKKKKKKKKK....',
    '.KNNWWNNppNNK...', '.KNNNNWWNNNNK...', '.KWWWWWWWWWWKKK.', '.KWWWWWWWWWWK.K.',
    '.KWWWRRWRRWWK.K.', '.KWWWRRRRRWWKKK.', '.KWWWWRRRWWWK...', '.KaWWWWRWWWaK...',
    '..KaaWWWWaaK....', '...KKKKKKKK.....', '................', '................'] },
  { day: '02-14', name: 'チョコレート', note: 'バレンタインデー', grid: [
    '...KKKKK', '...KNNkN', '...KNNkN', '...Kkkkk', '...KNNkN', '...KNNkN', '...Kkkkk', '...KNNkN',
    '..Kaaaaa', '..KRRRRR', '..KRRWWR', '..KRRWWW', '..KRRRWW', '..KRRRRW', '..KRRRRR', '..KKKKKK'] },
  { day: '02-15', name: 'ハート', grid: [
    '........', '........', '.RRRR...', 'RRRRRRR.', 'RRRRRRRR', 'RRRRRRRR', 'RRRRRRRR', 'RRRRRRRR',
    '.RRRRRRR', '..RRRRRR', '...RRRRR', '....RRRR', '.....RRR', '......RR', '.......R', '........'] },
  { day: '02-16', name: 'ぼうえんきょう', grid: [
    '................', '............KKK.', '..........KKBBLK', '........KKBBBBLK',
    '......KKBBBBBBK.', '....KKBBBBBBKK..', '..KKBBBBBBKK....', '.KABBBBBKK......',
    '.KAABKKK........', '..KK..KAK.......', '......KAK.......', '.....KAKAK......',
    '....KAK.KAK.....', '...KAK...KAK....', '..KAK.....KAK...', '..KK.......KK...'] },
  { day: '02-17', name: 'アザラシ', grid: [
    '................', '................', '................', '...KKKKK........',
    '..KWWWWWK.......', '.KWWWWWWWK......', '.KWKWWWKWWKKKKKK', 'KWWKWWWKWWWWWWaa',
    'KWWWWWWWWWWWWWWa', '.AWWWKWWWAWWWWWW', '.KWWKWKWWWWWWWWW', '..KWWWWWWWWWWWWW',
    '...KKaaaaaaaaaaK', '.....KaaaaaaaaK.', '......KKKKKKKK..', '................'] },
  { day: '02-18', name: 'セイウチ', grid: [
    '................', '................', '..KKKK..........', '.KNNNNK.........',
    'KNKNNNNK........', 'KeeeNNNNKK......', 'KeAeeNNNNNKK....', 'KeeeKNNNNNNNKK..',
    '.KWWKNNNNNNNNNK.', '.KWWKNNNNNNNNNNK', '..KWKNNNNNNNNNNK', '..KWKKNNKNNNNNNK',
    '...K.KNNKKKKNNNK', '.....KKK..KKKKK.', 'LLLLLLLLLLLLLLLL', 'BBBBBBBBBBBBBBBB'] },
  { day: '02-19', name: 'ハクチョウ', grid: [
    '..KKK...........', '.KWWWK..........', 'OOKKWK..........', '.KKWWK..........',
    '...KWK..........', '...KWK..........', '...KWWK.........', '....KWWK...KKK..',
    '....KWWWKKKWWWK.', '...KWWWWWWWWWWWK', '...KWWWWWWaWWWK.', '...KWWWWaaWWWWK.',
    '....KKKKKKKKKK..', 'LLLLLLLLLLLLLLLL', '.LL..LLL...LL...', '................'] },
  { day: '02-20', name: 'ツル', grid: [
    '...KRK..........', 'AAKWWK..........', '...KKK..........', '....KK..........',
    '....KK..........', '....KK..........', '....KWKKKK......', '...KWWWWWWKK....',
    '...KWWWWWWWWKK..', '....KWWWWWKKKKK.', '.....KWWWKKKK.K.', '......KKKK......',
    '.......K.K......', '.......K.K......', '.......K.K......', '......KK.KK.....'] },
  { day: '02-21', name: 'オオカミ', grid: [
    '..........K.....', '.........KAK....', '........KAaAK...', '.......KAAaAK...',
    '......KAAAAAAK..', '.....KAAyKAAAAK.', '..KKKAAAAAAAAAAK', 'KKAAAAAAAAAAAAAK',
    'KAAAAAAAAAAAAAAK', '.KKaaaaaAAAAAAAK', '...KKaaaaAAAAAK.', '.....KKaaAAAAAK.',
    '.......KaAAAAAAK', '......KaaAAAAAAK', '.....KaKaKAKAKAK', '................'] },
  { day: '02-22', name: 'ネコ', note: 'ネコの日', grid: [
    '..KK....', '.KPKK...', '.KPPKKKK', '.KPPYYYY', '.KKYYYYY', 'KYYYYYYY', 'KYYKKYYY', 'KYYKKYYY',
    'KYYYYYYP', 'KYYPPYYY', '.KYYYYKK', '..KKYYYY', '....KKKK', '...KYYYY', '...KYYKY', '....KK.K'] },
  { day: '02-23', name: 'ふじさん', note: 'ふじさんの日', grid: [
    '........', '........', '........', '........', '......WW', '.....WWW', '....WWWW', '...WWBWB',
    '...BBBBB', '..BBBBBB', '.BBBBBBB', '.BBBBBBB', 'BBBBBBBB', 'BBBBBBBB', 'GGGGGGGG', 'GGGGGGGG'] },
  { day: '02-24', name: 'ヤギ', grid: [
    '...KK...........', '....KK..........', '...KNNK.........', '..KWWWK.........',
    '.KWKWWWK........', 'KWWWWWWWKKKKKKK.', 'KpWWWWWWWWWWWWWK', '.KKWWWWWWWWWWWWK',
    '..aKWWWWWWWWWWK.', '...a.KWWWWWWWWK.', '.....KWWWWWWWK..', '.....KaKKKKKaK..',
    '.....KaK...KaK..', '.....KaK...KaK..', '.....KKK...KKK..', '................'] },
  { day: '02-25', name: 'つみき', grid: [
    '.......K........', '......KYK.......', '.....KYYYK......', '....KYYYYYK.....',
    '...KKKKKKKKK....', '....KRRRRRK.....', '....KRRRRRK.....', '....KRRRRRK.....',
    '....KKKKKKK.....', '.KKKKKKKKKKKKK..', '.KGGGGGGGGGGGK..', '.KGGGKKKKKGGGK..',
    '.KGGK.....KGGK..', '.KGGK.....KGGK..', '.KGGK.....KGGK..', '.KKKK.....KKKK..'] },
  { day: '02-26', name: 'フクロウ', note: 'ふくろうの日', grid: [
    '.K......', '.KNK....', '.KNNKKKK', 'KNeeeeeN', 'KeyyyyeN', 'KeyKKyeN', 'KeyKKyeN', 'KNeyyeNO',
    'KNNeeNNO', 'KNnNnNNn', 'KNnnNnnN', 'KNnNnnNn', '.KNnnnnn', '..KKyKKK', 'NNNNNNNN', '........'] },
  { day: '02-27', name: 'シロクマ', note: 'ホッキョクグマの日', grid: [
    '........', '.WWW....', 'WaaWWWWW', 'WaWWWWWW', '.WWWWWWW', '.WWWWWWW', 'WWWWWWWW', 'WWWKWWWW',
    'WWWKWWWW', 'WWWWWaaa', 'WWWWaaKK', '.WWWaaaa', '.WWWWaaa', '..WWWWWW', '....WWWW', '........'] },
  { day: '02-28', name: 'ビスケット', note: 'ビスケットの日', grid: [
    '........', '..oooooo', '.onnnnnn', '.onnnnnn', '.onnNnNn', '.onnnnnn', '.onnnnnn', '.onnNnNn',
    '.onnnnnn', '.onnnnnn', '.onnNnNn', '.onnnnnn', '.onnnnnn', '..oooooo', '........', '........'] },
  { day: '02-29', name: 'カエル', note: 'うるうどし', grid: [
    '........', '.GGG....', 'GWWWG...', 'GWKWGGGG', 'GWWWGGGG', 'GGGGGGGG', 'GGGGGGGG', 'GGGGGGGG',
    'GPGGGGGG', 'GGKGGGGG', 'GGGKKKKK', '.GGGGGGG', '..GGGGGG', '..GGGGGG', '.GGG..GG', '........'] },
  /* ---------- 3がつ ---------- */
  { day: '03-01', name: 'ひしもち', grid: [
    '........', '........', '........', '....KKKK', '..KKPPPP', 'KKPPPPPP', 'KWWWWWWW', 'KWWWWWWW',
    'KGGGGGGG', 'KGGGGGGG', '.KKKKKKK', '..KRRRRR', '..KRKKKK', '..KRK...', '..KKK...', '........'] },
  { day: '03-02', name: 'ぼんぼり', grid: [
    '......KKKK......', '.....KRRRRK.....', '....KKKKKKKK....', '....KeeeeeeK....',
    '...KeeePeeeeK...', '...KeePPPeeeK...', '...KeeePeeGeK...', '...KeeeeeGeeK...',
    '....KeeeeeeK....', '....KKKKKKKK....', '.......KK.......', '.......KK.......',
    '.......KK.......', '......KKKK......', '....KKRRRRKK....', '...KKKKKKKKKK...'] },
  { day: '03-03', name: 'おひなさま', note: 'ひなまつり', grid: [
    '......yy', '.....yyy', '...KKKKK', '..KKKKKK', '..KKKSSS', '..KKSSSS', '..KKSSKS', '..KKSSSS',
    '..KKSSSS', '..KKRGWS', '..KRRRGW', '.KRRRRRG', '.KRRyRRR', 'KRRRRRRR', 'KRRRRyRR', 'KKKKKKKK'] },
  { day: '03-04', name: 'ひなあられ', grid: [
    '................', '................', '................', '................',
    '................', '.......PW.......', '.....GyPWGy.....', '...PWGyPWGPWy...',
    '..yPWGPWyGPWGP..', '.KKKKKKKKKKKKKK.', '..KNNNNNNNNNNK..', '...KNNNNNNNNK...',
    '....KKKKKKKK....', '................', '................', '................'] },
  { day: '03-05', name: 'たんぽぽ', grid: [
    '..........aWa...', '..y.y.y..aW.Wa..', '...yyyyy.W.a.W..', '.yyyyyyyyaW.Wa..',
    '..yyyYyy..aWa...', '.yyyyyyyy..G....', '...yyyyy...G....', '..y.y.y....G....',
    '.....G.....G....', '.....G....G.....', '.....G....G.....', '.G...G...G...G..',
    '.GG..G...G..GG..', '..GGGG..GG.GG...', '..GgGG.GGGGG....', '...GGGGGGGG.....'] },
  { day: '03-06', name: 'つくし', grid: [
    '....NN..........', '...NnNN.....NN..', '...NNnN....NnNN.', '...NnNN....NNnN.',
    '...NNnN....NnNN.', '....ee.....NNnN.', '...kkkk.....ee..', '....ee.....kkkk.',
    '....ee......ee..', '....ee......ee..', '...kkkk.....ee..', '....ee.....kkkk.',
    '....ee......ee..', '....ee......ee..', '.gg.ee.g..g.ee..', 'NNNNNNNNNNNNNNNN'] },
  { day: '03-07', name: 'なのはな', grid: [
    '..y.y.....y.y...', '.yyYyy...yyYyy..', '..yyy.....yyy...', '..yGy..y..yGy...',
    '...G..yyy..G....', '...G.yyYyy.G....', '...G..yyy..G....', '...G...G...G....',
    '..GG...G..GG....', '.GgG...G..GgG...', '...G..GG...G....', '...G.GgG...G....',
    '...G...G...G....', '..GgG..G..GgG...', '...G...G...G....', '...G...G...G....'] },
  { day: '03-08', name: 'ハチ', note: 'みつばちの日', grid: [
    '.....K..', '......K.', '.LL...KK', 'LLLL.KKK', 'LLLLLKKK', '.LLLyyyy', '..yyyyyy', '..KKKKKK',
    '.yyyyyyy', '.KKKKKKK', '.yyyyyyy', '..KKKKKK', '...yyyyy', '.....yyy', '.......K', '........'] },
  { day: '03-09', name: 'てがみ', grid: [
    '........', '........', '........', '........', 'AAAAAAAA', 'AAWWWWWW', 'AWAAWWWW', 'AWWWAAWW',
    'AWWWWWAR', 'AWWWWWWW', 'AWWWWWWW', 'AWWWWWWW', 'AAAAAAAA', '........', '........', '........'] },
  { day: '03-10', name: 'タンバリン', grid: [
    '....KKKKKKKK....', '...KRRRaWaRRK...', '..KRRRRKKKRRRK..', '.KRRRReeeeRRRRK.',
    'KRRReeWeeeeeRRRK', 'KKKKeWeeeeeeKKKK', 'KaWaWeeeeeeeaWaK', 'KKKKeeeeeeeeKKKK',
    'KRReeeeeeeeeeRRK', 'KRReeeeeeeeeeRRK', 'KRRReeeeeeeeRRRK', 'KRRReeeeeeeeRRRK',
    '.KRKKKeeeeKKKRK.', '..KaWaRRRRaWaK..', '...KKKRRRRKKK...', '....KKKKKKKK....'] },
  { day: '03-11', name: 'おうかん', grid: [
    '........', '........', '.y.....y', '.yy...yy', '.yyy.yyy', '.yyyyyyy', '.yRyyyLy', '.yyyyyyy',
    '.YYYYYYY', '.YYYYYYY', '........', '........', '........', '........', '........', '........'] },
  { day: '03-12', name: 'さいふ', grid: [
    '................', '................', '...KKKK.KKKK....', '...KLLK.KyyK....',
    '.KKKKKKKKKKKKK..', '.KNNNNNNNNNNNK..', '.KNnNnNnNnNnNK..', '.KNNNNNNNKkkkkK.',
    '.KNNNNNNNKkkykK.', '.KNNNNNNNKkkkkK.', '.KNNNNNNNNNNNK..', '.KNnNnNnNnNnNyK.',
    '.KKKKKKKKKKKWyyK', '...........yyYyy', '...........KyyyK', '............KyK.'] },
  { day: '03-13', name: 'サンドイッチ', note: 'サンドイッチの日', grid: [
    '................', '..........K.....', '.........KoK....', '......K.KoeoK...',
    '.....KoKoeeeoK..', '....KoWoeeeeeoK.', '...KoWWWoeeeeeoK', '..KoWWWWWoeeeeeo',
    '.KogGgGgGgoeeeee', 'KoRRRRRRRRRoeeee', 'oyyyyyyyyyyyoooo', 'pppppppppppppoKK',
    'WWWWWWWWWWWWWWoK', 'oooooooooooooooo', 'KKKKKKKKKKKKKKKK', '................'] },
  { day: '03-14', name: 'キャンディ', note: 'ホワイトデー', grid: [
    '................', '................', '................', '................',
    '.....KKKKKK.....', 'KK..KPPWPPPK..KK', 'KPKKPPWPPPWPKKPK', 'KPPKPWPPPWPPKPPK',
    'KPPKPPPPWPPPKPPK', 'KPKKPPPWPPPPKKPK', 'KK..KPWPPPPK..KK', '.....KKKKKK.....',
    '................', '................', '................', '................'] },
  { day: '03-15', name: 'ふでばこ', grid: [
    '................', '...KK...KK..KK..', '..KnnK.KnnKKnnK.', '..KRRK.KBBKKGGK.',
    '..KRRK.KBBKKGGK.', '..KRRK.KBBKKGGK.', 'KKKKKKKKKKKKKKKK', 'KaKaKaKaKaKaKayK',
    'KLLLLLLLLLLLLLLK', 'KLLLLLLLLLLLLLLK', 'KLLLLLLLLLLLLLLK', 'KLLLLLLLLLLLLLLK',
    'KLLLLLLLLLLLLLLK', '.KKKKKKKKKKKKKK.', '................', '................'] },
  { day: '03-16', name: 'そつぎょうしょうしょ', grid: [
    'KKKKKKKKKKKKKyyK', 'yyyyyyyyyyyyKyyK', 'yWWWWWWWWWWyKKKK', 'yWaaaaaaaaWyKKKK',
    'yWWWWWWWWWWyKKKK', 'yWWaWaWaWaWyKKKK', 'yWWaWaWaWaWyKKKK', 'yWWaWaWaWaWyKKKK',
    'yWWaWaWaWaWyKKKK', 'yWWaWaWaWaWyKKKK', 'yWWaWaWaWaWyKKKK', 'yWWaWaWaWaWyKKKK',
    'yWRRWaaaaWWyKKKK', 'yWRRWWWWWWWyKKKK', 'yyyyyyyyyyyyKyyK', 'KKKKKKKKKKKKKyyK'] },
  { day: '03-17', name: 'ヒヨコ', grid: [
    '........', '......y.', '....yyyy', '...yyyyy', '..yyyyyy', '..yKyyyy', '..yyyyOO', '..yyyyyO',
    '.yyyyyyy', 'yyyyyyyy', 'yyyyyyyy', 'yyyyyyyy', '.yyyyyyy', '..yyyyyy', '.....OO.', '........'] },
  { day: '03-18', name: 'ツバメ', grid: [
    '................', '...........KK...', '..........KBK...', '.........KBBK...',
    '........KBBK....', '..KKK..KBBK.....', '.KBBBKKBBK......', 'KRKBBBBBBK......',
    'KRRWWWBBBBKK....', '.KKWWWWWBBBBKK..', '...KKWWWWBBBBBKK', '.....KKKKKKKBBBK',
    '............KBBK', '.............KBK', '..............KK', '................'] },
  { day: '03-19', name: 'チョウ', grid: [
    '.....K..', '......K.', 'VVVV...K', 'VyyVV..K', 'VyyVVV.K', 'VVVVVVVK', '.VVVVVVK', '..VVVVVK',
    '..PPPPPK', '.PPyPPPK', '.PPPPP.K', '..PPP..K', '........', '........', '........', '........'] },
  { day: '03-20', name: 'ぼたもち', note: 'しゅんぶんの日', move: 'spring', grid: [
    '................', '................', '................', '................',
    '...KKKKK.KKKKK..', '..KNkNNkKNkNNkK.', '..KkNNkNKNNkNNK.', '..KNNkNNKkNNkNK.',
    '..KNkNNkKNNkNkK.', '...KKKKK.KKKKK..', '.aaaaaaaaaaaaaa.', '..aaaaaaaaaaaa..',
    '................', '................', '................', '................'] },
  { day: '03-21', name: 'ウマ', grid: [
    '...K............', '..KNK...........', '.KNNNKk.........', 'KNKNNNKk........',
    'KNNNNNNKk.......', 'KkNKKNNNKk......', '.KK..KNNNKKKKKK.', '.....KNNNNNNNNNk',
    '.....KNNNNNNNNNk', '.....KNNNNNNNNKk', '......KNNKKKNNKk', '......KNK..KNK.k',
    '......KNK..KNK..', '......KNK..KNK..', '......KkK..KkK..', '................'] },
  { day: '03-22', name: 'ラジオ', note: 'ほうそうきねんび', grid: [
    '..........K.....', '...........K....', '............K...', '.KKKKKKKKKKKKKK.',
    'KNNNNNNNNNNNNNNK', 'KNaaaaaNNNNNNNNK', 'KNaKaKaNNyyyyyNK', 'KNaaaaaNNyKyyyNK',
    'KNaKaKaNNNNNNNNK', 'KNaaaaaNNKKNKKNK', 'KNaKaKaNNKKNKKNK', 'KNaaaaaNNNNNNNNK',
    'KNNNNNNNNNNNNNNK', '.KKKKKKKKKKKKKK.', '..KK........KK..', '................'] },
  { day: '03-23', name: 'かざぐるま', grid: [
    '..RRRRRR.....B..', '...RRRRR....BB..', '....RRRR...BBB..', '.....RRR..BBBB..',
    '......RR.BBBBB..', '.......KKBBBBB..', '..GGGGGKK.......', '..GGGGG.yy......',
    '..GGGG..yyy.....', '..GGG...yyyy....', '..GG....yyyyy...', '..G.....yyyyyy..',
    '.......NN.......', '.......NN.......', '.......NN.......', '.......NN.......'] },
  { day: '03-24', name: 'カメラ', grid: [
    '................', '................', '................', '...KKKKK........',
    '.KKKaaaKKKKKKKK.', 'KAAAAAKKKKAAAAAK', 'KAAAAKBBBBKAAyAK', 'KKKKKBLBBBBKKKKK',
    'KKKKKBBBBBBKKKKK', 'KAAAAKBBBBKAAAAK', 'KAAAAAKKKKAAAAAK', 'KAAAAAAAAAAAAAAK',
    '.KKKKKKKKKKKKKK.', '................', '................', '................'] },
  { day: '03-25', name: 'でんきゅう', note: 'でんききねんび', grid: [
    '........', '....yyyy', '...yyyyy', '..yWyyyy', '..yWyyyy', '..yyyyyy', '..yyyyyy', '...yyyyy',
    '....yyyy', '.....yyy', '.....AAA', '.....aaa', '.....AAA', '......KK', '........', '........'] },
  { day: '03-26', name: 'おべんとう', grid: [
    '................', '................', 'KKKKKKKKKKKKKKKK', 'KWWWWWWKyyyYyyyK',
    'KWWWWWWKyyyYyyyK', 'KWWWRWWKKKKKKKKK', 'KWWRRRWKGGGKRRRK', 'KWWWRWWKGgGKRRRK',
    'KWWWWWWKGGGKRRRK', 'KWWWWWWKKKKKKKKK', 'KWWWWWWKOOOOOOOK', 'KWWWWWWKOOOOOOOK',
    'KKKKKKKKKKKKKKKK', '................', '................', '................'] },
  { day: '03-27', name: 'さくら', note: 'さくらの日', grid: [
    '........', '......p.', '.....ppp', '.....ppp', '..pppppp', '.ppppppp', '..ppppPP', 'ppppppPy',
    '.ppppPyy', '..ppppPy', '...pppPP', '..pppppp', '..pppppp', '..pppppp', '....ppp.', '........'] },
  { day: '03-28', name: 'たけのこ', grid: [
    '.......G', '......Gg', '......nG', '.....nnn', '.....Nnn', '....nNnn', '....nnNn', '...Nnnnn',
    '...nNnnN', '..nnnnNn', '..NnnnnN', '.nnNnnnn', '.nnnNnnn', '.eeeeeee', '..eReeRe', '...eeeee'] },
  { day: '03-29', name: 'スミレ', grid: [
    '........', '....vv..', '...vVVv.', '...vVVVV', '.vvVVVVV', 'vVVVVVVV', 'vVVVVVVy', '.vVVVuVV',
    '..VVuuVV', '...VVVVV', '.....VVV', '.......G', '..GG...G', '.GGGG..G', '.GgGGG.G', '..GGGGGG'] },
  { day: '03-30', name: 'しゃぼんだま', grid: [
    '................', '...LLLv.........', '..L...vv........', '.L.WW...v.......',
    '.L.W....v.......', '.L......P.......', '.L......P.......', '..L....P........',
    '...LLPP.....LLv.', '...........LW.vv', '...........L..P.', '..LL.......L..P.',
    '.LW.L.......LPP.', '.L..L...........', '..LL............', '................'] },
  { day: '03-31', name: 'ききゅう', grid: [
    '.....RRy', '...RRRyy', '..RRRRyy', '.yRRRRyy', '.yRRRRyy', 'yyRRRRyy', 'yyRRRRyy', '.yRRRRyy',
    '.yyRRRyy', '..yRRRyy', '...yRRyy', '.....A..', '.....A..', '.....NNN', '.....NNN', '........'] },
  /* ---------- 4がつ ---------- */
  { day: '04-01', name: 'ランドセル', grid: [
    '....KKKKKK......', '...K......K.....', '..KKKKKKKKKKK...', '.kKRRRRRRRRRRK..',
    '.kKRRRRRRRRRRrK.', '.kKRRRRRRRRRRrrK', '.akRRRRRRRRRRrrK', '.kKRRRRRRRRRRrrK',
    '.kKRRRRRRRRRRrrK', '.kKRRRRyyRRRRrrK', '.kKRRRRyyRRRRrrK', '.kKKRRRRRRRRKrrK',
    '.kKrKKKKKKKKrrrK', '..KrrrrrrrrrrrK.', '...KKKKKKKKKKK..', '................'] },
  { day: '04-02', name: 'がっこう', grid: [
    '.......K', '......KR', '.....KRR', '.....KWW', '.....KWK', '.....KWW', 'KKKKKKKK', 'Keeeeeee',
    'KeLLeLLe', 'KeLLeLLe', 'Keeeeeee', 'KeLLeeKK', 'KeLLeeKk', 'KeeeeeKk', 'KKKKKKKK', '........'] },
  { day: '04-03', name: 'チューリップ', grid: [
    '........', '...R...R', '...RR.RR', '...RRRRR', '...RRRRR', '...RRRRR', '....RRRR', '.....RRR',
    '.......G', '.GG....G', '..GG...G', '...GG..G', '....GG.G', '.....GGG', '.......G', '........'] },
  { day: '04-04', name: 'さくらもち', grid: [
    '................', '................', '.....KKKKKK.....', '...KKPpPPpPKK...',
    '..KPPPPpPPPPpK..', '.KPpPPPPPpPPPPK.', '.KPPPpPPPPPPpPK.', 'KDDPPPPpPPPPPPPK',
    'KGGDDPPPPPpPPPPK', 'KGgGGDDDPPPPPPDK', 'KGGGgGGGDDDDDDGK', '.KGGGGgGGGGgGGK.',
    '..KGGGGGGgGGGK..', '...KKKKKKKKKK...', '................', '................'] },
  { day: '04-05', name: 'ブランコ', grid: [
    '........', 'KKKKKKKK', 'KRRRRRRR', 'KKKKKKKK', '.K..A...', '.K..A...', '.K..A...', '.K..A...',
    '.K..A...', '.K..A...', '.K.KNNNN', '.K.KKKKK', '.K......', '.K......', '.K......', 'KKK.....'] },
  { day: '04-06', name: 'すべりだい', grid: [
    '................', '.RRRRRR.........', '.KKKKKKK........', '.N..N.Kyy.......',
    '.NNNN..Kyy......', '.N..N...Kyy.....', '.NNNN....Kyy....', '.N..N.....Kyy...',
    '.NNNN......Kyy..', '.N..N.......Kyy.', '.NNNN........Kyy', '.N..N........Kyy',
    '.NNNN........KKK', '.N..N...........', '.N..N...........', 'gggggggggggggggg'] },
  { day: '04-07', name: 'メロンパン', grid: [
    '......oooo......', '....ooynynoo....', '...oyynyyynyo...', '..onynynynynyo..',
    '.oyynyyynyyynyo.', 'onynynynynynynyo', 'oynyyynyyynyyyno', 'onynynynynynynyo',
    'oyyynyyynYYYnyyo', 'onynynynYnYnYnyo', 'oynyyynYYYnYYYno', '.oynynynYnYnYno.',
    '.oyynyyYnYYYnYo.', '..onynynYnYnYo..', '...oyynyyynyo...', '....oooooooo....'] },
  { day: '04-08', name: 'イースターエッグ', grid: [
    '......KK', '.....KLL', '....KLLL', '...KLWLW', '...KLLLL', '..KPPPPP', '..KPyPyP', '..KyyyyY',
    '..KyyyyY', '..KGGGGG', '..KGWGWG', '...KGGGG', '....KLLL', '.....KKK', '........', '........'] },
  { day: '04-09', name: 'よつば', grid: [
    '........', '..GGG...', '.GGGGG..', '.GGgGGG.', '..GGGgGG', '...GGGGG', '.......G', '...GGGGG',
    '..GGGgGG', '.GGgGGG.', '.GGGGG..', '..GGG...', '.......G', '.......G', '.......G', '........'] },
  { day: '04-10', name: 'そらまめ', grid: [
    '................', '................', '................', 'D...............',
    'DKKKK.KKKK.KKK..', 'KGGGGKGGGGKGGGK.', 'KGgGGGGgGGGGgGGK', 'KGGGGGGGGGGGGGGK',
    '.KGGGGKGGGGKGGK.', '..KKKK.KKKK.KK..', '................', '...KKK...KKK....',
    '..KgggK.KgggK...', '..KgGgK.KgGgK...', '...KKK...KKK....', '................'] },
  { day: '04-11', name: 'クレヨン', grid: [
    '.RR....BB....GG.', 'KRRK..KBBK..KGGK', 'KRRK..KBBK..KGGK', 'KKKK..KKKK..KKKK',
    'KRRK..KBBK..KGGK', 'KWWK..KWWK..KWWK', 'KRRK..KBBK..KGGK', 'KRRK..KBBK..KGGK',
    'KRRK..KBBK..KGGK', 'KRRK..KBBK..KGGK', 'KRRK..KBBK..KGGK', 'KWWK..KWWK..KWWK',
    'KRRK..KBBK..KGGK', 'KKKK..KKKK..KKKK', '................', '................'] },
  { day: '04-12', name: 'しょくパン', note: 'パンの日', grid: [
    '........', '...NNNN.', '..NeeeeN', '.Neeeeee', 'Neeeeeee', 'Neeeeeee', '.Neeeeee', '.Neeeeee',
    '.Neeeeee', '.Neeeeee', '.Neeeeee', '.Neeeeee', '.Neeeeee', '.Neeeeee', '.NNNNNNN', '........'] },
  { day: '04-13', name: 'モグラ', grid: [
    '........', '........', '....KKKK', '...Kkkkk', '..Kkkkkk', '..KkKkkk', '..Kkkkkp', 'W.KkkkpP',
    'KpK.Kkkk', 'KppKKkkk', 'KpppKkkk', '.NnNNNNN', 'NNNNnNNN', 'NnNNNNnN', 'NNNNNNNN', '........'] },
  { day: '04-14', name: 'オムライス', grid: [
    '........', '........', '........', '........', '....yyyy', '..yyyyyy', '.yyyRyyy', 'yyyyyRyy',
    'YyyyyyyR', 'YYyyyyyy', 'aaYYYYYY', 'aaaaaaaa', '.aaaaaaa', '........', '........', '........'] },
  { day: '04-15', name: 'キツツキ', grid: [
    '................', '................', '................', 'NNNN.....KKK....',
    'NkNN....KRRRK...', 'NNNNAAAKWKRRK...', 'NNkN...KWWWKK...', 'NNNN...KKWWWKK..',
    'NNNN..KWKWKWKK..', 'NNkN..KWWKWKKK..', 'NNNN...KWWKWKK..', 'NkNN...KWWKKKK..',
    'NNNN....KKKKK...', 'NNkN.....KK.....', 'NNNN......K.....', 'NkNN............'] },
  { day: '04-16', name: 'アリ', grid: [
    '................', '................', '................', '..K.............',
    '...K............', '...KK...........', '..KKK.......KKK.', '.KAKKK.KKK.KKAKK',
    '.KKKKKKKKKKKKKKK', '..KKK.KKK..KKKKK', '.....K.K.K..KKK.', '....K..K..K.....',
    '...K...K...K....', '................', '................', '................'] },
  { day: '04-17', name: 'ハト', grid: [
    '................', '................', '..........KK....', '.........KWWK...',
    '........KWWWK...', '..KKK..KWWWK....', '.KWKWK.KWWWK....', 'OOKWWWKWWWWK....',
    'G.KWWWWWWWWWKKK.', 'GG.KWWWWWWWWWWWK', '....KWWWWWWWWKK.', '.....KKKKKKKK...',
    '................', '................', '................', '................'] },
  { day: '04-18', name: 'はぐるま', note: 'はつめいの日', grid: [
    '......KAAK......', '...KK.KAAK.KK...', '..KAAKKAAKKAAK..', '.KAAAAAAAAAAAAK.',
    '.KAAAAAaaAAAAAK.', '..KAAaaAAaAAAK..', 'KKKAAaAKKAAAAKKK', 'AAAAaAK..KAAAAAA',
    'AAAAaAK..KAAAAAA', 'KKKAAaAKKAAAAKKK', '..KAAAAAAAAAAK..', '.KAAAAAAAAAAAAK.',
    '.KAAAAAAAAAAAAK.', '..KAAKKAAKKAAK..', '...KK.KAAK.KK...', '......KAAK......'] },
  { day: '04-19', name: 'シマウマ', grid: [
    '.KK.....', 'KWWK....', 'KWKWK..K', '.KWWKKKK', '..KWWWWW', '..KKKKKW', '..KWKWWW', '..KWWWWW',
    '...KKKKW', '...KWWWW', '....KKKK', '....KKAK', '....KKKK', '.....KKK', '........', '........'] },
  { day: '04-20', name: 'ポスト', note: 'ゆうびんが はじまった日', grid: [
    '....KKKKKKKK....', '...KRRRRRRRRK...', '..KRRRRRRRRRRK..', '..KKKKKKKKKKKK..',
    '..KRRRRRRRRRRK..', '..KRKKKKKKKKRK..', '..KRRRRRRRRRRK..', '..KRRWWWWWRRRK..',
    '..KRRRRRRRRRRK..', '..KRRWWWWWRRRK..', '..KRRRRWRRRRRK..', '..KRRRRWRRRRRK..',
    '..KRRRRRRRRRRK..', '..KKKKKKKKKKKK..', '...KkkkkkkkkK...', '...KKKKKKKKKK...'] },
  { day: '04-21', name: 'リス', grid: [
    '.........KKKK...', '..KK....KOOOOK..', '.KOK...KOOOOOOK.', '.KOOKK.KOOnnOOOK',
    'KOKOOOK.KOOOnOOK', 'KOOOOOK..KKOnOOK', 'KOOOOK....KOOOOK', '.KKOOK...KOOOOK.',
    '..KOeeOKKOOOOK..', '.NKOeeOOKOOOK...', '.KOOeeOOOKOK....', '.KOOeeOOOK......',
    '..KOeeOOOK......', '..KOOOKOOK......', '..KKKKKKKK......', '................'] },
  { day: '04-22', name: 'ちきゅう', note: 'アースデー', grid: [
    '................', '.....BBBBBB.....', '...BBggGLLLBB...', '..BWggGGGWWLGB..',
    '.BWLgGGGLLLWGGB.', '.BLLLGGGLLLGGGB.', 'BLLLLLGLLLLLGGLB', 'BLGLLLLLLLLLLGLB',
    'BGGGLLLLLLGLLLLB', 'BGGGGLLLLGGGLLLB', 'BLGGGGLLLGGGGLBB', '.BLGGLLLLLGGGBB.',
    '.BLWWLLLLLLGBBB.', '..BLLWLLLLLBBB..', '...BBLLLLLBBB...', '.....BBBBBB.....'] },
  { day: '04-23', name: 'ほん', note: 'せかい 本の日', grid: [
    '................', '...rrRRRRRRRR...', '...rrRRRRRRRRW..', '...yyRyyyyyyRW..',
    '...rrRyNNNNyRW..', '...rrRyyyyyyRW..', '...rrRRRRRRRRW..', '...rrRRRRRRRRW..',
    '...rrRRRRRRRRW..', '...rrRRRRRRRRW..', '...rrRRRRRRRRW..', '...yyRRRRRRRRW..',
    '...rrRRRRRRRRW..', '....aWWWWWWWWa..', '.....aaaaaaaaa..', '................'] },
  { day: '04-24', name: 'おんぷ', grid: [
    '................', '.....KKKKKKKKKK.', '.....KKKKKKKKKK.', '.....K........K.',
    '.....K........K.', '.....K........K.', '.....K........K.', '.....K........K.',
    '.....K........K.', '.....K........K.', '..KKKK.....KKKK.', '.KKKKK....KKKKK.',
    '.KKKK.....KKKK..', '................', '................', '................'] },
  { day: '04-25', name: 'ペンギン', note: 'せかいペンギンの日', grid: [
    '.....BBBBBB.....', '....BBBBBBBB....', '...BBBBBBBBBB...', '...BBWWBBWWBB...',
    '...BBKWBBKWBB...', '...BBBBYYBBBB...', '....BBYYYYBB....', '..BBBBWWWWBBBB..',
    '.BBBBWWWWWWBBBB.', 'BBBBWWWWWWWWBBBB', 'BBBBWWWWWWWWBBBB', 'BB.BWWWWWWWWB.BB',
    '...BWWWWWWWWB...', '....BBBBBBBB....', '...YYY....YYY...', '..YYYY....YYYY..'] },
  { day: '04-26', name: 'リコーダー', grid: [
    '......KKKK......', '......KeeK......', '......KeeK......', '.....KKKKKK.....',
    '......KeeK......', '......KKeK......', '......KeeK......', '......KKeK......',
    '......KeeK......', '......KKeK......', '......KeeK......', '......KKeK......',
    '.....KKeeKK.....', '.....KeeeeK.....', '....KeeeeeeK....', '....KKKKKKKK....'] },
  { day: '04-27', name: 'ラッパ', grid: [
    '................', '................', '................', '.....K.K.K......',
    '.....Y.Y.Y....KK', '....KKKKKKK.KKyK', '..KKKKKKKKKKyyyK', 'KKyyyyyyyyyyyyyK',
    'KKyyyyyyyyyyyyyK', '..KKKKKKKKKKyyyK', '............KKyK', '..............KK',
    '................', '................', '................', '................'] },
  { day: '04-28', name: 'ふうせん', grid: [
    '......rrrr......', '.....rWRRRr.....', '....WWRRRRRr....', '...rWRRRRRRRr...',
    '...rWRRRRRRRr...', '...rRRRRRRRRr...', '...rRRRRRRRRr...', '...rRRRRRRRRr...',
    '...rRRRRRRRrr...', '....rRRRRRRr....', '....rrRrrrrr....', '......rrrr......',
    '.......rr.......', '........K.......', '.......K........', '........K.......'] },
  { day: '04-29', name: 'ふたば', grid: [
    '........', '........', '........', '.GGG....', 'GgggG...', 'GggggG..', '.GgggGG.', '...GGGGG',
    '.......G', '.......G', '.......G', '...NNNNN', '..NNNNNN', '.NNNNNNN', '........', '........'] },
  { day: '04-30', name: 'ショベルカー', grid: [
    '................', '.........KKKK...', '........KyyyyK..', '.......KyyKKyyK.',
    '..KKKKKyyK..KyK.', '..KLLLKyK...KyK.', '..KLLLKyK..KKKKK', '..KLLLKyK..KAAAK',
    'KKKKKKKKKK.KAAK.', 'KyyyyyyyyK..KK..', 'KyyyyyyyyK......', 'KKKKKKKKKK......',
    '.KKKKKKKKKK.....', 'KAAAAAAAAAAK....', '.KKKKKKKKKK.....', '................'] },
  /* ---------- 5がつ ---------- */
  { day: '05-01', name: 'すずらん', grid: [
    '................', '................', '......DDD.......', '.....D.D.DD.....',
    '....D.WWW.DD....', '....D.WWWWWWD...', '....D.WaWWWW.D..', '....D....WaWWWW.',
    '.G..D.......WWW.', 'GGG.D..G....WaW.', 'GGG.D.GGG.......', 'GGGGD.GGGG......',
    '.GGGD.GGGG......', '.GGGDGGGG.......', '..GG.GGG........', 'NNNNNNNNNNNNNNNN'] },
  { day: '05-02', name: 'きゅうす', note: 'はちじゅうはちやの ころ', grid: [
    '................', '................', '.......KK.......', '......KnnK......',
    '....KKKKKKKK....', '...KNNNNNNNNK...', 'K..KNnNNNNNNK...', 'KK.KNnNNNNNNKKKK',
    '.KKKNNNNNNNNKnnK', '..KNNNNNNNNNNKKK', '...KNNNNNNNNK...', '....KKKKKKKK....',
    '................', '................', '................', '................'] },
  { day: '05-03', name: 'かぶと', grid: [
    'y.......', 'yy......', '.yy.....', '..yy..yy', '...yyyyy', '..KKKKKK', '.KBBBaBB', 'KBBaBBBB',
    'KBBBBBaB', 'KyyyyyyY', 'KBBBKkkk', 'KyyyKkkk', 'KBBBKkkk', 'KyyyKKKK', '.KKKK...', '........'] },
  { day: '05-04', name: 'き', note: 'みどりの日', grid: [
    '......GG', '....GGGG', '...GGGGG', '..GGGgGG', '.GGgGGGG', '.GGGGGGG', 'GGGGGGgG', 'GGgGGGGG',
    'GGGGGGGG', '.GGGGGGG', '..GGGGGG', '......NN', '......NN', '......NN', '.....NNN', '....NNNN'] },
  { day: '05-05', name: 'こいのぼり', note: 'こどもの日', grid: [
    '................', 'y...............', 'K...............', 'K..RRRRRRRRRRR..',
    'K.RRWWRRyRRyRR.R', 'KRRWKWRRRRRRRRRR', 'KRRWWRRyRRyRR.RR', 'K.RRRRRRRRRRR...',
    'K..BBBBBBBBBBB..', 'K.BBWWBBLBBLBB.B', 'KBBWKWBBBBBBBBBB', 'K.BBWWBBLBBLBB.B',
    'K..BBBBBBBBBBB..', 'K...............', 'K...............', 'K...............'] },
  { day: '05-06', name: 'かしわもち', grid: [
    '................', '................', '....DDDDDDD.....', '..DDGGgGGGGDD...',
    '.DGGGGgGGGgGGD..', 'DGGgGGGgGGgGGGD.', 'DGGGgGGGgGGGGGGD', 'DGaWWWWWWWWWWaGD',
    'DaWWWWWWWWWWWWaD', 'DaWWWWWWWWWWWWaD', 'DGaWWWWWWWWWWaGD', '.DGaaaaaaaaaaGD.',
    '..DDGGGGGGGGDD..', '....DDDDDDDD....', '................', '................'] },
  { day: '05-07', name: 'テントウムシ', grid: [
    '........', '.....K..', '......K.', '.....KKK', '...KKKKK', '..RRRRRK', '.RRKKRRK', '.RRKKRRK',
    'RRRRRRRK', 'RKKRRRRK', 'RKKRRRRK', 'RRRRKKRK', '.RRRKKRK', '.RRRRRRK', '...RRRRK', '........'] },
  { day: '05-08', name: 'バラ', grid: [
    '.....KKKKKK.....', '....KRRrrRRK....', '...KRrRRRRrRK...', '...KRrRrrRrRK...',
    '...KRRrRRrRRK...', '...KrRRrrRRrK...', '....KrRRRRrK....', '.....KrrrrK.....',
    '.....GGGGGG.....', '.......G........', '..GG...G........', '.GgGG..G..GG....',
    '..GGG..G.GgGG...', '.......G.GGG....', '.......G........', '.......G........'] },
  { day: '05-09', name: 'ソフトクリーム', note: 'アイスクリームの日', grid: [
    '.......W', '......WW', '.....WWW', '....WWWW', '...WWWWW', '..WWWWWW', '.WWWWWWW', '..WWWWWW',
    '..nnnnnn', '...nnNnn', '...nNnnn', '....nnNn', '....nnnn', '.....nnn', '......nn', '.......n'] },
  { day: '05-10', name: 'カーネーション', note: 'ははの日', move: 'sun-5-2', grid: [
    '...R.RR.', '.RRRRRRR', 'R.RrRRRr', 'RRRRrRRR', '.RrRRRrR', 'RRRRRRRR', '.R.RRRRR', '...RRRRR',
    '.....GGG', '.....GGg', '......GG', '.......G', '..G....G', '..GG...G', '...GG..G', '.......G'] },
  { day: '05-11', name: 'ヨット', grid: [
    '................', '.......K........', '......WK........', '.....WWK........',
    '....WWWKR.......', '...WWWWKRR......', '..WWWWWKRRR.....', '.WWWWWWKRRRR....',
    'WWWWWWWKRRRRR...', '.......K........', 'NNNNNNNNNNNNNNNN', '.NNNNNNNNNNNNNN.',
    '..NNNNNNNNNNNN..', 'LLLLLLLLLLLLLLLL', 'LLLLLLLLLLLLLLLL', '................'] },
  { day: '05-12', name: 'ばんそうこう', grid: [
    '........', '........', '........', '........', '........', '..KKKKKK', '.KSSNSWW', 'KSNSSSWW',
    'KSSSNSWW', '.KSNSSWW', '..KKKKKK', '........', '........', '........', '........', '........'] },
  { day: '05-13', name: 'アヒル', grid: [
    '................', '................', '................', '................',
    '...KKK..........', '..KWWWK.........', '.KWWKWK.........', 'OOOKWWK...K.....',
    '..KWWWKKKKWK....', '..KWWWWWWWWWK...', '..KWWWaWWWWWWWK.', '...KWWaaaWWWWK..',
    '....KKKKKKKKK...', 'LLLLLLLLLLLLLLLL', '................', '................'] },
  { day: '05-14', name: 'カルガモ', grid: [
    '................', '................', '...KKK..........', '..KkkkK.........',
    '.KeeeeK.........', 'yKkKkeK.........', '.KKeeeK.........', '...KeeK.........',
    '...KNNKKKKKK....', '..KNNNNkNkNNKK..', '..KNNNkNkNNNNNK.', '...KNNNNNNNNNK..',
    '....KKKKKKKKK...', 'LLLLLLLLLLLLLLLL', '................', '................'] },
  { day: '05-15', name: 'グリーンピース', grid: [
    '................', '................', '................', '................',
    'D...............', '.D.KKKKKKKKKK...', '..KDDDDDDDDDDK..', '.KGWggGWggGWggK.',
    'KGGgggGgggGgggGK', '.KGgggGgggGgggK.', '..KGGGGGGGGGGK..', '...KKKKKKKKKK...',
    '................', '................', '................', '................'] },
  { day: '05-16', name: 'スーツケース', note: 'たびの日', grid: [
    '................', '.....KKKKKK.....', '.....K....K.....', '..KKKKKKKKKKKK..',
    '..KBBBBBBBBBBK..', '..KBLBBBBBBBBK..', '..KBBBBBBBBBBK..', '..KyyyyyyyyyyK..',
    '..KBBBBBBBBBBK..', '..KBBBBBBRRWBK..', '..KBBBBBBRRWBK..', '..KBBBBBBBBBBK..',
    '..KBBBBBBBBBBK..', '..KKKKKKKKKKKK..', '...KK......KK...', '................'] },
  { day: '05-17', name: 'フライドポテト', grid: [
    '...y...Y', '...y.y.Y', '..Yy.yYY', '..YyyyYY', '..YyYyYy', '.KKKKKKK', '.KRRRRRR', '..KRRRRR',
    '..KRRRRR', '..KRRRRR', '...KRRRR', '...KRRRR', '...KKKKK', '........', '........', '........'] },
  { day: '05-18', name: 'きょうりゅう', note: 'はくぶつかんの日', grid: [
    '................', '..KKK...........', '.KGGGK..........', '.KGKGGK.........',
    '..KKGGK.........', '....KGK.........', '....KGK.........', '....KGGK........',
    '....KGGKKKKKK...', '...KGGGGGGGGGKK.', '..KGGgGGGgGGGGGK', '..KGGGGGGGGGGKKK',
    '..KGGKKKKKKGGK..', '..KGGK....KGGK..', '..KKKK....KKKK..', '................'] },
  { day: '05-19', name: 'メロン', grid: [
    '.......KK.......', '.....DDDDDD.....', '....KKKggKKK....', '...KgegegegeK...',
    '..KgegggegggeK..', '.KgegegegegegeK.', '.KegggegggegggK.', '.KgegegegegegeK.',
    'KgggegggegggeggK', 'KegegegegegegegK', '.KegggegggegggK.', '.KgegegegegegeK.',
    '.KggegggegggegK.', '..KegegegegegK..', '...KggegggegK...', '....KKKegKKK....'] },
  { day: '05-20', name: 'キウイ', grid: [
    '.......NN.......', '....NNNGGNNN....', '...NGGGGGGGGN...', '..NGGGGggGGGGN..',
    '.NGGGggKgggGGGN.', '.NGGgKgggKggGGN.', '.NGGKggeeggKGGN.', 'NGGgggeeeegggGGN',
    'NGGgggeeeegggGGN', '.NGGKggeeggKGGN.', '.NGGggKgggKgGGN.', '.NGGGgggKggGGGN.',
    '..NGGGGggGGGGN..', '...NGGGGGGGGN...', '....NNNGGNNN....', '.......NN.......'] },
  { day: '05-21', name: 'ハチドリ', grid: [
    '................', '..........K.....', '.........KLK....', '........KLLK....',
    '.....KKKLLK.....', '....KGGKLK......', 'KKKKGKGGGK......', '....KRRGGGK.....',
    '.....KGGGGGK....', '......KGGGGGK...', '.......KGGGKK...', '........KKKGK...',
    '..........KGK...', '...........KK...', '................', '................'] },
  { day: '05-22', name: 'ほうせき', grid: [
    '.............W..', '............WWW.', '....WWLLLLBB.W..', '...WWWLLLLBBB...',
    '..WWLLLLLLLLBB..', '.WLLLLLLLLLLLLB.', '..WLLLLLLLLLLB..', '...WLLLLLLLLB...',
    '....WLLLLLLB....', '.....WLLLLB.....', '......WLLB......', '.......LB.......',
    '................', '................', '................', '................'] },
  { day: '05-23', name: 'カメ', note: 'せかいカメの日', grid: [
    '................', '................', '................', '................',
    '.....GGGGG......', '...GGgGGgGGG....', '..GGgggGgggGG...', '.GGGGgGGGgGGGnn.',
    '.GGGGGGGGGGGGnKn', '.NNNNNNNNNNNNnnn', '..nn......nn....', '................',
    '................', '................', '................', '................'] },
  { day: '05-24', name: 'サッカーボール', grid: [
    '........', '.....KKK', '...KKWWK', '..KWWWKK', '.KWWWWWK', '.KKWWWWW', 'KKKKWWWW', 'KKKWWWKK',
    'KWWWWKKK', 'KWWWWWKK', 'KWWWWWWW', '.KKWWWWW', '.KKKWWWK', '..KKWWKK', '...KKWWK', '.....KKK'] },
  { day: '05-25', name: 'プリン', grid: [
    '........N.......', '.......RR.......', '......WRrW......', '.....NNNNNN.....',
    '....NnnNNNNN....', '....NNNNNNNN....', '....yNNyyyNY....', '...yWyNyyyyYY...',
    '...yWyyyyyyyY...', '...yyyyyyyyyY...', '..yWyyyyyyyyYY..', '..yyyyyyyyyyYY..',
    '..YYYYYYYYYYYY..', '.WWWWWWWWWWWWWW.', '..aaaaaaaaaaaa..', '................'] },
  { day: '05-26', name: 'イルカ', grid: [
    '................', '................', '................', '.......K........',
    '......KLK.......', '.....KLLK.......', '..KKKLLLLKKK....', '.KLLLLLLLLLLKK.K',
    'KLLKLLLLLLLLLLKL', 'KKLLLLLLLLLLLLLK', '..KWWWWWWWLLLLK.', '...KKWWWWWWLKK.K',
    '.....KKKKKKK....', '................', 'BLLBBLLBBLLBBLLB', 'BBBBBBBBBBBBBBBB'] },
  { day: '05-27', name: 'ラムネ', grid: [
    '......KK', '.....KBB', '.....Kll', '.....Kll', '....KlaW', '....Klll', '...Kllll', '...KLlll',
    '..KLllll', '..KLllll', '..KLllll', '..KLllll', '..KLllll', '..KLllll', '..KLLLLL', '..KKKKKK'] },
  { day: '05-28', name: 'テニスラケット', grid: [
    '....KKKKK.......', '...KRRRRRK......', '..KRaaaaaRK.....', '..KRa.a.aRK.....',
    '..KRaaaaaRK.....', '..KRa.a.aRK.....', '..KRaaaaaRK.....', '...KRa.aRK......',
    '....KRRRK.......', '.....KRK........', '.....KRK...KggK.', '.....KkK....KK..',
    '.....KkK........', '.....KkK........', '.....KkK........', '.....KKK........'] },
  { day: '05-29', name: 'リュック', grid: [
    '......KK', '....KKKK', '...KGGGG', '..KGGGGG', '..KGGGGG', '..KDDDDD', '..KGGGGy', '..KGGGGG',
    '..KGKKKK', '..KGKGGG', '..KGKGGG', '..KGKKKK', '..KGGGGG', '...KKKKK', '........', '........'] },
  { day: '05-30', name: 'ごみばこ', note: 'ごみゼロの日', grid: [
    '........', '......KK', '..KKKKKK', '.KAAAAAA', '.KKKKKKK', '..KAaAaA', '..KAaAaA', '..KAaAaA',
    '..KAaAaA', '..KAaAaA', '..KAaAaA', '..KAaAaA', '..KAaAaA', '...KaAaA', '...KKKKK', '........'] },
  { day: '05-31', name: 'くつ', grid: [
    '................', '................', '................', '...KKKK.........',
    '..KRRRRK........', '..KRRRRRKK......', '..KRRWKWRRKK....', '..KRRRWKWRRRKK..',
    '..KRRRRWKWRRRRK.', '.KRRRRRRRRRRRRRK', '.KRRRRRRRRRRWWWK', 'KWWWWWWWWWWWWWWK',
    'KaaaaaaaaaaaaaaK', '.KKKKKKKKKKKKKK.', '................', '................'] },
  /* ---------- 6がつ ---------- */
  { day: '06-01', name: 'Tシャツ', note: 'ころもがえ', grid: [
    '........', '...KKKK.', '.KKLLLLK', 'KLLLLLLL', 'KLLLLLLL', 'KLLKLLLL', '.KKKLLLL', '...KLLLy',
    '...KLLLL', '...KLLLL', '...KLLLL', '...KLLLL', '...KLLLL', '...KLLLL', '...KKKKK', '........'] },
  { day: '06-02', name: 'カタツムリ', grid: [
    '................', '................', '................', '.......OOOO.....',
    '.....OOOOOOOO...', '....OONNNNNOOO..', '....ONOOOONNOO..', 'K..KONONNOONOO..',
    '.K.KONONOONOOO..', '..nnONOONNOOOO..', '.nnnnOOOOOOOOnn.', 'nnnnnnnnnnnnnnnn',
    '.nnnnnnnnnnnnnn.', '................', '................', '................'] },
  { day: '06-03', name: 'アジサイ', grid: [
    '.....KKKKKK.....', '...KKBvvLLLKK...', '..KLWLLBWvWLWK..', '.KLLLLBBvvLLLLK.',
    'KBWvWLWLLBWvWLWK', 'KBvvLLLLBBvvLLLK', 'KLLBWvWLWLLBWvWK', 'KLBBvvLLLLBBvvLK',
    'KLWLLBWvWLWLLBWK', '.KLLBBvvLLLLBBK.', '..KLWLLBWvWLWK..', '...KLLBBBvLLK...',
    '.GGGGGKDDKGGGGG.', 'GGGGGGGDDGGGGGGG', '.GGGGG.DD.GGGGG.', '.......DD.......'] },
  { day: '06-04', name: 'はブラシ', note: 'むしばよぼうデー', grid: [
    '................', '.........KKKK...', '........KWWLWK..', '.......KWLWWWLK.',
    '......KWWKWWKWWK', '......KWWKWWKWWK', '......KWWKWWKWWK', '......KllKllKllK',
    '......KKKKKKKKKK', '.KKKKKKLLLLLLLLK', 'KLLLLLLLLLLLLLLK', 'KBLBLBLKKKKKKKKK',
    '.KKKKKKK........', '................', '................', '................'] },
  { day: '06-05', name: 'ペットボトル', note: 'かんきょうの日', grid: [
    '......KK', '.....KBB', '.....KKK', '.....Kll', '....Klll', '...Kllll', '..Klllll', '..KGGGGG',
    '..KGGGGG', '..Klllll', '..Klllll', '..KLllll', '..KLllll', '..KLLLLL', '..KKKKKK', '........'] },
  { day: '06-06', name: 'ながぐつ', grid: [
    '................', '..KKKKKK........', '..KYYYYK........', '..KyyyyK........',
    '..KyyyyK........', '..KyyyyK........', '..KyyyyK........', '..KyyyyK........',
    '..KyyyyK........', '..KyyyyKKKK.....', '..KyyyyyyyyKK...', '..KyyyyyyyyyyK..',
    '..KYYYYYYYYYYYK.', '..KKKKKKKKKKKKK.', '................', '................'] },
  { day: '06-07', name: 'サクランボ', grid: [
    '......GN', '......N.', '.....N..', '....N...', '...N....', '..N.....', '.RRRR...', 'RRWRRR..',
    'RWRRRR..', 'RRRRRR..', 'RRRRRR..', '.RRRR...', '........', '........', '........', '........'] },
  { day: '06-08', name: 'ホタル', grid: [
    '....K...', '.....K..', '......KK', '.....KRR', '.....KRR', '.....KKK', '..K.KKKK', '....KkKK',
    '..K.KkKK', '....KkKK', '...yyyyy', '..yyyYYY', '..yyyYYY', '...yyyyy', '.....yyy', '........'] },
  { day: '06-09', name: 'ドラム', grid: [
    '..N..........N..', '...N........N...', '....N......NN...', '.....NKKKKNN....',
    '..KKKWNWWWNKKK..', '.KWWWWWNWNWWWWK.', 'KWWWWWWWWWWWWWWK', 'KRWWWWWWWWWWWWRK',
    'KRyRRWWWWWWRyRRK', 'KyRRRRyRRRRyRRRK', 'KRRRRyRRRRyRRRRK', 'KRRRyRRRRyRRRRyK',
    'KRRyRRRRyRRRRyRK', 'KRyRRRRyRRRRyRRK', '.KKRRRRRRRRRRKK.', '...KKKKKKKKKK...'] },
  { day: '06-10', name: 'めざましどけい', note: 'ときの きねんび', grid: [
    '..KK........KK..', '.KKK........KKK.', '....RRRRRRRR....', '...RWWWKKWWWR...',
    '..RWWWWKKWWWWR..', '.RWWWWWKKWWWWWR.', '.RWWWWWKKWWWWWR.', '.RKWWWWKKKKKWKR.',
    '.RWWWWWWWWWWWWR.', '.RWWWWWWWWWWWWR.', '..RWWWWWWWWWWR..', '...RWWWKKWWWR...',
    '....RRRRRRRR....', '...KK......KK...', '................', '................'] },
  { day: '06-11', name: 'かさ', note: 'にゅうばいの ころ', grid: [
    '................', '.......KK.......', '....RRRRRRRR....', '..RRRRRRRRRRRR..',
    '.RRRRRRRRRRRRRR.', 'RRRRRRRRRRRRRRRR', 'RRRRRRRRRRRRRRRR', 'R...RR.KK.RR...R',
    '.......KK.......', '.......KK.......', '.......KK.......', '.......KK.......',
    '.......KK.......', '...KK..KK.......', '....KKKK........', '................'] },
  { day: '06-12', name: 'てるてるぼうず', grid: [
    '.......K', '.......K', '.....KKK', '....KWWW', '...KWWWW', '...KWWWW', '...KWWWW', '....KWWW',
    '.....RRR', '....KWWW', '...KWWWW', '..KWWWWW', '.KWWWWWW', 'KWaWWaWW', 'KK.KK.KK', '........'] },
  { day: '06-13', name: 'ザリガニ', grid: [
    '.KK.....', 'KRRK....', 'KRKRK...', 'KRRRK..K', '.KRRRKKR', '...KRKRR', '....KRRR', '..K.KrRR',
    '...KKRRR', '..K.KrRR', '....KRRR', '....KrRR', '.....KRR', '....KRRR', '...KRRrR', '...KKKKK'] },
  { day: '06-14', name: 'サカナ', grid: [
    '................', '................', '................', '......LLLL......',
    '....LLLLLLLL...L', '..LLLLLLLLLLL.LL', '.LLWKLLLBLLLLLLL', 'LLLWWLLBLLLLLLL.',
    'LLLLLLLBLLLLLLL.', '.LLLLLLLBLLLLLLL', '..LLLLLLLLLLL.LL', '....LLLLLLLL...L',
    '......LLLL......', '................', '................', '................'] },
  { day: '06-15', name: 'レインコート', grid: [
    '....KKKK', '...Kyyyy', '..KyyKKK', '..KyKkkk', '..KyKkkk', '..KyyKKK', '.KyyyyyK', 'KyKyyyyB',
    'KyKyyyyK', 'KyKyyyyB', 'KyKyyyyK', 'KKKyyyyB', '..KyyyyK', '.KyyyyyB', '.KKKKKKK', '........'] },
  { day: '06-16', name: 'にじ', grid: [
    '........', '........', '........', '.....RRR', '...RROOO', '..RROyyy', '..ROyyGG', '.ROyyGLL',
    '.ROyGLVV', 'ROyyGLV.', 'ROyGLV..', 'WWWWW...', 'WWWWWW..', '.WWWW...', '........', '........'] },
  { day: '06-17', name: 'ネクタイ', note: 'ちちの日', move: 'sun-6-3', grid: [
    'KaWWWWKKKKWWWWaK', '.KaWWKBBBBKWWaK.', '..KaWKBBBBKWaK..', '...KaKBBBBKaK...',
    '....KKKBBKKK....', '.....KByBBK.....', '....KByBBByK....', '....KyBBByBK....',
    '...KyBBByBBBK...', '...KBBByBBByK...', '...KBByBBByBK...', '...KByBBByBBK...',
    '....KBBByBBK....', '.....KByBBK.....', '......KBBK......', '.......KK.......'] },
  { day: '06-18', name: 'おにぎり', note: 'おにぎりの日', grid: [
    '........', '.......W', '......WW', '.....WWW', '....WWWW', '....WWWW', '...WWWWW', '...WWWWW',
    '..WWWWWW', '..WWWKKK', '.WWWWKKK', '.WWWWKKK', 'WWWWWKKK', 'WWWWWKKK', '.WWWWKKK', '........'] },
  { day: '06-19', name: 'みずでっぽう', grid: [
    '................', '................', '................', '...KKK..........',
    '..KLLLK.........', '..KLLLKKKKKKK...', '.KGGGGGGGGGGGK.L', '.KGGGGGGGGGGGKL.',
    '.KGGGKKKKKKKKK.L', '.KGGGK.Ky.......', '.KGGGKKK........', '.KGGGK..........',
    '.KGGGK..........', '.KKKKK..........', '................', '................'] },
  { day: '06-20', name: 'ヨーヨー', grid: [
    '.......KKK......', '.......K.K......', '.......KKK......', '......KKKK......',
    '....KKRRKRKK....', '...KRWWRKRRRK...', '..KRWRrrKrRRRK..', '..KWRrrrKrrRRK..',
    '.KRRrrraKrrrRRK.', '.KRRrraaaarrRRK.', '.KRRrraaaarrRRK.', '.KRRrrraarrrRRK.',
    '..KRRrrrrrrRRK..', '..KRRRrrrrRRRK..', '...KRRRRRRRRK...', '....KKRRRRKK....'] },
  { day: '06-21', name: 'たいよう', note: 'げしの ころ', grid: [
    '.......OO.......', '.......OO.......', '..OO........OO..', '..OO.YYyyYY.OO..',
    '....YWWyyyyY....', '...YWWyyyyyyY...', '...YyyyyyyyyY...', 'OO.yyyyyyyyyy.OO',
    'OO.yyyyyyyyyy.OO', '...YyyyyyyyyY...', '...YyyyyyyyyY...', '....YyyyyyyY....',
    '..OO.YYyyYY.OO..', '..OO........OO..', '.......OO.......', '.......OO.......'] },
  { day: '06-22', name: 'アイスキャンディー', grid: [
    '...KKKKKK.......', '..KLLLLLLK......', '..KLlLLLLLK.....', '..KLlLLLLLLK....',
    '..KLlLLLLLLLKK..', '..KLlLLLLLLLLK..', '..KLLLLLLLLLLK..', '..KLLLLLLLLLLK..',
    '..KLLLLLLLLLLK..', '..KLLLLLLLLLLK..', '..KLLLLLLLLLLK..', '..KKKKKKKKKKKK..',
    '......KnnK......', '......KnnK......', '......KnnK......', '......KKKK......'] },
  { day: '06-23', name: 'ハイビスカス', grid: [
    '......KKKK......', '.....KRRRRK.....', '....KRRRRRRK.YY.', '..KKKRRRRRRKKyY.',
    '.KRRRRRRRRRRyRK.', 'KRRRRRRRRRRyRRRK', 'KRRRRRRrrRyRRRRK', 'KRRRRRrrryRRRRRK',
    'KRRRRRrrrrRRRRRK', 'KRRRRRrrrrRRRRRK', '.KRRRRRrrRRRRRK.', '.KRRRRRRRRRRRRK.',
    '.KRRRRRRRRRRRRK.', '..KRRRRRRRRRRK..', '..KRRRRRRRRRRK..', '...KKKKKKKKKK...'] },
  { day: '06-24', name: 'ユーフォー', note: 'ユーフォーの日', grid: [
    '................', '................', '................', '................',
    '......LLLL......', '.....LWLLLL.....', '....LWLLLLLL....', '....LLLLLLLL....',
    '..aaaaaaaaaaaa..', '.aWaaaaaaaaaaaA.', 'AAyAAAyAAAyAAAyA', '.AAAAAAAAAAAAAA.',
    '....AAAAAAAA....', '................', '................', '................'] },
  { day: '06-25', name: 'サンダル', grid: [
    '.....KKK', '....KLLL', '...KLLLR', '...KLLRL', '...KLRLL', '...KRLLL', '...KLLLL', '....KLLL',
    '....KLLL', '....KLLL', '...KLLLL', '...KLLLL', '...KLLLL', '....KLLL', '.....KKK', '........'] },
  { day: '06-26', name: 'ヒトデ', grid: [
    '................', '................', '.......KK.......', '......KOyK......',
    '......KOOK......', '.KKKKKOOOOKKKKK.', 'KyOOOOyOOOOyOOOK', '.KyOOOOyOOOOyOK.',
    '..KyOOOOyOOOOK..', '...KKOOOOyOKK...', '....KyOOOOyK....', '...KOOyOOOOyK...',
    '...KOOOKKOOOK...', '...KOOK..KOOK...', '....KK....KK....', '................'] },
  { day: '06-27', name: 'うきわ', grid: [
    '....KKKK', '...KWRRR', '..KWWWRR', '.KWWWWRR', 'KWWWWWWR', 'KRWWWWKK', 'KRRRWK..', 'KRRRRK..',
    'KRRRRK..', 'KRRRWK..', 'KRWWWWKK', 'KWWWWWWR', '.KWWWWRR', '..KWWWRR', '...KWRRR', '....KKKK'] },
  { day: '06-28', name: 'パフェ', grid: [
    '.......R', '.....WWW', '...WWWWW', '..KKKKKK', '..KPPPPP', '..KPPPPP', '...KWWWW', '...KNNNN',
    '....Kyyy', '.....KWW', '......KW', '.......K', '.......K', '.....KKK', '....KKKK', '........'] },
  { day: '06-29', name: 'おたまじゃくし', grid: [
    '............L...', '.KKK............', 'KKAKKK..K.......', 'KKKKK.KK.K......',
    '.KKK.........L..', '................', '............KKK.', '.......K..KKKAKK',
    '......K.KK.KKKKK', '.L..........KKK.', '................', '...KKK..........',
    '..KKAKKK..K...L.', '..KKKKK.KK.K....', '...KKK.......L..', '................'] },
  { day: '06-30', name: 'うちわ', grid: [
    '.....KKKKKK.....', '...KKWWWWWWKK...', '..KWWWWWWWWWWK..', '..KWWWWRRWWWWK..',
    '.KWWWWRRRRWWWWK.', '.KWWWWRRRRWWWWK.', '.KWWWWWRRWWWWWK.', '.KWWWLLLWWWWWLK.',
    '.KWWLLBLLWWWLLK.', '.KLLBBLBLLLLBBK.', '..KBLLLLBBBBLK..', '..KLLLLLLLLLLK..',
    '...KKLLLLLLKK...', '.....KKNNKK.....', '.......NN.......', '.......NN.......'] },
  /* ---------- 7がつ ---------- */
  { day: '07-01', name: 'ビーチボール', note: 'うみびらき', grid: [
    '.....KKKKKK.....', '...KKWWWWWyKK...', '..KRWWWWWWyyWK..', '.KRWWBBWWWWyyWK.',
    '.KWWWBBBWWWyyyK.', 'KRWWWBBBWWWyyyWK', 'KRWWBBBBWWWWyyWK', 'KRWWBBBBWWWWyyWK',
    'KRWWBBBBWWWWyyWK', 'KRWWBBBBWWWWyyWK', 'KRWWWBBBWWWyyyWK', '.KWWWBBBWWWyyyK.',
    '.KRWWBBBWWWyyWK.', '..KRWWBBWWyyWK..', '...KKWBBWWyKK...', '.....KKKKKK.....'] },
  { day: '07-02', name: 'うちゅうじん', grid: [
    '...y....', '....K...', '.....K..', '....gggg', '...ggggg', '..gggggg', '..gKKKgg', '..gKWKKg',
    '..ggKKKg', '...ggggg', '....ggKg', '.....ggK', '.....VVV', '....VVyV', '...VVVVV', '...VV...'] },
  { day: '07-03', name: 'なみ', grid: [
    '................', '......BBBB......', '....BBLLLLBB....', '...BLLLLLLLLB...',
    '..BLLWWWWLLLLB..', '.BLLW....WLLLB..', '.BLW......BLLLB.', '.BLW.......BLLB.',
    '..W........BLLB.', '...........BLLLB', 'BB........BLLLLB', 'LLBBB...BBLLLLLL',
    'LLLLLBBBLLLLLLLL', 'LLLLLLLLLLLLLLLL', 'BBBBBBBBBBBBBBBB', 'BBBBBBBBBBBBBBBB'] },
  { day: '07-04', name: 'ハンバーガー', grid: [
    '................', '....YYYYYYYY....', '..YYYYYYYYYYYY..', '.YYYWYYYYYWYYYY.',
    '.YYYYYYYYYYYYYY.', 'YYYYYYYYYYYYYYYY', 'GGGGGGGGGGGGGGGG', '.GGRRRRRRRRRRGG.',
    'RRRRRRRRRRRRRRRR', 'YYYYYYYYYYYYYYYY', 'NNNNNNNNNNNNNNNN', 'NNNNNNNNNNNNNNNN',
    '.YYYYYYYYYYYYYY.', '..YYYYYYYYYYYY..', '....YYYYYYYY....', '................'] },
  { day: '07-05', name: 'ふうりん', grid: [
    '.......K', '.......K', '.....KKK', '....Klll', '...Kllll', '...Kllll', '..KRlRlR', '..Klllll',
    '..KLLLLL', '.......K', '.......K', '.......y', '.......y', '.......y', '.......y', '........'] },
  { day: '07-06', name: 'あさがお', grid: [
    '.....KKKvKK.....', '....KBBBvBBK....', '...KBBBBvBBBK...', '..KBBBBBvBBBBK..',
    '.KBBBBBBvBBBBBK.', '.KvvvBvvvvBvvvK.', '.KBBBvvWWvvBBBK.', '.KBBBBvWWvBBBBK.',
    '.KBBBBvvvvBBBBK.', '.KBBBvvBBvvBBBK.', '..KBBvBBBBvBBK..', '...KvvBBBBvvK...',
    '...GKBBBBBBKGG..', '.GGG.KKGKKKGGG..', '..GG...G....G...', '.......G........'] },
  { day: '07-07', name: 'ささかざり', note: 'たなばた', grid: [
    '.......D........', '...GGG.D.GGG....', '..R..GGDGG...y..', '..R....D.....y..',
    '..R.GGGDGGG..y..', '.....B.D.P......', '..GG.B.DDP.GG...', '...GGB.D.PGG....',
    '...y...D....R...', '...y.GGDGG..R...', '...y...D....R...', '.GGG...D...GGG..',
    '...GG..D..GG....', '.......D........', '.......D........', '.......D........'] },
  { day: '07-08', name: 'ほし', grid: [
    '.......y', '.......y', '......yy', '......yy', '.....yyy', 'yyyyyyyy', '.yyyyyyy', '..yyyyyy',
    '...yyyyy', '...yyyyy', '..yyyyyy', '..yyy...', '.yyy....', '.yy.....', 'y.......', '........'] },
  { day: '07-09', name: 'ほおずき', grid: [
    '.......NN.......', '......KNNK......', '.....KyOOOK.....', '....KyoOOoOK....',
    '...KyoOooOoOK...', '..KyooOooOooOK..', '.KyyoOOooOOoOOK.', 'KyyooOOooOOooOOK',
    'yyyooOOooOOooOOO', 'yyyooOOooOOooOOO', 'KyyooOOooOOooOOK', '.KKyyoOooOoOOKK.',
    '...KKyoOOoOKK...', '.....KyOOOK.....', '......KKKK......', '................'] },
  { day: '07-10', name: 'なっとう', note: 'なっとうの日', grid: [
    '.........N...N..', '.........N..N...', '........N..N....', '.......aWaN.....',
    '.....a.a.a......', '...nNnNnNnNn....', '.KnNnNnNnNnNnNK.', '.KKKKKKKKKKKKKK.',
    '.KBBBBBBBBBBBBK.', '..KBWBBBBBBWBK..', '..KBBBBBBBBBBK..', '...KBBBBBBBBK...',
    '....KKKKKKKK....', '.....KKKKKK.....', '................', '................'] },
  { day: '07-11', name: 'ラーメン', note: 'ラーメンの日', grid: [
    '............N...', '.............N..', '...KKKKKKKKKKN..', '..KDDyyyyyWWyKN.',
    '.KDDDyyWPWyWOWK.', '.KDDyyyyWyyyWyK.', '..KoyyyyyyyyoK..', '.KKKKKKKKKKKKKK.',
    '.KRRRRRRRRRRRRK.', '.KRWRWRWRWRWRRK.', '..KRRRRRRRRRRK..', '...KRRRRRRRRK...',
    '....KKKKKKKK....', '.....KKKKKK.....', '................', '................'] },
  { day: '07-12', name: 'クワガタ', grid: [
    '.K......', '.KK.....', '..KK.K..', '...KK...', '...KKKKK', '..Kkkkkk', '.K.KKKKK', '...Kkkkk',
    '.KKkkkkk', '...KKKKK', '..KkkkkK', '.KKkkkkK', '..KkkkkK', '.KKkkkkK', '...KkkkK', '....KKKK'] },
  { day: '07-13', name: 'ちょうちん', grid: [
    '......KK', '.....KKK', '....KRRR', '...KRRRR', '..KRWRRR', '..KRRRRR', '..KKKKKK', '..KRRRRR',
    '..KRRRRR', '..KKKKKK', '..KRRRRR', '...KRRRR', '....KKKK', '.....KKK', '......y.', '........'] },
  { day: '07-14', name: 'カブトムシ', grid: [
    '.....K..', '.....KKK', '......KN', '......KN', '.....KNN', '....KkkN', '.K.Kkkkk', '..KNNNNN',
    '.KNnNNNN', '..KKKKKK', '.KNNNNNK', 'K.KNnNNK', '.KNNNNNK', '..KNNNNK', '...KNNNK', '....KKKK'] },
  { day: '07-15', name: 'セミ', grid: [
    '........', '....KKKK', '...KAkkk', '...KKkkk', '..KlKkkk', '.KllKkkk', 'KlllKkkk', 'KlKlKkkk',
    'KllKlKkk', 'KlllKKkk', 'KllllKkk', '.KlllKkk', '.KllllKk', '..KlllKK', '...KKKK.', '........'] },
  { day: '07-16', name: 'トウモロコシ', grid: [
    '......KK', '.....KyY', '.....KyY', '....KyYy', '....KYyY', '....KyYy', '..G.KYyY', '..GGKyYy',
    '...GGYyY', '...GGGyY', '....GGGy', '....GGGG', '.....GGG', '.....GGG', '......GG', '.......G'] },
  { day: '07-17', name: 'ハス', grid: [
    '.......P', '......PP', '..P..PpP', '..PP.PpP', '..PPPPpP', '.P.PpPpP', '.PPPpPPP', '..PPPPPP',
    '...PPPPP', '.GGG..GG', 'GGgGGGGG', 'GGGGGgGG', '.GGGGGGG', 'LLLLLLLL', 'LLLLLLLL', '........'] },
  { day: '07-18', name: 'エダマメ', grid: [
    '................', '................', 'D...............', 'DKKK..KKK..KKK..',
    'KGgGKKGgGKKGgGK.', 'KGGGGGGGGGGGGGK.', '.KKKKKKKKKKKKK..', '................',
    '................', '..KKK..KKK..KKK.', '.KGgGKKGgGKKGgGK', '.KGGGGGGGGGGGGGK',
    '..KKKKKKKKKKKKKD', '...............D', '................', '................'] },
  { day: '07-19', name: 'キュウリ', grid: [
    '................', '................', '................', '................',
    '...............y', '..KKKKKKKKKKKKyy', '.KGgGGGgGGGgGGK.', 'KDGGGgGGGgGGGGDK',
    'KDGGGGGGGGGGGGDK', '.KDDDDDDDDDDDDK.', '..KKKKKKKKKKKK..', '................',
    '................', '................', '................', '................'] },
  { day: '07-20', name: 'ロケット', note: '人が はじめて 月に ついた日', grid: [
    '.......R', '......RR', '.....RRR', '.....WWW', '....WWWW', '....WWLL', '....WLLW', '....WWLL',
    '....WWWW', '...RWWWW', '..RRWWWW', '.RRRWWWW', 'RRRR.WWW', 'RR...KKK', '......YY', '.......R'] },
  { day: '07-21', name: 'クラゲ', grid: [
    '........', '....KKKK', '..KKllll', '.Kllllll', 'Kllvvlll', 'Kllvvlll', 'Klllllll', '.KlKlKlK',
    '..v..v.v', '...v.v..', '..v..v.v', '...v..v.', '..v..v.v', '...v..v.', '........', '........'] },
  { day: '07-22', name: 'むぎわらぼうし', grid: [
    '................', '................', '......KKKK......', '.....KyyyyK.....',
    '....KyyyynyK....', '...KyynyyyyyK...', '...KyyyyyynyK...', '..KKRRRRRRRRKK..',
    '.KyyRRRRRRRRyyK.', 'KnyyyyyynyyyyyyK', 'KyyyynyyyyyynyyK', 'KYYyyyyyynyyyYYK',
    '.KYYyynyyyyyYYK.', '..KKYYYYYYYYKK..', '....KKKKKKKK....', '................'] },
  { day: '07-23', name: 'ナス', grid: [
    '.......D', '......DD', '....DGGG', '...DGDGD', '....Kuuu', '...Kuuuu', '...Kuuuu', '..Kuvuuu',
    '..Kuvuuu', '..Kuvuuu', '..Kuuuuu', '..Kuuuuu', '..Kuuuuu', '...Kuuuu', '....KKKK', '........'] },
  { day: '07-24', name: 'イカ', grid: [
    '......WW', '.....WWW', '...WWWWW', '..WWWWWW', 'WWWWWWWW', '..WWWWWW', '...WWWWW', '...WKWWW',
    '...WWWWW', '...WWWWW', '...WW.WW', '..W..W.W', '..W..W.W', '.W...W..', '........', '........'] },
  { day: '07-25', name: 'かきごおり', note: 'かきごおりの日', grid: [
    '........', '......WW', '....WWRR', '...WRRRR', '..WRRRRW', '.WRRRWRR', '.WWRRRRR', 'KKKKKKKK',
    '.Kllllll', '..Klllll', '...Kllll', '....KKKK', '......Kl', '....KKll', '...KKKKK', '........'] },
  { day: '07-26', name: 'うなどん', grid: [
    '................', '................', '................', '..KKKKKKKKKKKK..',
    '.KNoNNoNNoNNoNK.', '.KNNkNNNkNNNkNK.', 'KNNoNNoNNoNNoNNK', 'KKKKKKKKKKKKKKKK',
    'KkkkkkkkkkkkkkkK', '.KkRkkkkkkkkRkK.', '.KkkkkkkkkkkkkK.', '..KkkkkkkkkkkK..',
    '...KKKKKKKKKK...', '....KkkkkkkK....', '....KKKKKKKK....', '................'] },
  { day: '07-27', name: 'スイカ', note: 'スイカの日', grid: [
    '........', '........', '........', '........', 'RRRRRRRR', 'RRRKRRRR', 'WRRRRRKR', 'GWRRRRRR',
    '.GWRRKRR', '.GWWRRRR', '..GWWRRR', '...GWWWW', '....GGGG', '........', '........', '........'] },
  { day: '07-28', name: 'むしかご', grid: [
    '................', '....KKKKKKKK....', '...K........K...', '..KKKKKKKKKKKK..',
    '..KGGGGGGGGGGK..', '..KG.a.a.a.aGK..', '..KG.a.a.a.aGK..', '..KG.akka.a.GK..',
    '..KG.kkkk.a.GK..', '..KG.akka.a.GK..', '..KG.a.a.a.aGK..', '..KGGGGGGGGGGK..',
    '..KKKKKKKKKKKK..', '................', '................', '................'] },
  { day: '07-29', name: 'むしとりあみ', grid: [
    '..........KK....', '........KKaWKK..', '.......KWaWaWaK.', '.......KaWaWaWK.',
    '......KaWaWaWaWK', '......KWaWaWaWaK', '.......KWaWaWaK.', '.......KaWaWaWK.',
    '......NNKKWaKK..', '.....NN...KK....', '....NN..........', '....NN..........',
    '..NNN...........', '..NN............', '.NN.............', 'NN..............'] },
  { day: '07-30', name: 'ゴーグル', grid: [
    '................', '................', '................', '................',
    '................', '..KKKKK..KKKKK..', '.KLlLLLKKLlLLLK.', 'BKLLLLLKKLLLLLKB',
    'BKLLLLLKKLLLLLKB', '.KLLLLK..KLLLLK.', '..KKKK....KKKK..', '................',
    '................', '................', '................', '................'] },
  { day: '07-31', name: 'サメ', grid: [
    '................', '.......K........', '......KAK.....K.', '.....KAAK....KAK',
    '....KAAAK...KAAK', '..KKKAAAAKKKKAK.', '.KAAAAAAAAAAAAK.', 'KAAKAAAAAAAAAAAK',
    'KAAAAKAKAKAAAAKK', 'KWWWWWWWWWAAAAAK', '.KWWWWWWWAAKKAAK', '..KKKKKWWKK..KAK',
    '......KK......KK', '................', 'LLLLLLLLLLLLLLLL', 'BBBBBBBBBBBBBBBB'] },
  /* ---------- 8がつ ---------- */
  { day: '08-01', name: 'はなび', grid: [
    '.......W........', '.....W.W..W.....', '..W..L.y..O..W..', '...W..Ly.O..W...',
    '....P.Ly.O.v....', '.Wy..PLyOOv..yW.', '...yyyPLOvyyy...', '.....yyyyyy.....',
    'WWRRRRRyyyyRRRWW', '...yyyvOyPyyy...', '.Wy..vOOyLP..yW.', '....v.O.yL.P....',
    '...W..O.yL..W...', '..W..O..y.L..W..', '.....W..W.W.....', '........W.......'] },
  { day: '08-02', name: 'カニ', grid: [
    '........', '.RR.....', 'R..R....', 'RRRR....', '.RR..K..', '..R..R..', '..RRRRRR', '.RRRRRRR',
    'RRRRRRRR', 'RRRRRRRR', '.RRRRRRR', 'R.RRRRRR', 'R..R.R..', '...R.R..', '........', '........'] },
  { day: '08-03', name: 'はさみ', note: 'はさみの日', grid: [
    '...A....', '...AA...', '....AA..', '.....AA.', '......AA', '.......K', '......AA', '.....RR.',
    '....RR..', '..RRRRR.', '.RR...R.', '.R....R.', '.RR...R.', '..RRRRR.', '........', '........'] },
  { day: '08-04', name: 'はし', note: 'はしの日', grid: [
    '................', '.............RR.', '............RR..', '...........RR.RR',
    '..........RR.RR.', '.........NN.RR..', '........NN.RR...', '.......NN.NN....',
    '......NN.NN.....', '.....NN.NN......', '....NN.NN.......', '...NN.NN........',
    '..NN.NN...AAA...', '.NN.NN...AAAAA..', '...NN...........', '..NN............'] },
  { day: '08-05', name: 'タコ', grid: [
    '........', '....RRRR', '..RRRRRR', '.RRRRRRR', '.RRRRRRR', 'RRRRRRRR', 'RRWWRRRR', 'RRWKRRRR',
    'RRRRRRRR', '.RRRRRRR', 'RRRRRRRR', 'RR.RR.RR', 'R..R..R.', 'RR.RR.R.', '........', '........'] },
  { day: '08-06', name: 'ひまわり', grid: [
    '......yy', '...y.yyy', '..yyyyyy', '.yyyyNNN', 'yyyyNNNN', 'yyyyNNNN', '.yyyyNNN', '..yyyyyy',
    '...y.yyy', '.......G', '..GG...G', '...GG..G', '.....GGG', '.......G', '.......G', '........'] },
  { day: '08-07', name: 'バナナ', note: 'バナナの日', grid: [
    '................', '................', '............NN..', '...........yyN..',
    '..........yyy...', '.........yyyy...', '........yyyyY...', '.......yyyyY....',
    '......yyyyY.....', '....yyyyyY......', '.yyyyyyYY.......', 'NyyyyYY.........',
    '.YYYY...........', '................', '................', '................'] },
  { day: '08-08', name: 'そろばん', note: 'そろばんの日', grid: [
    '................', '................', 'NNNNNNNNNNNNNNNN', 'Nkk.kk.aa.kk.kkN',
    'Naa.aa.kk.aa.aaN', 'NNNNNNNNNNNNNNNN', 'Nkk.aa.kk.kk.aaN', 'Nkk.kk.kk.kk.kkN',
    'Naa.kk.aa.kk.kkN', 'Nkk.kk.kk.aa.kkN', 'Nkk.kk.kk.kk.aaN', 'NNNNNNNNNNNNNNNN',
    '................', '................', '................', '................'] },
  { day: '08-09', name: 'クジラ', grid: [
    '...L..L.........', '....LLL.........', '.....L..........', '................',
    '..BBBBBBB.......', '.BBBBBBBBBB.....', 'BBBBBBBBBBBB...B', 'BBKBBBBBBBBBB.BB',
    'BBBBBBBBBBBBBBB.', 'WWWWWBBBBBBBBB..', '.WWWWWWBBBBBB...', '..WWWWWWWBB.....',
    '................', '................', '................', '................'] },
  { day: '08-10', name: 'ライオン', note: 'せかいライオンの日', grid: [
    '..OO.OOO', '.OOOOOOO', 'OOOOOOOO', 'OOOyyyyy', 'OOyyyyyy', 'OOyKyyyy', 'OOyKyyyy', 'OOyyyyyy',
    'OOyyyyyN', 'OOyyyyyK', 'OOOyyyyy', 'OOOOyyyy', '.OOOOOOO', '..OOOOOO', '....OOOO', '........'] },
  { day: '08-11', name: 'テント', note: '山の日', grid: [
    '........', '........', '.......K', '......KO', '.....KOO', '....KOOO', '...KOOOk', '...KOOkk',
    '..KOOOkk', '..KOOkkk', '.KOOOkkk', '.KOOkkkk', 'KOOOkkkk', 'KKKKKKKK', 'GGGGGGGG', '........'] },
  { day: '08-12', name: 'トンボ', grid: [
    '......KK', '.....KBB', '......KR', 'KlllllKR', '.KllllKR', '......KR', 'KlllllKR', '.KllllKR',
    '......KR', '......KR', '......KR', '......KR', '......KR', '......KR', '......KR', '.......K'] },
  { day: '08-13', name: 'マンボウ', grid: [
    '........BBB.....', '........BAAB....', '.......BAAAB....', '....BBBAAAAB....',
    '...BAAAAAAAAAB..', '..BAAAAAAAAAAaB.', '.BaWKaaaaaaaaaaB', '.BaaaaaaaaaaaaB.',
    'BKaaaaaAAaaaaaaB', '.BaaaaaAaaaaaaB.', '.BaWWWWWWWWaaaaB', '..BWWWWWWWWWaaB.',
    '...BWWWWWWWWAB..', '....BBBAAAAB....', '........BAAB....', '........BBB.....'] },
  { day: '08-14', name: 'そうめん', grid: [
    '................', '................', '................', '................',
    '...lWWaWWaWWl...', '..lWaWWGWWaWWl..', '.lWWaWWaWWRWaWl.', 'KKKKKKKKKKKKKKKK',
    '.KllllllllllllK.', '..KllllllllllK..', '...KllllllllK...', '....KKKKKKKK....',
    '................', '................', '................', '................'] },
  { day: '08-15', name: 'たいこ', grid: [
    '.n............n.', '..n..........n..', '...n........n...', '..KKKKKKKKKKKK..',
    '.KeeeeeRReeeeeK.', '.KKKKKKKKKKKKKK.', 'KkNNkNNkNNkNNkNK', 'KNNNNNNNNNNNNNNK',
    'KNNnNNNNNNNNnNNK', 'KNNNNNNNNNNNNNNK', 'KkNNkNNkNNkNNkNK', '.KKKKKKKKKKKKKK.',
    '..KN........NK..', '..KN........NK..', '.KNNK......KNNK.', '.KKKK......KKKK.'] },
  { day: '08-16', name: 'きんぎょ', grid: [
    '................', '..l........KKK..', 'l...KKK...KRROK.', '...KKRRK.KRRORRK',
    '.l.KKKRKKRRORROK', '..KRRRRRRRORRORK', '.KRWWRRRRRRRORK.', '.KRKWRRRRRRORK..',
    'KRRRRRRRRRRKKK..', '.KROOOOORRRRORK.', '.KROOOOORRRORROK', '..KKRRRRKRORRORK',
    '....KKKKKORRORRK', '.........KRORROK', '..........KKKKK.', '................'] },
  { day: '08-17', name: 'パイナップル', note: 'パイナップルの日', grid: [
    '.....G..G..G....', '......GgGgG.....', '...G..GgGGG..G..', '....GGgGGgGGG...',
    '......GGGG......', '.......oo.......', '.....ooOyoo.....', '....oyOyOyOo....',
    '....oOyyyOyo....', '...oOyOyOyOyo...', '...oyyyOyyyOo...', '...oOyOyOyOyo...',
    '...oyOyyyOyyo...', '....oyOyOyOo....', '....ooyOyyoo....', '......oooo......'] },
  { day: '08-18', name: 'サボテン', grid: [
    '......PP', '.....GGG', '.....GGG', '.G...GGG', 'GG...GGG', 'GG...GgG', 'GGG.GGGG', '.GGGGGGG',
    '.....GGG', '.....GGG', '.....GGG', '...OOOOO', '...OOOOO', '....OOOO', '....OOOO', '........'] },
  { day: '08-19', name: 'せんぷうき', grid: [
    '....KKAAAAKK....', '...KAALLaaAAK...', '..KAALLLaaaAAK..', '..KAaLLLaaaaAK..',
    '.KAaaaLLaaaLLAK.', '.KAaaaaKKLLLLAK.', '.KAaaaaKKLLLLAK.', '.KAaaaLLaaaLLAK.',
    '..KAaLLLaaaaAK..', '..KAALLLaaaAAK..', '...KAALLaaAAK...', '....KKAAAAKK....',
    '......KAAK......', '....KKKAAKKK....', '...KKKKKKKKKK...', '..KKKKKKKKKKKK..'] },
  { day: '08-20', name: 'ビーチパラソル', grid: [
    '.......KK.......', '.....KKRRKK.....', '...KKWWRRWWKK...', '..KRRWWRRWWRRK..',
    '.KRRRWWRRWWRRRK.', '.KRRRWWRRWWRRRK.', 'KRRRRWWRRWWRRRRK', 'KKRRKWWKKWWKRRKK',
    '.K.KK..N..KK.K..', '.......N........', '.......N........', '.......N........',
    '.......N........', '.......N........', 'nnnnnnnNnnnnnnnn', 'nnnnnnnnnnnnnnnn'] },
  { day: '08-21', name: 'トマト', grid: [
    '........', '.......G', '....G.GG', '..RRRRGG', '.RRRRRRR', 'RRWRRRRR', 'RWRRRRRR', 'RRRRRRRR',
    'RRRRRRRR', 'RRRRRRRR', 'RRRRRRRR', '.RRRRRRR', '..RRRRRR', '....RRRR', '........', '........'] },
  { day: '08-22', name: 'かみなり', grid: [
    '.......YYYYYY...', '......YYYYYY....', '.....YYYYYY.....', '....YYYYYY......',
    '...YYYYYY.......', '..YYYYYYYYYYY...', '.....YYYYYYY....', '......YYYYY.....',
    '.....YYYYY......', '....YYYYY.......', '....YYYY........', '...YYYY.........',
    '...YYY..........', '..YYY...........', '..YY............', '..Y.............'] },
  { day: '08-23', name: 'ピーマン', grid: [
    '.......D', '......DD', '..KKKKDK', '.KGGgKGG', 'KGGgGGKG', 'KGgGGGGG', 'KGgGGGKG', 'KGGGGGKG',
    'KGGGGGKG', 'KGGGGGKG', 'KGGGGGGG', '.KGGGGGG', '..KGGKGG', '...KK.KK', '........', '........'] },
  { day: '08-24', name: 'タツノオトシゴ', grid: [
    '................', '.....KKK........', '....KOOOK.......', 'KKKKOKOOK.......',
    'KOOOOOOOK.......', '.KKKKOOOOK......', '.....KOOOOK.....', '......KOOOOKK...',
    '......KOOOOOK...', '......KOOOOK....', '.......KOOK.....', '........KOK.....',
    '.......KOK......', '......KOK..K....', '......KOKKOK....', '.......KOOK.....'] },
  { day: '08-25', name: 'カップめん', grid: [
    '...a..a.', '..a..a..', '.KKKKKKK', 'Kaaaaaaa', '.KKKKKKK', '.KWWWWWW', '.KWWWWWW', '..KRRRRR',
    '..KRRRRR', '..KWWWWW', '..KWWWWW', '...KWWWW', '...KWWWW', '...KKKKK', '........', '........'] },
  { day: '08-26', name: 'ヤドカリ', grid: [
    '................', '................', '........KKKKK...', '..K.K.KKNnnnnKK.',
    '..R.RKNnNNNNnnnK', '...R.KNnNnnnNNnK', '..RRRNnNnNNNNnNn', '.RRRRnnNnNnnNnNn',
    'RR..KNnNnNNNNnnn', 'R.R.KNnNnnnnNnNn', '.R.R.KNnNNNNnnNK', '..R.RKnNnnnnnNnK',
    '...R.RKKNNnNNKK.', '....R...KKKKK...', '................', '................'] },
  { day: '08-27', name: 'ヘリコプター', grid: [
    '................', '.KKKKKKKKKKKKK..', '.......K........', '....KKKKKK.....K',
    '...KLLKRRRRK..KK', '..KLLLKRRRRRK.KK', '..KRRRRRRRRRKKRK', '...KRRRRRRRKKKKK',
    '....KKKKKKKK....', '....K.....K.....', '..KKKKKKKKKKK...', '................',
    '................', '................', '................', '................'] },
  { day: '08-28', name: 'モモ', grid: [
    '................', '....GG....GG....', '...GGGGNNGGGG...', '....KGGNNGGK....',
    '...KpppPppppK...', '..KppppPpppppK..', '.KpppppPppppppK.', '.KpppppPppPPppK.',
    '.KpppppPPPPPPPK.', '.KppppppPPPPPPK.', '.KpppppPPPPPPPK.', '.KpppppPPPPPPPK.',
    '.KppppppPPPPPPK.', '..KpppppPPPPPK..', '...KppppppPPK...', '....KKppppKK....'] },
  { day: '08-29', name: 'ジュース', grid: [
    '...........R....', '..........R.....', '.........R......', '..KKKKKKKRKK....',
    '..KOOOOORoOK....', '..KWOOOORoOK....', '..KWOOOOROOK....', '..KOOOOROOOK....',
    '...KOOOROOK.....', '...KOOOOOOK.....', '...KOOOOOOK.....', '...KOOOOOOK.....',
    '....KKKKKK......', '................', '................', '................'] },
  { day: '08-30', name: 'カモメ', grid: [
    '................', '................', '................', '................',
    '......KK........', '.....KAAK.......', '.....KAAAK......', '..KK.KAAAK......',
    '.KWWKKAAAAK.....', 'yKWKWWWWWWWKKK..', 'yyKWWWWWWWWWWWK.', '..KWWWWWWWWWKK..',
    '...KKKKKKKKK....', '................', '................', '................'] },
  { day: '08-31', name: 'ニンジン', note: 'やさいの日', grid: [
    '............G...', '..........G.gGG.', '...........GGg.G', '.........o..GGg.',
    '........oOo..GG.', '........oOOo..GG', '.......oOOOOo...', '......oOOOOOOo..',
    '......oOOoOoo...', '.....oOOOOo.....', '.....oOooo......', '....oOOo........',
    '...oOoo.........', '...oo...........', '..oo............', '................'] },
  /* ---------- 9がつ ---------- */
  { day: '09-01', name: 'ヘルメット', note: 'ぼうさいの日', grid: [
    '........', '........', '........', '.....KKK', '...KKyyy', '..KyyyyY', '.KyWyyyG', '.KyWyyGG',
    '.KyyyyyG', 'KKKKKKKK', 'KyyyyyyY', '.KKKKKKK', '........', '........', '........', '........'] },
  { day: '09-02', name: 'めだまやき', grid: [
    '................', '................', '......aaaa......', '....aaWWWWaa....',
    '...aWWWWWWWWa...', '..aWWWWWWWWWWaa.', '.aWWWWyyyyWWWWa.', '.aWWWyWyyyYWWWa.',
    'aWWWWyyyyyYWWWWa', 'aWWWWyyyyYYWWWa.', '.aWWWWYYYYWWWa..', '.aWWWWWWWWWWWa..',
    '..aWWWWWWWWWa...', '...aaWWWWWaa....', '.....aaaaa......', '................'] },
  { day: '09-03', name: 'クリ', grid: [
    '........', '........', '.......K', '......KN', '.....KNN', '....KNNN', '...KNnNN', '..KNnNNN',
    '..KNNNNN', '.KNNNNNN', '.KNNNNNN', '.Keeeeee', '..Keneee', '...KKKKK', '........', '........'] },
  { day: '09-04', name: 'ヘビ', grid: [
    '................', '.........KKKK...', '........KGGGGK..', '........KGKGGKRR',
    '.....KKKKGDGGK..', '....KGGDGGGKK...', '...KGGKKKKK.....', '...KGDK.........',
    '....KGGKKKKK....', '.....KGGDGGGK...', '......KKKKKGGK..', '..........KGDK..',
    '..KKK....KGGK...', '.KGGDKKKKGGK....', '..KKGGGDGGK.....', '....KKKKKK......'] },
  { day: '09-05', name: 'サンマ', grid: [
    '................', '................', '................', '................',
    '....KKKKKKKKKK..', '..KKBBBBBBBBBBKK', '.KBKBBkBBkBBkBBK', 'yKBBBkBBkBBkBBBB',
    'yKaaaaaaaaaaaaaK', '.KKaaaaaaaaaaKK.', '...KKKKKKKKKK...', '................',
    '....WWW....GG...', '...WWaWW..GgGG..', '...KKKKK..KGGK..', '................'] },
  { day: '09-06', name: 'カラス', grid: [
    '................', '................', '................', '...KKKK.........',
    '..KKKKKK........', 'KKKKWKKK........', '..KKKKKKK.......', '...KKKKKKKK.....',
    '...KKBBKKKKKK...', '...KKKBBKKKKKKK.', '....KKKKKKKKKKKK', '.....KKKKKK..KKK',
    '......K..K......', '......K..K......', '.....KK.KK......', '................'] },
  { day: '09-07', name: 'バッタ', grid: [
    '................', '................', '................', '................',
    '.K..............', '..K.......KK....', '...KKK...KGgK...', '..KGKGKKKGGGK...',
    '.KGGGGGGGGGgGKKK', '..KKGGGGGGGGGGGK', '...K.K.K.KKKKKK.', '..K..K..K....K..',
    '.........K....K.', '................', '................', '................'] },
  { day: '09-08', name: 'かざみどり', grid: [
    '................', '....RR.....K....', '...KKKR...KK....', 'yKKKKK...KKK....',
    '...KKKK.KKKK....', '...KKKKKKKKK....', '....KKKKKKK.....', '.....KKKKK......',
    '.......K........', '.K.....K.....K.K', 'KKKKKKKKKKKKKKK.', '.K.....K.....K.K',
    '.......K........', '.......K........', '.......K........', '......KKK.......'] },
  { day: '09-09', name: 'きゅうきゅうしゃ', note: 'きゅうきゅうの日', grid: [
    '................', '................', '................', '......RR........',
    '..KKKKKKKKKK....', '.KWWWWWWWWWKK...', '.KWWWRWWWWKLLK..', '.KWWRRRWWWKLLLK.',
    '.KWWWRWWWWKKKKKK', '.KRRRRRRRRRRRRRK', '.KWWWWWWWWWWWWWK', '.KKKKKKKKKKKKKKK',
    '...KAK.....KAK..', '....K.......K...', '................', '................'] },
  { day: '09-10', name: 'じてんしゃ', grid: [
    '................', '................', '................', '................',
    '....KKK...KK....', '.....R....A.....', '.....RRRRRA.....', '.....R....RR....',
    '..KKKR...RKRKKK.', '.K..R.K.RRKRR.KK', '.K.ARRRRRK..R..K', '.K....K..K.....K',
    '.K....K..KK...KK', '..KKKK....KKKKK.', '................', '................'] },
  { day: '09-11', name: 'ナシ', grid: [
    '................', '........NGG.....', '......KKNKGG....', '....KKeeeeKK....',
    '...KeeeneeeeK...', '..KeeeeeeeeneK..', '..KeeeneeeeeeK..', '.KeeeeeeeeneeeK.',
    '.KeeeneeeeeeeeK.', '.KeeeeeennnnneK.', '.KeeneeennnnnnK.', '.KeeeeennnnnnnK.',
    '..KneeennnnnnK..', '..KeeeennnnnnK..', '...KeeeennnnK...', '....KKneeeKK....'] },
  { day: '09-12', name: 'ぎゅうにゅう', grid: [
    '......KK', '......KW', '.....KWW', '....KWWW', '...KWWWW', '..KKKKKK', '..KWWWWW', '..KLLLLL',
    '..KLLLLL', '..KWWWWW', '..KWWWWW', '..KWWWWW', '..KWWWWW', '..KWWWWW', '..KKKKKK', '........'] },
  { day: '09-13', name: 'ブドウ', grid: [
    '.......N.Gg.....', '.......NGgG.....', '.......N.GGG....', 'vVV.vVV.vVV.vVV.',
    'VVu.VVu.VVu.VVu.', 'Vuu.Vuu.Vuu.Vuu.', '..vVV.vVV.vVV...', '..VVu.VVu.VVu...',
    '..Vuu.Vuu.Vuu...', '....vVV.vVV.....', '....VVu.VVu.....', '....Vuu.Vuu.....',
    '......vVV.......', '......VVu.......', '......Vuu.......', '................'] },
  { day: '09-14', name: 'くるま', grid: [
    '................', '................', '................', '................',
    '....RRRRRRR.....', '...RLLLRLLLLR...', '..RRLLLRLLLLRR..', 'RRRRRRRRRRRRRRRR',
    'YRRRRRRRRRRRRRRR', 'RRRRRRRRRRRRRRRR', 'RRKKKRRRRRRKKKRR', '.KKaKK....KKaKK.',
    '..KKK......KKK..', '................', '................', '................'] },
  { day: '09-15', name: 'ダンゴムシ', grid: [
    '........', '........', '...K....', '....KKKK', '...KKAAA', '..KAaAAA', '..KKKKKK', '.KAaAAAA',
    '.KKKKKKK', '.KAaAAAA', '.KKKKKKK', '.KAaAAAA', '..KKKKKK', '..KAAAAA', '...KKKKK', '........'] },
  { day: '09-16', name: 'トラ', grid: [
    '........', '.KK.....', 'KOpKKKKK', '.KOOKOOK', 'KOKOOOOO', 'KOOKKOOO', 'KKOOOOOW', 'KOOOOWWW',
    'KKOOWWKK', 'KOOWWWWK', '.KOWWWWW', '..KKWWWW', '...KKKKK', '........', '........', '........'] },
  { day: '09-17', name: 'ゆのみ', note: 'けいろうの日', move: 'mon-9-3', grid: [
    '.....a..a.......', '......a..a......', '................', '...KKKKKKKKKK...',
    '...KggggggggK...', '...KKKKKKKKKK...', '...KnnnnnnnnK...', '...KnnnnnnnnK...',
    '...KNnNnNnNnK...', '...KnNnNnNnNK...', '...KnnnnnnnnK...', '...KnnnnnnnnK...',
    '....KnnnnnnK....', '....KKKKKKKK....', '................', '................'] },
  { day: '09-18', name: 'ヒガンバナ', grid: [
    '...R..rr.r..R...', '..R.R..r...R.R..', '..R.r.rR.r.r.R..', '...r.RRRRRR.r...',
    '..Rr.RRRRRR.rRR.', '..r.RRRRRRRRr...', '...rRRRrrRR.r...', '....R.rrrr.R....',
    '.......Gr.......', '.......G........', '.......G........', '.......G........',
    '.......G........', '.......G........', '.......G........', '.......G........'] },
  { day: '09-19', name: 'バスケットボール', grid: [
    '.....KKKKKK.....', '...KKOOKOOOKK...', '..KOKOOKOOOKOK..', '.KOOKKOKOOKKOOK.',
    '.KOOOKOKOOKOOOK.', 'KOOOOKOKOOKOOOOK', 'KOOOOOKKOKOOOOOK', 'KKKKKKKKKKKKKKKK',
    'KOOOOOKKOKOOOOOK', 'KOOOOOKKOKOOOOOK', 'KOOOOKOKOOKOOOOK', '.KOOOKOKOOKOOOK.',
    '.KOOKKOKOOKKOOK.', '..KOKOOKOOOKOK..', '...KKOOKOOOKK...', '.....KKKKKK.....'] },
  { day: '09-20', name: 'バス', note: 'バスの日', grid: [
    '........', '........', '........', '.yyyyyyy', 'yyyyyyyy', 'yLLyLLyL', 'yLLyLLyL', 'yyyyyyyy',
    'yGGGGGGG', 'yyyyyyyy', 'yyKKKyyy', '.KKaKK..', '..KKK...', '........', '........', '........'] },
  { day: '09-21', name: 'キリン', grid: [
    '...K.K..........', '...NKN..........', '..KyyyK.........', 'KKyKyyyK........',
    'KyyyyyyK........', '.KKKyyyK........', '....KyNyK.......', '....KyyNK.......',
    '....KNyyK.......', '....KyyNyK......', '....KyNyyyKKKK..', '....KyyyNyyNyyK.',
    '....KNyyyyNyyyK.', '....KyyNyyyyNyK.', '.....KKyyKKyyKK.', '......K..K..K...'] },
  { day: '09-22', name: 'コスモス', grid: [
    '......K..K......', '.....KPKKPK.....', '....KPPPPPPK....', '...KPPPPPPPPK...',
    '..KPPPPPPPPPPK..', '.KPPPPPPPPPPPPK.', '.KPPPPKyyKPPPPK.', '..KPPPyyyyPPPK..',
    '.KPPPPPyyPPPPPK.', '.KPPPPPPPPPPPPK.', '..KPPPPPPPPPPK..', '...KPPPPPPPPK...',
    '....KPPPPPPK....', '....GKKGKKKG....', '.....G.G..G.....', '......GG.G......'] },
  { day: '09-23', name: 'おはぎ', note: 'しゅうぶんの日', move: 'autumn', grid: [
    '................', '................', '................', '................',
    '...KKKK...KKKK..', '..KkkNkK.KyyyYK.', '.KNkkkNkKyYyyyYK', 'KkkNkkkNKyyYyyyK',
    'KkkkNkkkYyyyYyyK', 'KNkkkNkkKYyyyYyK', '.KNkkkNkKyYyyyYK', '..KNkkkK.KyYyyK.',
    '...KKKK...KKKK..', 'aaaaaaaaaaaaaaaa', '.aaaaaaaaaaaaaa.', '................'] },
  { day: '09-24', name: 'ススキ', grid: [
    '..........yyy...', '.........yyyyy..', '..nn.....yyyyy..', '.neen....yyyyy..',
    '.neeen....yyy...', '..neeen.nn......', '...neNn.neen....', '....nN.neeen....',
    '.....N.neeNn....', '.....N..nN......', '.....N..N.......', '....GN..N.......',
    '...G.G..NG......', '.....G..G.G.....', '.....G..G..G....', '.....G..G.......'] },
  { day: '09-25', name: 'つきみだんご', note: 'じゅうごや', move: 'moon', grid: [
    '................', '......AAAA......', '......AWWA......', '.....AAWWAA.....',
    '....AWWAAWWA....', '....WWWaWWWa....', '..AAAAAAAAAAAA..', '..AWWAAWWAAWWA..',
    '..WWWaWWWaWWWa..', '..AWaAAWaAAWaA..', '.KKKKKKKKKKKKKK.', '.nnnnnnnnnnnnnn.',
    '..NNNNNNNNNNNN..', '...nnKKnnKKnn...', '...nnKKnnKKnn...', '...KKKKKKKKKK...'] },
  { day: '09-26', name: 'ウサギ', grid: [
    '..WW....', '.WpW....', '.WpW....', '.WpW....', '.WWWWWWW', '.WWWWWWW', 'WWWWWWWW', 'WWWKWWWW',
    'WWWKWWWW', 'WpWWWWWW', 'WWWWWWWP', '.WWWWWWK', '.WWWWWWW', '..WWWWWW', '....WWWW', '........'] },
  { day: '09-27', name: 'おつきさま', grid: [
    '................', '.....yyyy.......', '...yyyyy........', '..yyyyy.....y...',
    '.yyyyy.....yyy..', '.yyyy.......y...', 'yyyyy...........', 'yyyyy...........',
    'yyyyy...........', 'yyyyy.......y...', '.yyyy.......y...', '.yyyyy..........',
    '..yyyyy.........', '...yyyyy........', '.....yyyy.......', '................'] },
  { day: '09-28', name: 'ジャガイモ', grid: [
    '................', '................', '................', '....KKKKKKKK....',
    '...KnnnnnnnnK...', '..KnnnnnnnnnnK..', '.KnnNnnnnnnnnnK.', 'KnnnnnnnnnnnNnnK',
    'KnnnnnnnnnNnnnnK', 'KnnnnnnnnnnnnnnK', 'KnnNnnnnnnnnnnnK', '.KnnnnNnnnnnnnK.',
    '..KnnnnnnnnnnK..', '...KnnnnnnnnK...', '....KKKKKKKK....', '................'] },
  { day: '09-29', name: 'まねきねこ', note: 'まねきねこの日', grid: [
    '..KK.....KK.....', '.KOOK...KWWK.KK.', '.KOOWKKKWWWKKWWK', '.KOWWWWWWWWWKWWK',
    'KWWWKWWWKWWWKWWK', 'KWAWWWppWWWAKWWK', 'KWAWWKWWKWWAKWK.', '.KWWWWWWWWWWKK..',
    '..KRRRRyRRRRK...', '.KWWWWWyWWWWWK..', '.KWWKKKKKKWWWK..', '.KWWKyyyyKWWWK..',
    '.KWWKyYYyKWWWK..', '.KWWKyyyyKWWWK..', '.KWWWKKKKWWWWK..', '..KKKKKKKKKKK...'] },
  { day: '09-30', name: 'クッキー', grid: [
    '......oooo......', '....oonnnnoo....', '...onnnnnnnno...', '..onnnnnnnnnno..',
    '.onnnkknnnnnnno.', '.onnnnnnnnknnno.', 'onnnnnnknnnnnnno', 'onnknnnnnnnnnnno',
    'onnnnnnnkknnnnno', 'onnnnnnnnnnnnnno', '.onnnknnnnnnkno.', '.onnnnnnnnknnno.',
    '..onnnnnnnnnno..', '...onnnnnnnno...', '....oonnnnoo....', '......oooo......'] },
  /* ---------- 10がつ ---------- */
  { day: '10-01', name: 'ホイッスル', grid: [
    '................', '................', '................', '................',
    '......KKKKKKKKKK', '...KKKAKKKKAAAAA', '..KAAAAAAKKAAAAA', '.KAAAAAAAAAAAAAA',
    '.KAAaaAAAAAAAAAA', '.KAAaaAAAKKKKKKK', '.KAAaaAAAK......', '.KAAAAAAAK......',
    '..KAAAAAK.......', '...KKKKK........', '................', '................'] },
  { day: '10-02', name: 'どんぐり', grid: [
    '........', '.......K', '.......N', '....KKKK', '...KkNkN', '..KNkNkN', '..KkNkNk', '..KKKKKK',
    '..KOOOOO', '..KOoOOO', '..KOoOOO', '...KOOOO', '...KOOOO', '....KOOO', '.....KOO', '......KK'] },
  { day: '10-03', name: 'トロフィー', grid: [
    '........', '..yyyyyy', 'yyyyyyyy', 'y.yyyyyy', 'y.yyyyyy', '.yyyyyyy', '..yyyyyy', '...yyyyy',
    '.....yyy', '......yy', '......yy', '....YYYY', '...NNNNN', '...NNNNN', '...NNNNN', '........'] },
  { day: '10-04', name: 'イワシ', note: 'いわしの日', grid: [
    '................', '................', '................', '................',
    '................', '....KKKKKKKKK..K', '..KKBBBBBBBBBKKB', '.KBKBBBBBBBBBBBK',
    'KBBBBKBKBKBKBBK.', 'KaWWWWWWWWWWWWKB', '.KKaaaaaaaaaKK.K', '...KKKKKKKKK....',
    '................', '................', '................', '................'] },
  { day: '10-05', name: 'たまいれ', grid: [
    '................', '..KKKKKKKKKK....', '..KnNnNnNnNK.RR.', '...KnNnNnNK..RR.',
    '....KKKKKK......', '......NN........', '.RR...NN........', '.RR...NN........',
    '......NN...aa...', '......NN..aWWa..', '......NN..aWWa..', '......NN...aa...',
    '......NN........', '......NN........', '....KKKKKK......', '....KKKKKK......'] },
  { day: '10-06', name: 'いちょう', grid: [
    '................', '...oo.oooo.oo...', '.ooyyoyyyyoyyoo.', 'oyyyyyyyyyyyyyyo',
    'oyYyyyyYYyyyyYyo', '.oyYyyyYYyyyYyo.', '..oyYyyYYyyYyo..', '...oyYyYYyYyo...',
    '....oyYYYYyo....', '.....oyYYyo.....', '......oyyo......', '.......N........',
    '.......N........', '.......N........', '.......N........', '................'] },
  { day: '10-07', name: 'もみじ', grid: [
    '................', '.......KK.......', '......KRrK......', '......KRrK......',
    '.KKKKKKRrKKKKKK.', 'KRRRRRRRrRRRRRRK', '.KrrrrRRrRrrrrK.', '..KKRRrrrrRRKK..',
    '....KRRrrRRK....', '....KRrRRrRK....', '....KrrRRrrK....', '...KRrRNKRrRK...',
    '...KrKKN.KKrK...', '....K..N...K....', '.......N........', '.......N........'] },
  { day: '10-08', name: 'コウモリ', grid: [
    '........', '........', '........', '......K.', '......KK', 'K.....KK', 'KK...KKK', 'KKK.KKWK',
    'KKKKKKKK', '.KKKKKKK', '..KK.KKK', '...K..KK', '.......K', '........', '........', '........'] },
  { day: '10-09', name: 'はた', grid: [
    '..KK............', '..KKRRRRRRRR....', '..KKRRRRRRRRRR..', '..KKRRYYYYRRRRR.',
    '..KKRYYYYYYRRRR.', '..KKRRYYYYRRRRR.', '..KKRRRRRRRRRR..', '..KKRRRRRRRR....',
    '..KK............', '..KK............', '..KK............', '..KK............',
    '..KK............', '.KKKK...........', 'KKKKKK..........', 'GGGGGGGGGGGGGGGG'] },
  { day: '10-10', name: 'めがね', note: 'めのあいごデー', grid: [
    '................', '................', '................', '................',
    '................', '.KKKKK....KKKKK.', 'KLLLWLKKKKLLLWLK', 'KLLWLLK..KLLWLLK',
    'KLLLLLK..KLLLLLK', 'KLLLLLK..KLLLLLK', '.KKKKK....KKKKK.', '................',
    '................', '................', '................', '................'] },
  { day: '10-11', name: 'リンゴ', grid: [
    '........NN......', '.......NN.GGG...', '.......N.GGGGG..', '....RRRR.GGGG...',
    '..RRRRRRRRRRRR..', '.RRRRWWRRRRRRRR.', '.RRRWWRRRRRRRRR.', 'RRRRRRRRRRRRRRRR',
    'RRRRRRRRRRRRRRRR', 'RRRRRRRRRRRRRRRR', 'RRRRRRRRRRRRRRRR', '.RRRRRRRRRRRRRR.',
    '.RRRRRRRRRRRRRR.', '..RRRRRRRRRRRR..', '...RRRR..RRRR...', '................'] },
  { day: '10-12', name: 'マラカス', grid: [
    '...KKK.....KK...', '..KRRyK...KGyK..', '.KRRyRRK.KGyyGK.', 'KRRyRRyRKGyyGyyK',
    'KRyRRyRRKyyGyyGK', 'KyRRyRRyKyGyyGyK', '.KRyRRyKKNyyGyK.', '..KRRyNNNNKGyK..',
    '...KKKKNNK.KK...', '......KNNK......', '.....KNKKNK.....', '....KNNKKNNK....',
    '....KNK..KNK....', '...KNK....KNK...', '..KNK......KNK..', '...K........K...'] },
  { day: '10-13', name: 'さつまいも', note: 'さつまいもの日', grid: [
    '................', '...............N', '...............N', '.........KKKKK..',
    '........KVVVuVK.', '......KKVuVVVuK.', '.....KuPVVuVVuK.', '....KVPuVVuuVK..',
    '...KuPVuuVVuK...', '..KVuuVVuVVK....', '.KuVVuVVVuK.....', '.KuVVVuVKK......',
    '.KVuVVVK........', '..KKKKK.........', 'N...............', '................'] },
  { day: '10-14', name: 'しんかんせん', note: 'てつどうの日', grid: [
    '................', '................', '................', '................',
    '................', '.......WWWWWWWWW', '....WWWWWWWWWWWW', '..WWLLLWLLWLLWLL',
    '.WWWWWWWWWWWWWWW', 'WWWWWWWWWWWWWWWW', 'BBBBBBBBBBBBBBBB', '.WWWWWWWWWWWWWWW',
    '...KK....KK....K', 'AAAAAAAAAAAAAAAA', '................', '................'] },
  { day: '10-15', name: 'クマ', grid: [
    '........', '.NNN....', 'NnnNNNNN', 'NnNNNNNN', '.NNNNNNN', '.NNNNNNN', 'NNNNNNNN', 'NNNKNNNN',
    'NNNKNNNN', 'NNNNNnnn', 'NNNNnnKK', '.NNNnnnn', '.NNNNnnn', '..NNNNNN', '....NNNN', '........'] },
  { day: '10-16', name: 'いね', grid: [
    '................', '...Yy..Yy..Yy...', '...Yy..Yy..Yy...', '....Yy..Yy..Yy..',
    '....Yy..Yy..Yy..', '.....Yy..Yy..Yy.', '...GGYyGGYyGGYy.', '...G...G...G....',
    '...G...G...G....', '...G...G...G....', '...G...G...G....', '...G...G...G....',
    '...G...G...G....', '...G...G...G....', '...G...G...G....', 'NNNNNNNNNNNNNNNN'] },
  { day: '10-17', name: 'キノコ', grid: [
    '................', '.....rrrrrr.....', '...rrRRRRRRrr...', '..rRRWWRRRRRRr..',
    '.rRRWWWRRRWWRRr.', '.rRRRWWRRRRWWRr.', 'rRWWRRRRRRRRRRRr', 'rRWWRRRWWRRRRRRr',
    'rRRRRRRWWRRRRRRr', '.rrrrrrrrrrrrrr.', '.....aWWWWa.....', '.....aWWWWa.....',
    '....aWWWWWWa....', '....aWWWWWWa....', '.....aaaaaa.....', '................'] },
  { day: '10-18', name: 'ブーツ', grid: [
    '................', '..KKKKKK........', '..KWWWWK........', '..KNNNNK........',
    '..KNNNNK........', '..KNNNNK........', '..KNNNNK........', '..KNNNNK........',
    '..KNNNNKKKK.....', '..KNNNNNNNNKK...', '..KNNNNNNNNNNK..', '..KkkkkkkkkkkkK.',
    '..KkkK.KKKKKKK..', '..KKKK..........', '................', '................'] },
  { day: '10-19', name: 'ハンバーグ', grid: [
    '................', '................', '................', '................',
    '....KKKKKKK.....', '...KrrrrrrrK....', '..KrrRrrrRrrK...', '..KNNNNNNNNNK.GG',
    '.aKkNNNNNNNkKGGG', 'aaaKKKKKKKKKaOOa', 'aaaaaaaaaaaaaaaa', '.aaaaaaaaaaaaaa.',
    '................', '................', '................', '................'] },
  { day: '10-20', name: 'コアラ', grid: [
    '........', 'AAA.....', 'AWWA....', 'AWWAAAAA', 'AAAAAAAA', '.AAAAAAA', '.AAKAAAA', '.AAAAAKK',
    '.AAAAKKK', '.AAAAKKK', '.AAAAAKK', '..AAAAAA', '...AAAAA', '.....AAA', '........', '........'] },
  { day: '10-21', name: 'ミノムシ', grid: [
    '.......K', '.......K', '.......K', '......kN', '.....kNn', '.....NnN', '....kNkn', '....nNNk',
    '....NkNn', '....kNnN', '....NnkN', '.....NkN', '.....kNn', '......Nk', '.......k', '........'] },
  { day: '10-22', name: 'まほうのつえ', grid: [
    '.....K..........', '....KyK.....W...', '....KyK....W.W..', '.KKKyyyKKK..W...',
    'KyyyyyyyyyK.....', '.KKyyyyyKK......', '..KyyyyyK....W..', '..KyyyyyK.......',
    '..KyKKKyK.......', '.W.K...KNK......', '........KNK.....', '.........KNK....',
    '....P.....KNK...', '...........KNK..', '............KNK.', '.............KNK'] },
  { day: '10-23', name: 'クモのす', grid: [
    '.......a........', '......aaaa......', '..a.aaaa.aaa.a..', '...a...aa...a...',
    '..a.aaaa.aaa.a..', '..a.aa.aa.aa.a..', '.aa.a.a.aa.a.aa.', '.a.a.a.aa.a.a.a.',
    'aaaaaaaaaaKaaKaa', '.aa.a.a.aaKKKaa.', '..a.aa.aa.aKKK..', '..a.aaa.aaKa.K..',
    '...a...aa...a...', '..a.aaa.aaaa.a..', '......aaaa......', '........a.......'] },
  { day: '10-24', name: 'ドーナツ', grid: [
    '......NNNN......', '....NNnnnnNN....', '..NNPPPPPPPPNN..', '..NPPyPPPWPPPN..',
    '.NnPPPLNNPPPgnN.', '.NnWPPN..NPPPnN.', 'NnnPPN....NPLnnN', 'NnPyPN....NPPPnN',
    'NPPPPN....NPPyPN', '.NPPPN....NPPPN.', '.NPPLPNNNNPWPPN.', '.NnPPPPPPPPPPnN.',
    '..NnnPPyPLPnnN..', '...NNnPPPPnNN...', '.....NNNNNN.....', '................'] },
  { day: '10-25', name: 'キャンドル', grid: [
    '.......y', '......yy', '......yO', '.......K', '.....KKK', '.....KRR', '.....KRR', '.....KRR',
    '.....KRR', '.....KRR', '.....KRR', '.....KRR', '..KKKKKK', '.KyyyyyY', '..KKKKKK', '........'] },
  { day: '10-26', name: 'カキ', note: 'かきの日', grid: [
    '................', '.......NN.......', '.......DD.......', '....DDDKKDDD....',
    '...KKODDDDOKK...', '..KOOOOOOOOOOK..', '.KOOOOOOOOOOOOK.', 'KOOOOOOOOOOOOOOK',
    'KOOOOOOOOOOOOOOK', 'KOOOOOOOOOOoOOOK', 'KOOOOOOOOoooooOK', 'KOOOOOOOOoooooOK',
    '.KOOOOOOooooooK.', '..KOOOOOOooooK..', '...KKOOOOooKK...', '.....KKKKKK.....'] },
  { day: '10-27', name: 'ルーペ', grid: [
    '....KKKKK.......', '...KAAAAAK......', '..KAAlllAAK.....', '.KAlWWllllAK....',
    'KAAWllllllAAK...', 'KAlllllllllAK...', 'KAlllllllllAK...', 'KAlllllllllAK...',
    'KAAlllllllAAK...', '.KAlllllllAK....', '..KAAlllAAkk....', '...KAAAAAKkkk...',
    '....KKKKK..kkk..', '............kkk.', '.............kkk', '..............k.'] },
  { day: '10-28', name: 'パンダ', note: 'パンダが 日本に 来た日', grid: [
    '........', '.KKK....', 'KKKKWWWW', 'KKWWWWWW', '.WWWWWWW', '.WWWWWWW', 'WWKKKWWW', 'WKKWKWWW',
    'WKKKKWWW', 'WWKKWWWW', 'WWWWWWKK', '.WWWWWWK', '.WWWWWWW', '..WWWWWW', '....WWWW', '........'] },
  { day: '10-29', name: 'まじょのぼうし', grid: [
    '..........K.....', '.........KuK....', '........KuuK....', '.......KuuuK....',
    '......KuuuuK....', '......KuuuuuK...', '.....KuuuuuuK...', '.....KyyyyyyyK..',
    '....KuuuuuuuuK..', '.KKuuuuuuuuuuKK.', 'KuuuuuuuuuuuuuuK', '.KKKKKKKKKKKKKK.',
    '................', '................', '................', '................'] },
  { day: '10-30', name: 'おばけ', grid: [
    '........', '.....aaa', '...aaWWW', '..aWWWWW', '.aWWWWWW', '.aWWKKWW', 'aWWWKKWW', 'aWWPWWWK',
    'aWWWWWWW', 'aWWWWWWW', 'aWWWWWWW', 'aWWWWWWW', 'aWWWWWWW', 'aWWaaWWa', '.aa..aa.', '........'] },
  { day: '10-31', name: 'かぼちゃおばけ', note: 'ハロウィン', grid: [
    '.......G', '.......G', '...OOOOO', '.OOOOOOO', 'OOOOOOOO', 'OOOKOOOO', 'OOKKOOOO', 'OOOOOOOK',
    'OOOOOOOO', 'OOKKKKKK', 'OOOKKOKK', '.OOOOOOO', '..OOOOOO', '....OOOO', '........', '........'] },
  /* ---------- 11がつ ---------- */
  { day: '11-01', name: 'イヌ', note: 'イヌの日', grid: [
    '........', '.NNN....', 'NNNNnnnn', 'NNNnnnnn', 'NNnnnnnn', 'NNnnKnnn', 'NNnnKnnn', 'NNnnnnnn',
    '.NnnnnWW', '..nnnWWK', '..nnnWWW', '...nnnWP', '....nnnn', '........', '........', '........'] },
  { day: '11-02', name: 'まつぼっくり', grid: [
    '................', '......KKKK......', '....KKnkkNKK....', '...KnNkNNkNNK...',
    '...KkkNkkNkkK...', '..KNkkNkkNkkNK..', '..KkNNkNnkNNkK..', '..KNkknkkNkkNK..',
    '.KkNkkNkknkkNkK.', '.KnkNNknNkNNkNK.', '..KNkkNkkNkkNK..', '..KnkkNkkNkkNK..',
    '..KkNNkNNkNnkK..', '...KkkNkknkkK...', '...KkkNkkNkkK...', '....KKkNNkKK....'] },
  { day: '11-03', name: 'パレット', note: 'ぶんかの日', grid: [
    '................', '................', '....KKKKKKKK....', '..KKnnnyynnnKK..',
    '.KnnRnnyynnBnnK.', '.KnRRRnyynBBBnK.', 'KnnnRnnnnnnBnnnK', 'KnnnnnnnnnnnnnnK',
    'KnnGGnnnnnnnnnnK', 'KnnGGnnnnnnnnnnK', 'KnnGGnnnnnKKnnnK', '.KnnnnWWnnKKnnK.',
    '.KnnnnWWnnKKnnK.', '..KKnnnnnnnnKK..', '....KKKKKKKK....', '................'] },
  { day: '11-04', name: 'ピアノ', grid: [
    '................', '................', 'KKKKKKKKKKKKKKKK', 'KkkkkkkkkkkkkkkK',
    'KkkkknnnnnnkkkkK', 'KkkkkkkkkkkkkkkK', 'KKKKKKKKKKKKKKKK', 'KWKKKKaWKKKKKKaK',
    'KWKKKKaWKKKKKKaK', 'KWKKKKaWKKKKKKaK', 'KWKKKKaWKKKKKKaK', 'KWaWaWaWaWaWaWaK',
    'KWaWaWaWaWaWaWaK', 'KWaWaWaWaWaWaWaK', 'KKKKKKKKKKKKKKKK', '................'] },
  { day: '11-05', name: 'セーター', grid: [
    '........', '...KKKK.', '.KKRRRRK', 'KRRRRRRR', 'KRRRRRRR', 'KRKRRRRR', 'KRKWWWWW', 'KRKWRWWR',
    'KRKWWWWW', 'KRKRRRRR', 'KRKRRRRR', 'KrKrrrrr', 'KKKKKKKK', '........', '........', '........'] },
  { day: '11-06', name: 'スズメ', grid: [
    '................', '................', '................', '....KKKK........',
    '...KNNNNK.......', '..KNNNNNNK......', '.KNKNNNNNNK.....', 'kKWWWKNNNkNK....',
    '..KWWWNNkNkNKK..', '..KeeeeNNkNkNNKK', '...KeeeeNNNNKK..', '....KKKKKKKK....',
    '......K..K......', '.....KK.KK......', '................', '................'] },
  { day: '11-07', name: 'なべ', note: 'なべの日', grid: [
    '...a..a.', '....a..a', '......KK', '.....Knn', '...KKKKK', '..KNNNNN', '.KNNNNNN', 'KKKKKKKK',
    'KKkkkkkk', 'KkKkkkkk', '.KKkkkkk', '..Kkkkkk', '...KKKKK', '........', '........', '........'] },
  { day: '11-08', name: 'ハリネズミ', grid: [
    '................', '................', '................', '......K.K.K.K...',
    '....KKkKkKkKkK..', '...KkNkNkNkNkNK.', '..KeeKkNkNkNkNkK', '.KeKeeKNkNkNkNkK',
    'KKeeeeeKNkNkNkNK', '.KeeeeeeKNNNNNK.', '..KKeeeKKKKKKK..', '....K..K..K.K...',
    '................', '................', '................', '................'] },
  { day: '11-09', name: 'しょうぼうしゃ', note: '119ばんの日', grid: [
    '................', '................', '..AAAAAAAAAA..R.', '..AaAaAaAaAA....',
    '.KKKKKKKKKKKKKK.', '.KRRRRRRRRRKLLK.', '.KRRWWRRRRRKLLKK', '.KRRRRRRRRRRRRRK',
    '.KWWWWWWWWWWWWWK', '.KRRRRRRRRRRRRRK', '.KKKKKKKKKKKKKKK', '...KAK....KAK...',
    '....K......K....', '................', '................', '................'] },
  { day: '11-10', name: 'トイレットペーパー', grid: [
    '................', '................', '....KKKKKKKKKK..', '..KKWWWWWWWWWWK.',
    '.KWWWWWWWWWWWWK.', 'KWWaaWaaWWWWWWK.', 'KWaWWWWWaWWWWWK.', 'KWaWAAAWaWWWWWK.',
    'KWaWAAAWaWWWWWK.', 'KWaWWWWWaWWWWWK.', 'KWWaaWaaWWWWWWK.', '.KWWWWWWWaWWWaK.',
    '..KKWWWaaaWWWaK.', '....KKKKKKaaaK..', '.........KWWWK..', '.........KWWWK..'] },
  { day: '11-11', name: 'サイコロ', grid: [
    '................', '...KKKKKKKKKKKK.', '..KaaaaaaaaaaKK.', '.KKKKKKKKKKKKaK.',
    '.KWWWWWWWWWWKaK.', '.KWKKWWWWKKWKaK.', '.KWKKWWWWKKWKaK.', '.KWWWWWWWWWWKaK.',
    '.KWWWWKKWWWWKaK.', '.KWWWWKKWWWWKaK.', '.KWWWWWWWWWWKaK.', '.KWKKWWWWKKWKaK.',
    '.KWKKWWWWKKWKaK.', '.KWWWWWWWWWWKK..', '.KKKKKKKKKKKK...', '................'] },
  { day: '11-12', name: 'ピザ', grid: [
    '......NNNN......', '....NNnnnnNN....', '...NnyyyyyynN...', '..NnyryGyyyynN..',
    '.NnyRRryyyRRynN.', '.NyyRRyyyrRRyyN.', 'NnyyyyyyyyryyynN', 'NnyyyyyyyyyyGynN',
    'NnyyyGyyyyyyyynN', 'NnyrryyyyyyryynN', '.NyRRryyGyRRryN.', '.NnrryyrryRRynN.',
    '..NnyyyRRyyynN..', '...NnyyRRyynN...', '....NNnnnnNN....', '......NNNN......'] },
  { day: '11-13', name: 'アライグマ', grid: [
    '........', '.KK.....', 'KaAK.KKK', 'KAAKKAAA', '.KWWWAAA', 'KAKKKKAA', 'KAKWKKAW', 'KAAKKWWW',
    '.KAAWWWK', '..KAWWWW', '...KKKKK', '........', '........', '........', '........', '........'] },
  { day: '11-14', name: 'アップルパイ', grid: [
    '................', '................', '................', '..........KKKK..',
    '........KKnnnoK.', '......KKnynynoK.', '....KKnnnnnnnoK.', '..KKnynynynynoK.',
    'KKnnnnnnnnnnnoK.', 'KnyyyyyyyyyyyoK.', 'KyyYyyyYyyyYyoK.', 'KnnnnnnnnnnnnoK.',
    'KKKKKKKKKKKKKKK.', '................', '................', '................'] },
  { day: '11-15', name: 'ちとせあめ', note: 'しちごさん', grid: [
    '......KK.KK.....', '.....KRRKWWK....', '.....KRRKWWK....', '.....KRRKWWK....',
    '...KKKRRKWWKK...', '..KRRRRRRRRRRK..', '..KRRRRRRRRRRK..', '..KWWWWWWWWWWK..',
    '..KWWWWWWRRRWK..', '..KWWGGGWWWWWK..', '..KWGGGGGWWWWK..', '..KWWGGGWWOWWK..',
    '..KWWWWWWOOOWK..', '..KWWWWWWOOOWK..', '..KWWWWWWWWWWK..', '..KWWWWWWWWWWK..'] },
  { day: '11-16', name: 'ヒツジ', grid: [
    '........', '...WW.WW', '..WWWWWW', '.WWWWWWW', 'NNWWnnnn', 'NNnnnnnn', '..nnKnnn', '..nnnnnn',
    '...nnnnn', '...nnnnP', '....nnnn', '.....nnn', '........', '........', '........', '........'] },
  { day: '11-17', name: 'おうち', grid: [
    '........', '.......R', '......RR', '.....RRR', '....RRRR', '...RRRRR', '..RRRRRR', '.RRRRRRR',
    'RRRRRRRR', '.nnnnnnn', '.nLLnnNN', '.nLLnnNN', '.nnnnnNN', '.nnnnnNN', 'GGGGGGGG', '........'] },
  { day: '11-18', name: 'たまねぎ', grid: [
    '.......N', '.......N', '......No', '.....Koo', '....KoOo', '...KoOoo', '..KoOooo', '.KooOooo',
    '.KoOoooo', '.KoOoooo', '.KooOooo', '..KooOoo', '...KKooo', '....KKKK', '.....n.n', '....n..n'] },
  { day: '11-19', name: 'ゾウ', grid: [
    '........', '........', '....AAAA', 'AA.AAAAA', 'AAAAAAAA', 'AAAAAAAA', 'AaaAKAAA', 'AaaAAAAA',
    'AaaAAAAA', 'AAAAAAAA', '.AA...AA', '......AA', '......AA', '......AA', '........', '........'] },
  { day: '11-20', name: 'ピーナッツ', grid: [
    '........', '....KKKK', '...Knnnn', '..Knnnen', '..Knnnnn', '..Knennn', '...Knnnn', '....Knnn',
    '...Knnnn', '..Knnenn', '..Knnnnn', '..Knnnen', '...Knnnn', '....KKKK', '........', '........'] },
  { day: '11-21', name: 'パソコン', grid: [
    '................', '..KKKKKKKKKKKK..', '..KAAAAAAAAAAK..', '..KALLLLLLLLAK..',
    '..KALWWLLLLLAK..', '..KALWWLLLLLAK..', '..KALLLLLLLLAK..', '..KAAAAAAAAAAK..',
    '..KKKKKKKKKKKK..', '.KaaaaaaaaaaaaK.', 'KaAaAaAaAaAaAaaK', 'KaaaaaaaaaaaaaaK',
    'KKKKKKKKKKKKKKKK', '................', '................', '................'] },
  { day: '11-22', name: 'かぎ', grid: [
    '................', '................', '................', '................',
    '................', '..YYYY..........', '.YY..YY.........', '.Y....YYYYYYYYYY',
    '.Y....YYYYYYYYYY', '.YY..YY.....YY.Y', '..YYYY......YY..', '................',
    '................', '................', '................', '................'] },
  { day: '11-23', name: 'ハンマー', note: 'きんろうかんしゃの日', grid: [
    '................', '................', '...KKKKKKKKK....', '..KAAAAAAAAAK...',
    '..KAaAAAAAAAKK..', '..KAAAAAAAAAK...', '...KKKKNNKKK....', '......KNNK......',
    '......KNNK......', '......KNNK......', '......KNNK......', '......KNNK......',
    '......KNNK......', '......KNNK......', '......KNNK......', '......KKKK......'] },
  { day: '11-24', name: 'バイオリン', grid: [
    '.......K', '......Kk', '......Kk', '......Kk', '......Kk', '....KKoa', '...Koooa', '...Koooa',
    '....Kooa', '...Kokoa', '..Kooooa', '..Kooooa', '..KooooK', '...KoooK', '....KKKK', '........'] },
  { day: '11-25', name: 'ホタテ', grid: [
    '................', '....KKKKKKKK....', '..KKyOOOyyyOKK..', '.KOyyyOOyyOOOyK.',
    'KOOyyyOOyyOOOyyK', 'yOOOyyOOyyOOyyyO', 'yyOOyyOOyyOOyyOO', 'yyyOOyyOyOOyyOOO',
    'OyyOOyyOyOOyyOOy', 'OOyyOOyOyOyyOOyy', 'OOOOyOyOyOyOyyyy', 'KKKOOyOyOyOyyKKK',
    '...KOOOyOyyOK...', '...KOOOOOOOOK...', '...KOOOOOOOOK...', '....KKKKKKKK....'] },
  { day: '11-26', name: 'おふろ', note: 'いいふろの日', grid: [
    '.a..a...........', '..a..a..........', '.a..a.....KKK...', '.........KKKKK..',
    '..KKKK..KKyyyKK.', '.KWWWWKKOOyKyKK.', 'KWWWWWK.KKyyyyWK', 'KWWWWWWKKyyyyyKK',
    'LLWWLWWLLLLLLLWL', 'WWWWWWWWWWWWWWWW', 'WWWWWWWWWWWWWWWW', 'aaaaaaaaaaaaaaaa',
    'KaaaaaaaaaaaaaaK', 'KKKKKKKKKKKKKKKK', '...K........K...', '................'] },
  { day: '11-27', name: 'ロボット', grid: [
    '.......R', '.......A', '...AAAAA', '...AAAAA', '...AALLA', '...AAAAA', '...AARRR', '...AAAAA',
    '..BBBBBB', 'AABBBByy', 'A.BBBBBB', 'A.BBBBBB', '..BBBBBB', '....AA..', '...AAA..', '........'] },
  { day: '11-28', name: 'シカ', grid: [
    'N.N.....', 'N.N.N...', '.NNN....', '...NN...', 'KnK.KNNN', '.KnKNNNN', '..KNNNNN', '..KNKNNN',
    '...KNNNN', '....KNNe', '....KNee', '.....KeK', '......KK', '........', '........', '........'] },
  { day: '11-29', name: 'ほねつきにく', note: 'いいにくの日', grid: [
    '.............Wa.', '............aWWa', '.......KKKKaWWW.', '.....KKNNNNKWWa.',
    '....KNNNNNNNK...', '...KNNNoNNNNNK..', '..KNNooooNNNNK..', '..KNNooooNNNNK..',
    '..KNNNoNNNNNNK..', '..KNNNNNNNNNNK..', '..KNNNNNNNNNK...', '.aaWNNNNNNNK....',
    '.WWWKNNNNKK.....', 'aWWa.KKKK.......', '.WWa............', '................'] },
  { day: '11-30', name: 'ポインセチア', grid: [
    '........', '....KK..', '...KRRK.', '...KRRRK', '...KRRRR', '...KKRRR', '.KKRRRRR', 'KRRRRRRy',
    'KRRRRRRy', '.KKRRRRR', '...KKRRR', '...KRRRR', '...KRRRK', '...KRRK.', '....KK..', '........'] },
  /* ---------- 12がつ ---------- */
  { day: '12-01', name: 'ポップコーン', note: 'えいがの日', grid: [
    '...WW.WW', '..WeWWeW', '.WWWeWWW', '.WeWWWeW', '.KKKKKKK', '.KRRWWRR', '.KRRWWRR', '..KRWWRR',
    '..KRWWRR', '..KRWWRR', '..KRWWRR', '...KWWRR', '...KWWRR', '...KKKKK', '........', '........'] },
  { day: '12-02', name: 'カレンダー', grid: [
    '................', '...K..K..K..K...', '.KKKKKKKKKKKKKK.', '.KRRRRRRRRRRRRK.',
    '.KRRRRRRRRRRRRK.', '.KWWWWWWWWWWWWK.', '.KWAWAWAWAWAWWK.', '.KWWWWWWWWWWWWK.',
    '.KWAWAWAWAWAWWK.', '.KWWWWWWWWWWWWK.', '.KWAWAWAWRWAWWK.', '.KWWWWWWWWWWWWK.',
    '.KWAWAWAWAWAWWK.', '.KWWWWWWWWWWWWK.', '.KKKKKKKKKKKKKK.', '................'] },
  { day: '12-03', name: 'ミカン', note: 'みかんの日', grid: [
    '........', '.....GGN', '....OOOO', '..OOOOOO', '.OOWOOOO', '.OWOOOOO', 'OOOOOOOO', 'OOOOOOOO',
    'OOOOOOOO', 'OOOOOOOO', 'OOOOOOOO', '.OOOOOOO', '.OOOOOOO', '..OOOOOO', '....OOOO', '........'] },
  { day: '12-04', name: 'ネギ', grid: [
    '.GG.....', '..GG....', '..GGG...', '...GGG..', '....GGGG', '.....GgG', '......Gg', '......gW',
    '......aW', '......aW', '......aW', '......aW', '......aW', '......aW', '.....n.n', '....n..n'] },
  { day: '12-05', name: 'トナカイ', grid: [
    'N...N...', 'N.N.N...', 'NNNNN...', '..NN....', 'KK..KKKK', 'KnKKNNNN', '.KKNNNNN', '...KNKNN',
    '...KNNNN', '....KNNn', '....KNnn', '....KnRR', '.....KKK', '........', '........', '........'] },
  { day: '12-06', name: 'キャンディケイン', grid: [
    '....KKKKKKK.....', '...KRWWRRWWK....', '..KRWWRRWWRK....', '..KWWRRKWRRWK...',
    '..KWRRK.KRWWK...', '..KRRK..KWWRK...', '...KK...KWRRK...', '........KRRWK...',
    '........KRWWK...', '........KWWRK...', '........KWRRK...', '........KRRWK...',
    '........KRWWK...', '........KWWRK...', '........KWRRK...', '........KRRWK...'] },
  { day: '12-07', name: 'リース', grid: [
    '.....DDDDDD.....', '....DGGGGGDD....', '...DGRDGGGGGD...', '..DGGGGGGRGGGD..',
    '.DGGGDGGGGGGRGD.', 'DDGGGGDDDDGGGGGD', 'DRGGDD....DDGGGD', 'DGGGGD....DGGGRD',
    'DGGDGD....DGGGGD', 'DRGGGD....DGGDGD', 'DGDGGGDDDDGGGGGD', '.DGGGRRGGRRGDRD.',
    '..DGGGRrrRGGGD..', '...DDRRGGRRDD...', '....DGRDGRGD....', '.....RDDDDR.....'] },
  { day: '12-08', name: 'ベル', grid: [
    '.....RRR', '......RR', '......yy', '.....yyy', '....yyyy', '....yyyy', '...yyyyy', '...yyyyy',
    '...yyyyy', '..yyyyyy', '.yyyyyyy', 'YYYYYYYY', '......NN', '........', '........', '........'] },
  { day: '12-09', name: 'どせい', grid: [
    '........', '........', '........', '.....yyy', '....yyyy', '...yyyyy', '...yyyyy', 'nnnnnnnn',
    '.nnnnnnn', '...yyyyy', '....yyyy', '.....yyy', '........', '........', '........', '........'] },
  { day: '12-10', name: 'メダル', grid: [
    '...BBB....RRR...', '....BBB..RRR....', '.....BBBRRR.....', '......BBRR......',
    '.....KKKKKK.....', '....KyyyyyyK....', '...KyyyyyyyyK...', '...KyyyYYyyyK...',
    '...KyyYYYYyyK...', '...KyyyYYyyyK...', '...KyyyyyyyyK...', '....KyyyyyyK....',
    '.....KKKKKK.....', '................', '................', '................'] },
  { day: '12-11', name: 'サンタのぼうし', grid: [
    '................', '...........aWa..', '.......KKKKWWW..', '.....KRRRRRK....',
    '....KRRRRRRK....', '....KRRRRRRK....', '...KRRRRRRRRK...', '...KRRRRRRRRK...',
    '..KRRRRRRRRRRK..', '..KRRRRRRRRRRK..', '.KWWWWWWWWWWWWK.', '.KWWaWWWaWWWaWK.',
    '.KKKKKKKKKKKKKK.', '................', '................', '................'] },
  { day: '12-12', name: 'ふで', note: 'かんじの日', grid: [
    '.......KK.......', '......KyyK......', '......KyyK......', '......KnnK......',
    '......KnnK......', '......KnnK......', '......KnnK......', '......KnnK......',
    '......KnnK......', '......KnnK......', '......KKKK......', '......KKKK......',
    '......KKKK......', '.......KK.......', '.......KK.......', '.......K........'] },
  { day: '12-13', name: 'ほうき', grid: [
    'KNNK............', 'KNNNK...........', '.KNNNK..........', '..KNNNK.........',
    '...KNNNK........', '....KNNNK.......', '.....KNNNK......', '......KNNNK.....',
    '.......KRRK.....', '.......KRRRKKK..', '........KRYyyYKK', '.........KYyYyYY',
    '.........KYYYyYy', '.........KYyYYyY', '..........KYYyYy', '..........KYyYyY'] },
  { day: '12-14', name: 'スノーボード', grid: [
    '.W.......W...W..', '...W..W.......W.', 'W.......W..W....', '................',
    '................', '....KKK...KKK...', '....KBK...KBK...', '....KAK...KAK...',
    '...KBBK..KBBK...', 'K.KBBBKKKBBBK..K', 'KRKKKKKKKKKKKKRK', '.KRRRRyyyyRRRRK.',
    '..KKKKKKKKKKKK..', 'W.W..........W.W', 'aWWWaWWWWaWWWWWa', 'WWWWWWWWWWWWWWWW'] },
  { day: '12-15', name: 'はがき', grid: [
    '................', '..KKKKKKKKKKKK..', '..KWWWWWWWWWWK..', '..KGGWRWRWRWRK..',
    '..KGGWWWWWWWWK..', '..KWWWWWWWWWWK..', '..KWWWaWWaWWWK..', '..KWWWaWWaWWWK..',
    '..KWWWaWWaWWWK..', '..KWWWaWWaWWWK..', '..KWWWaWWaWWWK..', '..KWWWWWWaWWWK..',
    '..KWWWWWWWWWWK..', '..KKKKKKKKKKKK..', '................', '................'] },
  { day: '12-16', name: 'でんわ', note: 'でんわの日', grid: [
    '................', '................', '..KKKKKKKKKKKK..', '.KRRRRRRRRRRRRK.',
    'KRRKKKKKKKKKKRRK', 'KKK..........KKK', '....KKKKKKKK....', '...KRRRRRRRRK...',
    '..KRRRKKKKRRRK..', '..KRRKWAWWKRRK..', '.KRRRKWKKWKRRRK.', '.KRRRKWAWWKRRRK.',
    '.KRRRRKKKKRRRRK.', '.KKKKKKKKKKKKKK.', '................', '................'] },
  { day: '12-17', name: 'ひこうき', note: 'ひこうきの日', grid: [
    '.......B', '.......W', '.......W', '.......W', '......WW', '....WWWW', '.WWWWWWW', 'WWWWWWWW',
    'BB.....W', '.......W', '.......W', '.....WWW', '....BWWW', '.......W', '........', '........'] },
  { day: '12-18', name: 'エビフライ', grid: [
    '................', '............RRR.', '............RRR.', '............RRR.',
    '.........KKK.R..', '.......KKnonK...', '.....KKnnnnonK..', '....KnnonnnnK...',
    '...KnnnnonnnK...', '..KnonnnnonK....', '.KnnnonnnnK.....', '.KnnnnonnK......',
    '.KonnnnKK.......', '..KKKKK.........', '................', '................'] },
  { day: '12-19', name: 'かまくら', grid: [
    '........', '........', '........', '....aaaa', '..aaWWWW', '.aWWWWWW', 'aWWWWWWW', 'aWWWWWKK',
    'aWWWWKkk', 'aWWWWKkO', 'aWWWWKkk', 'aWWWWKkO', 'WWWWWWWW', 'aaaaaaaa', '........', '........'] },
  { day: '12-20', name: 'スノードーム', grid: [
    '......KKKK......', '....KKllllKK....', '...KlWllllllK...', '..KlllllllWllK..',
    '..KllllWlllllK..', '.KlWlllGGlllllK.', '.KlllllGGlllWlK.', '.KllllGGGGllllK.',
    '.KllWlGGGGllllK.', '.KlllGGGGGGlllK.', '..KllGGGGGGllK..', '...KlllNNlllK...',
    '...NNllllllNN...', '..NNNNNNNNNNNN..', '..kkkkkkkkkkkk..', '.KKKKKKKKKKKKKK.'] },
  { day: '12-21', name: 'かぼちゃ', grid: [
    '........', '........', '.......N', '.....KKN', '...KKDDG', '..KGDDDG', '.KDGDDDG', 'KDDGDDDG',
    'KDDGDDDG', 'KDDGDDDG', 'KDDGDDDG', 'KDDGDDDG', '.KDGDDDG', '..KGDDDG', '...KKDDG', '.....KKK'] },
  { day: '12-22', name: 'ゆず', note: 'とうじの ころ', grid: [
    '..........G.....', '........GGG.....', '.......N.GGG....', '.....KKNKKK.....',
    '....KyYyyyyK....', '...KYyyyyyyYK...', '..KyyyyyyYyyyK..', '.KyyyyyYyyyyyyK.',
    '.KyyyYyyyyyyYyK.', '.KyYyyyyyyYyyyK.', '.KyyyyyyYyyyyyK.', '.KyyyyYyyyyyyYK.',
    '..KyYyyyyyyYyK..', '...KyyyyyYyyK...', '....KyyYyyyK....', '.....KKKKKK.....'] },
  { day: '12-23', name: 'くつした', grid: [
    '................', '...KKKKKK.......', '...KWWWWK.......', '...KWaWaK.......',
    '...KKKKKK.......', '...KRRRRK.......', '...KRRRRK.......', '...KRRRRK.......',
    '...KRRRRK.......', '...KRRRRRKK.....', '...KRRRRRRRKK...', '...KRRRRRRRRRK..',
    '....KWRRRRRWWK..', '.....KKKKKKKK...', '................', '................'] },
  { day: '12-24', name: 'ケーキ', note: 'クリスマスイブ', grid: [
    '........', '.......G', '......RR', '.....RRR', '..WWWWWW', '.WWWWWWW', 'WWWWWWWW', 'yyyyyyyy',
    'yyyyyyyy', 'WWWWWWWW', 'WRRWRRWR', 'yyyyyyyy', 'yyyyyyyy', 'WWWWWWWW', 'AAAAAAAA', '........'] },
  { day: '12-25', name: 'クリスマスツリー', note: 'クリスマス', grid: [
    '.......y', '......yy', '......GG', '.....GGG', '....GRGG', '...GGGGG', '....GGGG', '...GGGyG',
    '..GGGGGG', '.GRGGGGG', '...GGLGG', '.GGGGGGG', 'GGLGGGGG', '......NN', '......NN', '....RRRR'] },
  { day: '12-26', name: 'プレゼント', grid: [
    '........', '........', '....yy.y', '...y..yy', '.RRRRRRy', '.RRRRRRy', 'yyyyyyyy', '.RRRRRRy',
    '.RRRRRRy', '.RRRRRRy', '.RRRRRRy', '.RRRRRRy', '.RRRRRRy', '.RRRRRRy', '........', '........'] },
  { day: '12-27', name: 'バケツ', grid: [
    '........', '....KKKK', '...K....', '..K.....', 'KKKKKKKK', 'KBlBBBBB', '.KBlBBBB', '.KBlBBBB',
    '.KBBBBBB', '..KBBBBB', '..KBBBBB', '..KBBBBB', '...KKKKK', '........', '........', '........'] },
  { day: '12-28', name: 'うすときね', grid: [
    '...........KKKK.', '..........KNNNNK', '..........KNNNNK', '...........KKKK.',
    '..........KN....', '.........KN.....', '........KN......', '...KWWWWWWWK....',
    '..KNNNNNNNNNK...', '..KNkNNNNNkNK...', '...KNNNNNNNK....', '....KNNNNNK.....',
    '...KNNNNNNNK....', '..KNNNNNNNNNK...', '..KKKKKKKKKKK...', '................'] },
  { day: '12-29', name: 'しめかざり', grid: [
    '......OO', '.....OOO', '..GG.KKK', '.GGnNnNn', '.nNnNnNn', '..nNnNnN', '...WW..W', '....WW.W',
    '...WW..W', '....WW.W', '......nn', '......nn', '.....nnn', '.....n.n', '........', '........'] },
  { day: '12-30', name: 'じゅうばこ', grid: [
    '........', '........', '..KKKKKK', '.KRRRRRR', '.KRRRRRy', '.KKKKKKK', '.KRRRRRR', '.KRRRRRR',
    '.KKKKKKK', '.KRRRRRR', '.KRRRRRR', '.KKKKKKK', '.KRRRRRR', '.KRRRRRR', '.KKKKKKK', '........'] },
  { day: '12-31', name: 'としこしそば', note: 'おおみそか', grid: [
    '..........N.....', '...........N....', '...KKKKKKKKKK...', '..KNnnNnnoooRK..',
    '.KNnnNnnoooooRK.', '.KnNnnGgNnNnnNK.', '.KKKKKKKKKKKKKK.', '.KkkkkkkkkkkkkK.',
    '..KkRkkkkkkRkK..', '...KkkkkkkkkK...', '....KKKKKKKK....', '.....KkkkkK.....',
    '.....KKKKKK.....', '................', '................', '................'] },
];

const mirror = (row) => (row.length === 8 ? row + [...row].reverse().join('') : row);

/** The pictures in calendar order (1/1 ... 12/31), every row 16 characters long */
export const ART = RAW.map((p) => ({ ...p, grid: p.grid.map(mirror) }));
