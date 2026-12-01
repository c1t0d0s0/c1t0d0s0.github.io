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
    '......KK', '.....KGG', '....KOOO', '....KOOO', '...KKKKK', '..KWWWWW', '.KWWWWWW', '.KWWaaaa',
    'KKWWWWWW', 'KWWWWWWW', 'KWWWWWWa', 'KKKKKKKK', 'KRRRRRRR', '.KNNNNNN', '.KNKKKNN', '.KK...KK'] },
  { day: '01-02', name: 'かどまつ', grid: [
    '......DeeD......', '......DGgD......', '......DGgD......', '...DeeDGgDeeD...',
    '...DGgDGgDGgD...', '...DGgDDDDGgD...', '...DGgDGgDGgD...', '...DDDDGgDDDD...',
    '.D.DGgDGgDGgD.D.', 'DGDDGgDGgDGgDDGD', '.DNNNNNNNNNNNND.', '..nnnnnnnnnnnn..',
    '..NNNNNNNNNNNN..', '..nnnnnnnnnnnn..', '..nnnnnnnnnnnn..', '..NNNNNNNNNNNN..'] },
  { day: '01-03', name: 'たこあげ', grid: [
    '.......KK.......', '......KRRK......', '.....KRRRRK.....', '....KRRKKRRK....',
    '...KRRKWWKRRK...', '..KyyKWWWWKyyK..', '.KyyyKWWWWKyyyK.', 'KyyyyKKKKKKyyyyK',
    '.KBBBKKWWKKBBBK.', '..KBBBKWWKBBBK..', '...KBBBKKBBBK...', '....KBBKKBBK....',
    '.....KK.K.KK....', '....K...K..K....', '...K.....K..K...', '.........K......'] },
  { day: '01-04', name: 'こま', grid: [
    '.......N', '.......N', '.......k', '....KKKK', '..KKRRRR', '.KRRRRRR', 'Kyyyyyyy', 'KBBBBBBB',
    '.KBBBBBB', '..KGGGGG', '...KGGGG', '....KKnn', '......Kn', '.......K', '.......A', '........'] },
  { day: '01-05', name: 'はごいた', grid: [
    '..KKKKKK........', '.KnnnnnnK..KWK..', '.KnKPPKnK.KWWWK.', '.KPPPPPPK..KKK..',
    '.KnKPPKPK...K...', '.KnnKKGGK.......', '.KnnGGnnK.......', '.KnKRRKnK.......',
    '.KRyWWyRK.......', '.KnKRRKnK.......', '.KnnnnnnK.......', '..KnnnnK........',
    '...KnnK.........', '...KnnK.........', '...KnnK.........', '...KKKK.........'] },
  { day: '01-06', name: 'だるま', grid: [
    '......rr', '....rrRR', '...rRRRR', '..rRRWWW', '..rRWKKW', '.rRWWWWW', '.rRWKKWW', '.rRWKKWW',
    '.rRWWWWW', '.rRRWNNW', '.rRRRRWW', 'rRRRRRRR', 'rRRRyyyy', '.rRRRRRR', '..rrRRRR', '....rrrr'] },
  { day: '01-07', name: 'ななくさがゆ', note: 'ななくさ', grid: [
    '................', '................', '....KKKKKKKK....', '..KKWWWWWWWWKK..',
    '.KWWGGWWWWWgWWK.', '.KWGgWWWGWWGGWK.', '.KWWWWWWWWWWWWK.', '.KKKKKKKKKKKKKK.',
    '.KNNNNNNNNNNNNK.', '.KNNnNNNNNNnNNK.', '..KNNNNNNNNNNK..', '..KnnNNNNNNnnK..',
    '...KNNNNNNNNK...', '....KKKKKKKK....', '.....KNNNNK.....', '.....KKKKKK.....'] },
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
    '................', '................', '...KKKK.KKKK....', '..KWWWWKWWWWK...',
    '.KrWWnnKrnnWWrK.', '.KrrrrrrrrrrrrK.', '.KrrrrrrrrrrrrK.', '.KKKKKKKKKKKKKK.',
    '.KkkkkkkkkkkkkK.', '..KkkRRkkRRkkK..', '..KkkkkkkkkkkK..', '...KkkkkkkkkK...',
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
    '................', '................', '................', '.............KK.',
    '............KRRK', '.KKKKKKKKKKKKRRK', '.KnnnnnnnnnnKRRK', '.KNNNNNNNNNNKRRK',
    '.KKKKKKKKKKKKRK.', '..KRK...KRK.KRK.', '..KRK...KRKKRRK.', 'KKRRRRRRRRRRRK..',
    'KRRRRRRRRRRRKK..', '.KKKKKKKKKKK....', '................', '................'] },
  { day: '01-15', name: 'イチゴ', note: 'いちごの日', grid: [
    '.....KKK', '...KKGKG', '..KGGGGG', '.KRRKKGG', '.KRRRRKK', 'KRWRRRyR', 'KRRRRRRR', 'KRyRRRRy',
    'KRRRRyRR', '.KRyRRRR', '.KRRRRRR', '..KRRyRR', '..KRRRRR', '...KRyRR', '....KKRR', '......KK'] },
  { day: '01-16', name: 'こたつ', grid: [
    '................', '................', '.....KKK.KKK....', '....KOOOKOOOK...',
    '....KOOOKOOOK...', '..KKKKKKKKKKKK..', '.KNNNNNNNNNNNNK.', '.KKKKKKKKKKKKKK.',
    '.KRRRRRRRRRRRRK.', '.KRyRRRyRRRyRRK.', 'KRRRRRRRRRRRRRRK', 'KRRyRRRyRRRyRRRK',
    'KRRRRRRRRRRRRRRK', 'KRyRRRyRRRyRRRyK', '.KKKKKKKKKKKKKK.', '................'] },
  { day: '01-17', name: 'ゆきのけっしょう', grid: [
    '......BW', '.....BWB', '.BB..BWB', 'BWBB.BWB', '.BWWBBWB', '..BWWBWL', 'BB.BWWWL', 'BWWBWLWW',
    'BWWBWLWW', 'BB.BWWWL', '..BWWBWL', '.BWWBBWB', 'BWBB.BWB', '.BB..BWB', '.....BWB', '......BW'] },
  { day: '01-18', name: 'ゆきだるま', grid: [
    '....KKKK', '....KBBB', '..KKKBBB', '..KKKKKK', '...KWWWW', '..KWWKWW', '..KWWWWK', '..KWWWWO',
    '...KRRRR', '..KWWWWW', '.KWWWWWW', '.KWWWWWK', '.KWWWWWW', '.KWWWWWK', '..KWWWWW', '...KKKKK'] },
  { day: '01-19', name: 'ネズミ', grid: [
    '.KKKK...', 'KAAAAK..', 'KAPPPKKK', 'KAPPKAAA', '.KKKAAAA', '..KAAAAA', '.KAAKAAA', '.KAAAAAA',
    '.KAAAAAA', '..KAAAAA', '..KAAAAP', '...KAAAP', '....KAAA', '.....KKK', '........', '........'] },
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
    '................', '................', '....KKKKKKKK....', '..KKWWWWWWWWKK..',
    '.KWWWWWKKKKNNNK.', 'KWWWWWKNNNNNNNNK', 'KWWWWWKNONNNyNNK', 'KWWWWWKNNyNNONNK',
    'KWWWWKNNNNNNNNNK', '.KWWWKNNONNNNNK.', '..KKWWNNNNNNKK..', '...KKKKKKKKKK...',
    '..KaaaaaaaaaaK..', '...KKKKKKKKKK...', '................', '................'] },
  { day: '01-23', name: 'ゆきうさぎ', grid: [
    '................', '.....KKK.KKK....', '....KGGGKGGGK...', '....KGgGKGgGK...',
    '.....KKGKGKK....', '....KKWWWWKK....', '...KWWWWWWWWK...', '..KWRWWWWWWWWK..',
    '.KWWWWWWWWWWWWK.', '.KWWWWWWWWWWWWK.', '.KWWaWWWWWWaWWK.', '.KKKKKKKKKKKKKK.',
    'KNNNNNNNNNNNNNNK', '.KKKKKKKKKKKKKK.', '................', '................'] },
  { day: '01-24', name: 'えんぴつ', grid: [
    '.......K', '......KK', '.....Knn', '....Knnn', '....KKKK', '....KyyY', '....KyyY', '....KyyY',
    '....KyyY', '....KyyY', '....KyyY', '....KKKK', '....Kaaa', '....KPPP', '....KPPP', '....KKKK'] },
  { day: '01-25', name: 'ホットケーキ', note: 'ホットケーキの日', grid: [
    '................', '................', '.....KKKKKK.....', '....KyyyyyyK....',
    '..KKnnnYYnnnKK..', '.KnnnnnnnnnnnnK.', '.KoooYooooooooK.', '.KnnnYnnnnnnnnK.',
    '.KooooooooooYoK.', '.KnnnnnnnnnnYnK.', '.KooooooooooooK.', 'KKWWWWWWWWWWWWKK',
    'KaaaaaaaaaaaaaaK', '.KKKKKKKKKKKKKK.', '................', '................'] },
  { day: '01-26', name: 'ほのお', grid: [
    '......KK', '.....KRR', '.....KRR', '....KRRR', '.KK.KRRR', '.KRRKROO', '.KRRROOO', 'KRRROOOO',
    'KRRROOyy', 'KRRROyyy', 'KRRROyyy', 'KRRROyyy', '.KRROOyy', '.KRRROOO', '..KRRRRR', '...KKKKK'] },
  { day: '01-27', name: 'にくまん', grid: [
    '................', '.....KKKKKK.....', '...KKWWWWWWKK...', '..KWWWKWWKWWWK..',
    '.KWWWWKWWKWWWWK.', '.KWWKWWWWWWKWWK.', 'KWWWWWWWWWWWWWWK', 'KWWWWWWWWWWWWWWK',
    'KWWWWWWWWWWWWWWK', 'KWWWWWWWWWWWWWWK', '.KaaWWWWWWWWaaK.', '.KKKKKKKKKKKKKK.',
    '..KnnnnnnnnnnK..', '..KKKKKKKKKKKK..', '................', '................'] },
  { day: '01-28', name: 'ダイコン', grid: [
    '.KK...KK', '.KGK.KGK', '..KGGKGK', '...KGGGK', '...KKKKK', '...KWWWW', '...KWWWa', '...KWWWW',
    '...KWWWa', '....KWWW', '....KWWa', '....KWWW', '.....KWW', '.....KWW', '......KW', '.......K'] },
  { day: '01-29', name: 'おでん', grid: [
    '.......n........', '.......K........', '......KAK.......', '.....KAAAK......',
    '....KAAAAAK.....', '...KKKKKKKKK....', '.....KNNNK......', '....KNNNNNK.....',
    '....KNNNNNK.....', '.....KNNNK......', '....KnnnnnK.....', '....KeeeeeK.....',
    '....KeeeeeK.....', '....KnnnnnK.....', '.......n........', '.......n........'] },
  { day: '01-30', name: 'キツネ', grid: [
    'KK......', 'KOK.....', 'KOKK....', 'KOOKK...', 'KOOOOKKK', 'KOOOOOOO', 'KOOOKOOO', 'KOOOOOOO',
    'KWWOOOOO', '.KWWOOOO', '.KWWWOOO', '..KWWWOO', '...KWWWK', '....KWWK', '.....KKK', '........'] },
  { day: '01-31', name: 'ウシ', grid: [
    'KK......', 'KyK.KKKK', 'KyyKWWKK', '.KKKWWKK', '.KWWWWWW', '.KWWKWWW', '.KWWWWWW', '.KWWWWWW',
    '.Kpppppp', '.KppKppp', '.Kpppppp', '..Kppppp', '...KKKKK', '........', '........', '........'] },
  /* ---------- 2がつ ---------- */
  { day: '02-01', name: 'ふくまめ', grid: [
    '................', '.....KKKKKK.....', '...KKeeenennK...', '..KeeeenneeenK..',
    '.KneeneeneeneenK', '.KKKKKKKKKKKKKK.', '.KnnnnnnnnnnnnK.', '.KKKKKKKKKKKKKK.',
    '.KNNNNNNNNNNNNK.', '.KNNNNRRRRNNNNK.', '.KNNNNRRRRNNNNK.', '.KNNNNRRRRNNNNK.',
    '.KNNNNNNNNNNNNK.', '.KNNNNNNNNNNNNK.', '.KKKKKKKKKKKKKK.', '................'] },
  { day: '02-02', name: 'えほうまき', grid: [
    '................', '................', '................', '.........KKKKK..',
    '..KKKKKKKKWWWWK.', '.KkkkkkkKWWyyWWK', 'KkkkkkkkKWyRGyWK', 'KkkDkkkkKWyPGyWK',
    'KkkkkkkkKWyGRyWK', '.KkkkkkkKWWyyWWK', '..KKKKKKKKWWWWK.', '.........KKKKK..',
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
    '.....KKK', '....KPPp', '....KPpp', '.KKKKPpp', 'KPPPpKPp', 'KPpppKPP', 'KPpppKRy', 'KPpppKyR',
    '.KPppKRy', '..KKKPPP', '.KPpppKP', '.KPpppKP', '.KPpppKP', '..KPPPpK', '...KKKK.', '........'] },
  { day: '02-06', name: 'ブロッコリー', grid: [
    '....KKKK', '..KKDGGD', '.KDGGgGG', 'KDGgGGDG', 'KDGGGgGG', 'KDGgGGGG', 'KDGGDGgG', '.KDGGGGD',
    '..KKDDKK', '....Kggg', '....Kggg', '...Kgggg', '...Kgggg', '...Kgggg', '....KKKK', '........'] },
  { day: '02-07', name: 'サル', grid: [
    '...KKKKK', '..KNNNNN', 'KKNNNNNN', 'KnKNNnNN', 'KnKnnnnn', 'KnKnKnnn', '.KKnnnnn', '..Knnnnn',
    '..Knnnnn', '..KnnKKK', '...Knnnn', '....KNNN', '.....KKK', '........', '........', '........'] },
  { day: '02-08', name: 'ハムスター', grid: [
    '........', '...KK...', '..KpOK..', '..KOOOKK', '.KOOOOOO', '.KOOKKOO', '.KOOKKOW', 'KOPPOOWW',
    'KOOOOWWK', 'KOOOWWWW', '.KOOWWNN', '.KOOWpNn', '..KOWWNN', '..KOOWWW', '...KKpKK', '........'] },
  { day: '02-09', name: 'フグ', note: 'ふくの日', grid: [
    '......KKKK......', '....KKLLLLKK....', '...KLLBLLLLLK...', '..KLLLLLLLLLLK.K',
    '.KWWLLLLLLLLLKKL', '.KWKLLLBLLLLLKKL', 'KLLLLLLLLLLLLKKL', 'KLLKWWWWWWLLLKKL',
    'KRRWWWWWWWWLLKKL', '.KWWWWWWWWWWK.KK', '..KWWWWWWWWWKK..', '...KKWWWWWWKK...',
    '.....KKKKKK.....', '................', '................', '................'] },
  { day: '02-10', name: 'カバ', grid: [
    '........', '..KK....', '.KApKKKK', '..KAAAAA', '..KAKAAA', '..KAAAAA', '.KAAAAAA', 'KAAAAAAA',
    'KAAKKAAA', 'KAAAAAAA', 'KAAAAAAA', 'KAKKKKKK', 'KAAAWAAA', '.KAAAAAA', '..KKKKKK', '........'] },
  { day: '02-11', name: 'ブタ', grid: [
    'KKK.....', 'KPPK.KKK', 'KPPPKppp', '.KPPpppp', '.Kpppppp', 'Kppppppp', 'KppKpppp', 'Kppppppp',
    'KppppKKK', 'KppppKPK', '.KpppKPK', '.KpppKKK', '..Kppppp', '...Kpppp', '....KKKK', '........'] },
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
    '................', '..KKKK....KKKK..', '.KRRRRK..KRRRRK.', 'KRWWRRRKKRRRRRRK',
    'KRWRRRRRRRRRRRrK', 'KRRRRRRRRRRRRRrK', 'KRRRRRRRRRRRRRrK', 'KRRRRRRRRRRRRRrK',
    '.KRRRRRRRRRRRrK.', '..KRRRRRRRRRrK..', '...KRRRRRRRrK...', '....KRRRRRrK....',
    '.....KRRRrK.....', '......KRrK......', '.......KK.......', '................'] },
  { day: '02-16', name: 'ぼうえんきょう', grid: [
    '................', '............KKK.', '..........KKBBLK', '........KKBBBBLK',
    '......KKBBBBBBK.', '....KKBBBBBBKK..', '..KKBBBBBBKK....', '.KABBBBBKK......',
    '.KAABKKK........', '..KK..KAK.......', '......KAK.......', '.....KAKAK......',
    '....KAK.KAK.....', '...KAK...KAK....', '..KAK.....KAK...', '..KK.......KK...'] },
  { day: '02-17', name: 'アザラシ', grid: [
    '................', '................', '...KKKKKK.......', '..KWWWWWWK......',
    '.KWWWWWWWWK.....', '.KWKWWWKWWWKKKK.', 'KWWWWWWWWWWWWWWK', 'KWWWKWWWKWWWWWWK',
    '.KWWKKKKWWWaWWWK', '..KWWWWWWWWWWaWK', '...KKWWWaWWWWWK.', '..KKWWWWWWWWWK..',
    '..KKKKKKKKKKKK..', '................', '................', '................'] },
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
    '...KKK..........', '..KRRK..........', 'AAKWWK..........', '..KWWK..........',
    '...KWK..........', '...KWWK.........', '...KWWKKKK......', '..KWWWWWWWKK....',
    '..KWWWWWWWWWKK..', '...KWWWWWKKKKKK.', '....KWWWWKKKK.K.', '.....KKKKKKKK...',
    '......KK.KK.....', '......K...K.....', '......K...K.....', '.....KK..KK.....'] },
  { day: '02-21', name: 'オオカミ', grid: [
    'KK......', 'KAK.....', 'KAaK....', 'KAAAKKKK', 'KAAAAAAA', 'KAAyKAAA', 'KAAAAAAA', 'KaaaaAAA',
    '.KaaaAAA', '.KaaaaAA', '..KaaaaK', '...KaaaK', '....KKaK', '.....KKK', '........', '........'] },
  { day: '02-22', name: 'ネコ', note: 'ネコの日', grid: [
    '..KK....', '.KPKK...', '.KPPKKKK', '.KPPYYYY', '.KKYYYYY', 'KYYYYYYY', 'KYYKKYYY', 'KYYKKYYY',
    'KYYYYYYP', 'KYYPPYYY', '.KYYYYKK', '..KKYYYY', '....KKKK', '...KYYYY', '...KYYKY', '....KK.K'] },
  { day: '02-23', name: 'ふじさん', note: 'ふじさんの日', grid: [
    '........', '........', '........', '.....KKK', '....KWWW', '...KWWWW', '..KWWBWB', '..KBBBBB',
    '.KBBBBBB', '.KBBBBBB', 'KBBBBBBB', 'KBBBBBBB', 'KBBBBBBB', 'KGGGGGGG', 'KGGGGGGG', 'KKKKKKKK'] },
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
    'KKKK....', 'KWWK....', 'KWaKKKKK', '.KWWWWWW', '.KWWWWWW', 'KWWWWWWW', 'KWWKWWWW', 'KWWWWWWW',
    'KWWWWaaa', 'KWWWaKKK', '.KWWaaaa', '.KWWWaKa', '..KWWWWW', '...KWWWW', '....KKKK', '........'] },
  { day: '02-28', name: 'ビスケット', note: 'ビスケットの日', grid: [
    '........', '.KK.KK.K', 'KnnKnnKn', 'Knnnnnnn', 'KnnKnKnK', 'Knnnnnnn', 'Knnnnnnn', 'KnnKnKnK',
    'Knnnnnnn', 'Knnnnnnn', 'KnnKnKnK', 'Knnnnnnn', 'KnnKnnKn', '.KK.KK.K', '........', '........'] },
  { day: '02-29', name: 'カエル', note: 'うるうどし', grid: [
    '.KKKK...', 'KGGGGK..', 'KGWWGK..', 'KGWKGKKK', 'KGWWGGGG', 'KGGGGGGG', 'KGGGGGGG', 'KGGGGGGG',
    'KPGGGGGG', 'KGGKGGGG', 'KGGGKKKK', '.KGGGGGG', '..KGGGGG', '...KGGGG', '....KKKK', '........'] },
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
    '......KKKK......', '....KKPWPyKK....', '..KKGyPWGyPWKK..', '.KPyPWGPWyGPWyK.',
    '.KKKKKKKKKKKKKK.', '..KNNNNNNNNNNK..', '...KNNNNNNNNK...', '....KKKKKKKK....',
    '................', '................', '................', '................'] },
  { day: '03-05', name: 'たんぽぽ', grid: [
    '................', '....KKKKK.......', '..KKyyyyyKK.....', '.KyyYyyyyyyK....',
    '.KyyYYyyyyyK....', '.KyyyyYyyyyK....', '..KKyyyyyKK.....', '....KKGKK.......',
    '.....KGK........', '..KK.KGK.KK.....', '.KGGKKGKKGGK....', '.KGgGKGKGgGK....',
    '..KGGKGKGGK.....', '...KGGGGGKK.....', '....KKKKKK......', '................'] },
  { day: '03-06', name: 'つくし', grid: [
    '....KKKK........', '...KNnNNK...KKKK', '...KNNnNK..KNnNK', '...KNnNNK..KNNnK',
    '...KNNnNK..KNnNK', '....KkkK....KkkK', '....KeeK....KeeK', '....KkkK....KeeK',
    '....KeeK....KkkK', '....KeeK....KeeK', '....KkkK....KeeK', '....KeeK....KkkK',
    '....KeeK....KeeK', '.KKKKeeKKKKKKeeK', 'KNNNNNNNNNNNNNNK', 'KKKKKKKKKKKKKKKK'] },
  { day: '03-07', name: 'なのはな', grid: [
    '..KKKK....KKKK..', '.KyyYyK..KyyYyK.', '.KyyyyK..KyyyyK.', '..KKKK....KKKK..',
    '...KGK.KK.KGK...', '...KGKyyyyKGK...', '...KGKyYyYKGK...', '...KGK.KK.KGK...',
    '..KKGK.KGKKGK...', '.KGGGK.KGKGGGK..', '..KKGK.KGKKGK...', '...KGKKGGKKGK...',
    '...KGKGGgGKGK...', '...KGK.KGKKGK...', '...KGK.KGKKGK...', '...KKK.KKK.KK...'] },
  { day: '03-08', name: 'ハチ', note: 'みつばちの日', grid: [
    '....KK..', '.....KK.', '.KKK..KK', 'KLLLK.KK', 'KLLLLKKK', '.KLLKyyy', '..KKyyyy', '.Kyyyyyy',
    '.KKKKKKK', '.Kyyyyyy', '.KKKKKKK', '..Kyyyyy', '..KKKKKK', '...Kyyyy', '.....KKK', '.......K'] },
  { day: '03-09', name: 'てがみ', grid: [
    '........', '........', '........', 'KKKKKKKK', 'KKWWWWWW', 'KWKKWWWW', 'KWWWKKWW', 'KWWWWWRR',
    'KWWWWWWK', 'KWWWWWWW', 'KWWWWWWW', 'KWWWWWWW', 'KKKKKKKK', '........', '........', '........'] },
  { day: '03-10', name: 'タンバリン', grid: [
    '....KKKKKKKK....', '...KRRRaWaRRK...', '..KRRRRKKKRRRK..', '.KRRRReeeeRRRRK.',
    'KRRReeWeeeeeRRRK', 'KKKKeWeeeeeeKKKK', 'KaWaWeeeeeeeaWaK', 'KKKKeeeeeeeeKKKK',
    'KRReeeeeeeeeeRRK', 'KRReeeeeeeeeeRRK', 'KRRReeeeeeeeRRRK', 'KRRReeeeeeeeRRRK',
    '.KRKKKeeeeKKKRK.', '..KaWaRRRRaWaK..', '...KKKRRRRKKK...', '....KKKKKKKK....'] },
  { day: '03-11', name: 'おうかん', grid: [
    '........', '........', '.KK...KK', 'KyyK.Kyy', 'KyyyKKyy', 'Kyyyyyyy', 'KyRyyyLy', 'Kyyyyyyy',
    'KYYYYYYY', 'KYYYYYYY', 'KKKKKKKK', '........', '........', '........', '........', '........'] },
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
    '.....KK.', '....KyyK', '...Kyyyy', '..Kyyyyy', '.KyyKyyy', '.KyyyyOO', '.KyyyyyO', 'Kyyyyyyy',
    'Kyyyyyyy', 'Kyyyyyyy', 'Kyyyyyyy', '.Kyyyyyy', '..Kyyyyy', '...KKKKK', '....KOO.', '....KKK.'] },
  { day: '03-18', name: 'ツバメ', grid: [
    '................', '...........KK...', '..........KBK...', '.........KBBK...',
    '........KBBK....', '..KKK..KBBK.....', '.KBBBKKBBK......', 'KRKBBBBBBK......',
    'KRRWWWBBBBKK....', '.KKWWWWWBBBBKK..', '...KKWWWWBBBBBKK', '.....KKKKKKKBBBK',
    '............KBBK', '.............KBK', '..............KK', '................'] },
  { day: '03-19', name: 'チョウ', grid: [
    '....KK..', '.....KK.', 'KKKK..KK', 'KVVVK..K', 'KVyyVK.K', 'KVyyVVKK', 'KVVVVVVK', '.KVVVVVK',
    '..KKKKVK', '.KPPPPPK', 'KPPyPPPK', 'KPPPPP.K', '.KPPP..K', '..KKK..K', '........', '........'] },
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
    '.KKKKKKKK...KK..', '..KRRRRRK..KBBK.', '...KRRRRK.KBBBK.', '....KRRRK.KBBBK.',
    '.....KRRKKBBBBK.', '......KKKBBBBBK.', '.KKKKKKKKBBBBBK.', '.KGGGGGGKKKKKK..',
    '.KGGGGGKyyK.....', '.KGGGGKyyyK.....', '.KGGGKyyyyK.....', '.KGGKyyyyyK.....',
    '..KK.KNNKK......', '.....KNNK.......', '.....KNNK.......', '.....KKKK.......'] },
  { day: '03-24', name: 'カメラ', grid: [
    '................', '................', '................', '...KKKKK........',
    '.KKKaaaKKKKKKKK.', 'KAAAAAKKKKAAAAAK', 'KAAAAKBBBBKAAyAK', 'KKKKKBLBBBBKKKKK',
    'KKKKKBBBBBBKKKKK', 'KAAAAKBBBBKAAAAK', 'KAAAAAKKKKAAAAAK', 'KAAAAAAAAAAAAAAK',
    '.KKKKKKKKKKKKKK.', '................', '................', '................'] },
  { day: '03-25', name: 'でんきゅう', note: 'でんききねんび', grid: [
    '....KKKK', '...Kyyyy', '..KyWyyy', '..KyWyyy', '.Kyyyyyy', '.Kyyyyyy', '.Kyyyyyy', '..Kyyyyy',
    '...Kyyyy', '....Kyyy', '....KKKK', '....KAAA', '....Kaaa', '....KAAA', '.....KKK', '........'] },
  { day: '03-26', name: 'おべんとう', grid: [
    '................', '................', 'KKKKKKKKKKKKKKKK', 'KWWWWWWKyyyYyyyK',
    'KWWWWWWKyyyYyyyK', 'KWWWRWWKKKKKKKKK', 'KWWRRRWKGGGKRRRK', 'KWWWRWWKGgGKRRRK',
    'KWWWWWWKGGGKRRRK', 'KWWWWWWKKKKKKKKK', 'KWWWWWWKOOOOOOOK', 'KWWWWWWKOOOOOOOK',
    'KKKKKKKKKKKKKKKK', '................', '................', '................'] },
  { day: '03-27', name: 'さくら', note: 'さくらの日', grid: [
    '.....KK.', '....KppK', '....Kppp', '.KKKKppp', 'Kppppppp', 'KpppppPP', 'KpppppPy', '.KpppPyy',
    '..KpppPy', '..KpppPP', '.Kpppppp', '.Kpppppp', '..KppppK', '...KKppK', '....KKK.', '........'] },
  { day: '03-28', name: 'たけのこ', grid: [
    '......KK', '.....KGg', '.....KnG', '....Knnn', '....KNnn', '...KnNnn', '...KnnNn', '..KNnnnn',
    '..KnNnnN', '.KnnnnNn', '.KNnnnnN', 'KnnNnnnn', 'KnnnNnnn', 'Keeeeeee', '.KeReeRe', '..KKKKKK'] },
  { day: '03-29', name: 'スミレ', grid: [
    '...KKK..', '..KvVVKK', '.KvVVVVV', 'KvVVVVVV', 'KvVVVVVy', 'KvVVVuVV', '.KVVuuVV', '..KVVVVV',
    '...KKKVV', '......KK', '.KKK..KG', 'KGGGK.KG', 'KGgGGKKG', 'KGGGGGGG', '.KKKKKKK', '........'] },
  { day: '03-30', name: 'しゃぼんだま', grid: [
    '................', '...BBBB.........', '..BllllB........', '.BlWWlllB.......',
    '.BlWllllB.......', '.BlllllpB.......', '.BlllllPB.......', '..BllPPB........',
    '...BBBB.....BBB.', '...........BlWlB', '...........BllPB', '..BBB......BllPB',
    '.BlWlB......BBB.', '.BllPB..........', '..BBB...........', '................'] },
  { day: '03-31', name: 'ききゅう', grid: [
    '....KKKK', '..KKRRyy', '.KRRRRyy', '.KyRRRyy', 'KyyRRRyy', 'KyyRRRyy', 'KyyRRRyy', '.KyRRRyy',
    '.KyyRRyy', '..KyRRyy', '...KKRyy', '....KKKK', '....K...', '....KNNN', '....KNNN', '....KKKK'] },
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
    '..KK..KK', '..KRKKRK', '..KRRRRK', '..KRRRRR', '..KRRRRR', '..KRRRRR', '...KRRRR', '....KKKK',
    '......KG', '.KK...KG', 'KGGK..KG', '.KGGK.KG', '..KGGKKG', '...KGGGG', '....KKKG', '......KK'] },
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
    '.....KKK', '...KKynn', '..Kyynyy', '.Knynyny', '.Kyynyyy', 'Knynynyn', 'Kyynyyyn', 'Knynynyn',
    'KyynyyyY', 'KnynynYn', 'KyynyYYn', '.KnynYnY', '.KyyYYnY', '..KnYnYn', '...KKYYY', '.....KKK'] },
  { day: '04-08', name: 'イースターエッグ', grid: [
    '......KK', '.....KLL', '....KLLL', '...KLWLW', '...KLLLL', '..KPPPPP', '..KPyPyP', '..KyyyyY',
    '..KyyyyY', '..KGGGGG', '..KGWGWG', '...KGGGG', '....KLLL', '.....KKK', '........', '........'] },
  { day: '04-09', name: 'よつば', grid: [
    '.KKKK...', 'KGGGGK..', 'KGGgGGK.', 'KGGGgGGK', '.KGGGGGK', '..KKKKKG', '..KGGGGK', '.KGGGgGK',
    'KGGgGGGK', 'KGGGGGK.', '.KKKKK.K', '......KG', '......KG', '......KG', '......KG', '......KK'] },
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
    '..KKKKK.', '.KNNNNNK', 'KNeeeeeN', 'KNeeeeee', 'KNeeeeee', '.KNeeeee', '.KNeeeee', '.KNeeeee',
    '.KNeeeee', '.KNeeeee', '.KNeeeee', '.KNeeeee', '.KNeeeee', '.KNNNNNN', '..KKKKKK', '........'] },
  { day: '04-13', name: 'モグラ', grid: [
    '........', '........', '....KKKK', '...Kkkkk', '..Kkkkkk', '..KkKkkk', '..Kkkkkp', 'W.KkkkpP',
    'KpK.Kkkk', 'KppKKkkk', 'KpppKkkk', '.NnNNNNN', 'NNNNnNNN', 'NnNNNNnN', 'NNNNNNNN', '........'] },
  { day: '04-14', name: 'オムライス', grid: [
    '........', '........', '........', '...KKKKK', '..Kyyyyy', '.KyyRyyy', 'KyyyyRyy', 'KyyyyyyR',
    'KYyyyyyy', 'KKYYYYYY', 'KWWYYYYY', 'Kaaaaaaa', '.Kaaaaaa', '..KKKKKK', '........', '........'] },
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
    '................', '..KKKKKKKKKKKK..', '..KrrRRRRRRRRK..', '..KyyRyyyyyyRWK.',
    '..KrrRyNNNNyRWK.', '..KrrRyyyyyyRWK.', '..KrrRRRRRRRRWK.', '..KrrRRRRRRRRWK.',
    '..KrrRRRRRRRRWK.', '..KrrRRRRRRRRWK.', '..KrrRRRRRRRRWK.', '..KyyRRRRRRRRWK.',
    '..KrrRRRRRRRRWK.', '...KWWWWWWWWWWK.', '....KKKKKKKKKK..', '................'] },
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
    '.....KKKKKK.....', '....KRRRRRRK....', '...KRWWRRRRRK...', '..KRWWRRRRRRRK..',
    '..KRWRRRRRRRrK..', '..KRRRRRRRRRrK..', '..KRRRRRRRRRrK..', '..KRRRRRRRRRrK..',
    '..KRRRRRRRRrK...', '...KRRRRRRrK....', '....KRRRRrK.....', '.....KKRKK......',
    '......KRK.......', '.......K........', '......K.........', '.......K........'] },
  { day: '04-29', name: 'ふたば', grid: [
    '........', '........', '.KKKK...', 'KGGGGK..', 'KGgggGK.', 'KGggggGK', '.KGgggGK', '..KKKKKG',
    '......KG', '......KG', '...KKKGG', '..KNNNNN', '.KNNNNNN', '.KNNNNNN', '.KKKKKKK', '........'] },
  { day: '04-30', name: 'ショベルカー', grid: [
    '................', '.........KKKK...', '........KyyyyK..', '.......KyyKKyyK.',
    '..KKKKKyyK..KyK.', '..KLLLKyK...KyK.', '..KLLLKyK..KKKKK', '..KLLLKyK..KAAAK',
    'KKKKKKKKKK.KAAK.', 'KyyyyyyyyK..KK..', 'KyyyyyyyyK......', 'KKKKKKKKKK......',
    '.KKKKKKKKKK.....', 'KAAAAAAAAAAK....', '.KKKKKKKKKK.....', '................'] },
  /* ---------- 5がつ ---------- */
  { day: '05-01', name: 'すずらん', grid: [
    '................', '.....KKKKKK.....', '....KDDDDDDK....', '...KDKKWWKKDK...',
    '...KDKWWWWKDK...', '...KDKWWWWKDK...', '..KKDKaWWaKDK...', '.KGGDKKKKKKWKK..',
    'KGGGD.KGGKWWWWK.', 'KGGGDKGGGGKWWWK.', 'KGGGDKGGGGKaWaK.', '.KGGDKGGGGKKKK..',
    '.KGGDKGGGK......', '..KKDKGGK.......', 'KKKKKKK.KKKKKKKK', 'NNNNNNNNNNNNNNNN'] },
  { day: '05-02', name: 'きゅうす', note: 'はちじゅうはちやの ころ', grid: [
    '................', '................', '.......KK.......', '......KnnK......',
    '....KKKKKKKK....', '...KNNNNNNNNK...', 'K..KNnNNNNNNK...', 'KK.KNnNNNNNNKKKK',
    '.KKKNNNNNNNNKnnK', '..KNNNNNNNNNNKKK', '...KNNNNNNNNK...', '....KKKKKKKK....',
    '................', '................', '................', '................'] },
  { day: '05-03', name: 'かぶと', grid: [
    'y.......', 'yy......', '.yy.....', '..yy..yy', '...yyyyy', '..KKKKKK', '.KBBBaBB', 'KBBaBBBB',
    'KBBBBBaB', 'KyyyyyyY', 'KBBBKkkk', 'KyyyKkkk', 'KBBBKkkk', 'KyyyKKKK', '.KKKK...', '........'] },
  { day: '05-04', name: 'き', note: 'みどりの日', grid: [
    '....KKKK', '..KKGGGG', '.KGGgGGG', 'KGGGgGGG', 'KGGGGGGg', 'KGgGGGGG', 'KGGGGGGG', 'KGGGGgGG',
    '.KGGGGGG', '..KKGGGG', '....KKKK', '.....KNN', '.....KNN', '....KNNN', '...KNNNN', '...KKKKK'] },
  { day: '05-05', name: 'こいのぼり', note: 'こどもの日', grid: [
    'KK..............', 'KyK.KKKKKKKKK...', 'KKKRRRRRRRRRRK..', '.KWRKRRRRRRKRRK.',
    '.KKRRRRRRRKRRK..', '.KKRRRRRRRRKRRK.', '.KKKKKKKKKKKKK..', '.KK.KKKKKKKKK...',
    '.KKBBBBBBBBBBK..', '.KWKBBBBBBKBBBK.', '.KKBBBBBBBKBBK..', '.KKBBBBBBBBKBBK.',
    '.KKKKKKKKKKKKK..', '.KK.............', '.KK.............', '.KK.............'] },
  { day: '05-06', name: 'かしわもち', grid: [
    '....KKKK', '..KKGGGG', '.KGgGGgG', 'KGGGGGGG', 'KGGKKKKK', 'KGWKKKKW', 'KWWWWWWW', 'KWWWWWWW',
    'KWWWWWWW', 'KWWWWWWW', 'KGGWWWWW', '.KGGGGGG', '..KKGGGG', '....KKKK', '........', '........'] },
  { day: '05-07', name: 'テントウムシ', grid: [
    '....KK..', '.....KK.', '....KKKK', '...KKKKK', '..KKKKKK', '.KRRRRKK', 'KRRKRRRK', 'KRRKRRRK',
    'KRRRRRRK', 'KRRRRKRK', 'KRRRRKRK', 'KRRKRRRK', '.KRRRRKK', '..KRRRKK', '...KKKKK', '........'] },
  { day: '05-08', name: 'バラ', grid: [
    '.....KKKKKK.....', '....KRRrrRRK....', '...KRrRRRRrRK...', '...KRrRrrRrRK...',
    '...KRRrRRrRRK...', '...KrRRrrRRrK...', '....KrRRRRrK....', '.....KrrrrK.....',
    '.....GGGGGG.....', '.......G........', '..GG...G........', '.GgGG..G..GG....',
    '..GGG..G.GgGG...', '.......G.GGG....', '.......G........', '.......G........'] },
  { day: '05-09', name: 'ソフトクリーム', note: 'アイスクリームの日', grid: [
    '......KK', '.....KWW', '....KWWW', '...KWWWW', '..KWWWWW', '.KWWWWWW', 'KWWWWWWW', 'KWWWWWWW',
    '.KKKKKKK', '..KnnOnn', '..KOnnOn', '...KnnOn', '...KOnnO', '....KnnO', '.....KnO', '......KK'] },
  { day: '05-10', name: 'カーネーション', note: 'ははの日', move: 'sun-5-2', grid: [
    '.KK.KK.K', 'KRRKRRKR', 'KRRRRRRR', 'KRRrRRrR', 'KRRRRRRR', '.KRRrRRR', '..KRRRRR', '...KKKKK',
    '....KGGG', '.....KGG', '......KG', '...KK.KG', '..KGGKKG', '...KKGKG', '......KG', '......KK'] },
  { day: '05-11', name: 'ヨット', grid: [
    '.......KK.......', '......KWWK......', '.....KWWWK......', '....KWWWWK......',
    '...KWWWWWK.KK...', '..KWWWWWWKKRRK..', '.KWWWWWWWKRRRRK.', 'KWWWWWWWWKRRRRRK',
    'KKKKKKKKKKKKKKKK', '.KNNNNNNNNNNNNK.', '..KNNNNNNNNNNK..', '...KKKKKKKKKK...',
    'BBBBBBBBBBBBBBBB', 'LLLLLLLLLLLLLLLL', 'BBBBBBBBBBBBBBBB', '................'] },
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
    '.KK.KK.K', 'KyyKyyKy', 'KyyKyyKy', 'KyyKyyKy', 'KyyKyyKy', 'KKKKKKKK', 'KRRRRRRR', '.KRRRRRR',
    '.KRRRRRR', '.KRRRRRR', '..KRRRRR', '..KRRRRR', '..KRRRRR', '...KKKKK', '........', '........'] },
  { day: '05-18', name: 'きょうりゅう', note: 'はくぶつかんの日', grid: [
    '................', '..KKK...........', '.KGGGK..........', '.KGKGGK.........',
    '..KKGGK.........', '....KGK.........', '....KGK.........', '....KGGK........',
    '....KGGKKKKKK...', '...KGGGGGGGGGKK.', '..KGGgGGGgGGGGGK', '..KGGGGGGGGGGKKK',
    '..KGGKKKKKKGGK..', '..KGGK....KGGK..', '..KKKK....KKKK..', '................'] },
  { day: '05-19', name: 'メロン', grid: [
    '......KK', '.....KDD', '....KKKK', '..KKgGgG', '.KgGgGgG', '.KGgGgGg', 'KgGgGgGg', 'KGgGgGgG',
    'KgGgGgGg', 'KGgGgGgG', 'KgGgGgGg', '.KGgGgGg', '.KgGgGgG', '..KKgGgG', '....KKKK', '........'] },
  { day: '05-20', name: 'キウイ', grid: [
    '....KKKK', '..KKNNNN', '.KNNGGGG', '.KNGGGgG', 'KNGGgKgg', 'KNGgKgee', 'KNGggKee', 'KNGgKgee',
    'KNGgKgee', 'KNGggKee', 'KNGgKgee', 'KNGGgKgg', '.KNGGGgG', '.KNNGGGG', '..KKNNNN', '....KKKK'] },
  { day: '05-21', name: 'ハチドリ', grid: [
    '................', '..........K.....', '.........KLK....', '........KLLK....',
    '.....KKKLLK.....', '....KGGKLK......', 'KKKKGKGGGK......', '....KRRGGGK.....',
    '.....KGGGGGK....', '......KGGGGGK...', '.......KGGGKK...', '........KKKGK...',
    '..........KGK...', '...........KK...', '................', '................'] },
  { day: '05-22', name: 'ほうせき', grid: [
    '................', '...KKKKKKKKKK...', '..KLLLLLLLLLLK..', '.KLWWLLLLLLBBLK.',
    'KLWLLLLLLLLBBBLK', 'KKKKKKKKKKKKKKKK', '.KLLLLLLLLBBBLK.', '..KLLLLLLBBBLK..',
    '...KLLLLBBBLK...', '....KLLBBBLK....', '.....KBBBLK.....', '......KBBK......',
    '.......KK.......', '................', '................', '................'] },
  { day: '05-23', name: 'カメ', note: 'せかいカメの日', grid: [
    '................', '................', '................', '....KKKKKKK.....',
    '..KKGGGGGGGKK...', '.KGGDGGDGGDGGK..', '.KGGDGGDGGDGGKK.', 'KGGGGGGGGGGGGnKK',
    'KKKKKKKKKKKKnnKn', 'KNNNNNNNNNNKnnnK', '.KKKKKKKKKKKKKK.', '..KnnK....KnnK..',
    '..KKKK....KKKK..', '................', '................', '................'] },
  { day: '05-24', name: 'サッカーボール', grid: [
    '........', '.....KKK', '...KKWWK', '..KWWWKK', '.KWWWWWK', '.KKWWWWW', 'KKKKWWWW', 'KKKWWWKK',
    'KWWWWKKK', 'KWWWWWKK', 'KWWWWWWW', '.KKWWWWW', '.KKKWWWK', '..KKWWKK', '...KKWWK', '.....KKK'] },
  { day: '05-25', name: 'プリン', grid: [
    '......KK', '.....KRR', '.....KRR', '....KKKK', '...KNNNN', '..KNNNNN', '..Kyyyyy', '..KyyWyy',
    '.Kyyyyyy', '.Kyyyyyy', '.Kyyyyyy', 'Kyyyyyyy', 'KKKKKKKK', 'KWWWWWWW', '.Kaaaaaa', '..KKKKKK'] },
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
    '................', '................', '......KKKKKK....', '....KKOOOOOOKK..',
    '...KOOOKKKKOOOK.', '..KOOOKOOOOOKOK.', 'K.KOOOKOKKKOKOK.', 'K.KOOOKOKOKOKOK.',
    'KKKOOOKOOOOOKOK.', 'KnKOOOOOKKKOOOK.', 'KnnKOOOOOOOOOK..', 'KnnnKKKKKKKKKK..',
    'KnnnnnnnnnnnnnK.', '.KKKKKKKKKKKKK..', '................', '................'] },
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
    '.......KK.......', '......KGGK......', '.....KGGGGK.....', '....KKK..KKK....',
    '...KGK....KGK...', '..KGK......KGK..', '..KKK......KKK..', '.KRRRK....KRRRK.',
    'KRWWRRK..KRWWRRK', 'KRWRRRK..KRWRRRK', 'KRRRRRK..KRRRRRK', 'KRRRRrK..KRRRRrK',
    '.KRRrK....KRRrK.', '..KKK......KKK..', '................', '................'] },
  { day: '06-08', name: 'ホタル', grid: [
    '.....KK.', '......KK', '....KKKK', '...KRRRR', '...KRKKR', '..KKKKKK', '.KKKKKKK', '.KKKWWKK',
    '.KKKKKKK', '..KKKKKK', '..Kyyyyy', '.Kyyyyyy', '.KyyWyyy', '..Kyyyyy', '...KKKKK', '........'] },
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
    '.......K', '.....KKK', '...KKRRR', '..KRRRRR', '.KRRRRRR', 'KRRRRRRR', 'KRRRRRRR', 'KKKKKKKK',
    '.......K', '.......K', '.......K', '.......K', '.....K.K', '.....K.K', '.....KKK', '........'] },
  { day: '06-12', name: 'てるてるぼうず', grid: [
    '.......K', '.......K', '.....KKK', '....KWWW', '...KWWWW', '...KWWWW', '...KWWWW', '....KWWW',
    '.....RRR', '....KWWW', '...KWWWW', '..KWWWWW', '.KWWWWWW', 'KWaWWaWW', 'KK.KK.KK', '........'] },
  { day: '06-13', name: 'ザリガニ', grid: [
    '.KK.....', 'KRRK....', 'KRKRK...', 'KRRRK..K', '.KRRRKKR', '...KRKRR', '....KRRR', '..K.KrRR',
    '...KKRRR', '..K.KrRR', '....KRRR', '....KrRR', '.....KRR', '....KRRR', '...KRRrR', '...KKKKK'] },
  { day: '06-14', name: 'サカナ', grid: [
    '................', '................', '................', '......KKKKK.....',
    '....KKLLLLLKK...', '...KLLLLLLLLLK.K', '..KLLWLLLLLLLKBL', '.KLLKWLLLLLLLKKL',
    'KLLLLLLLLLLLLKKL', '.KLLLLLLLLLLLKKL', '..KLLLLLLLLLLKBL', '...KLLLLLLLLLK.K',
    '....KKLLLLLKK...', '......KKKKK.....', '................', '................'] },
  { day: '06-15', name: 'レインコート', grid: [
    '....KKKK', '...Kyyyy', '..KyyKKK', '..KyKkkk', '..KyKkkk', '..KyyKKK', '.KyyyyyK', 'KyKyyyyB',
    'KyKyyyyK', 'KyKyyyyB', 'KyKyyyyK', 'KKKyyyyB', '..KyyyyK', '.KyyyyyB', '.KKKKKKK', '........'] },
  { day: '06-16', name: 'にじ', grid: [
    '................', '................', '....KKKKKKKK....', '..KKRRRRRRRRKK..',
    '.KRRROOOOOORRRK.', '.KRROOyyyyOORRK.', 'KRROOyyGGyyOORRK', 'KROOyGGBBGGyOORK',
    'KROOyGBKKBGyOORK', 'KKKKyGB..BGyKKKK', 'KWWWKGB..BGKWWWK', 'KWWWWK....KWWWWK',
    'KWWWWK....KWWWWK', '.KKKK......KKKK.', '................', '................'] },
  { day: '06-17', name: 'ネクタイ', note: 'ちちの日', move: 'sun-6-3', grid: [
    'KaWWWWKKKKWWWWaK', '.KaWWKBBBBKWWaK.', '..KaWKBBBBKWaK..', '...KaKBBBBKaK...',
    '....KKKBBKKK....', '.....KByBBK.....', '....KByBBByK....', '....KyBBByBK....',
    '...KyBBByBBBK...', '...KBBByBBByK...', '...KBByBBByBK...', '...KByBBByBBK...',
    '....KBBByBBK....', '.....KByBBK.....', '......KBBK......', '.......KK.......'] },
  { day: '06-18', name: 'おにぎり', note: 'おにぎりの日', grid: [
    '......KK', '.....KWW', '....KWWW', '...KWWWW', '..KWWWWW', '..KWWWWW', '.KWWWWWW', '.KWWWWWW',
    'KWWWWKKK', 'KWWWWKKK', 'KWWWWKKK', 'KWWWWKKK', 'KWWWWKKK', '.KKKKKKK', '........', '........'] },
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
    '......KK', '......KO', '.KK..KKK', '.KOKKyyy', '..KKyyyy', '..KyyWyy', 'KKKyyyyy', 'KOOyyyyy',
    'KOOyyyyy', 'KKKyyyyy', '..Kyyyyy', '..KKyyyy', '.KOKKyyy', '.KK..KKK', '......KO', '......KK'] },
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
    '.....KKK', '....KLLL', '...KLWLL', '...KLLLL', '..KKKKKK', '.KAAAAAA', 'KAAAAAAA', 'KAyAAyAA',
    'KAAAAAAA', '.Kaaaaaa', '..KKKKKK', '........', '........', '........', '........', '........'] },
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
    '....KKKK', '..KKOOOO', '.KOOWOOO', 'KOOOOOOO', 'KKKKKKKK', 'KGgGGgGG', 'KRRRRRRR', 'Kyyyyyyy',
    'KNNNNNNN', 'KNNNNNNN', 'KKKKKKKK', '.KOOOOOO', '..KOOOOO', '...KKKKK', '........', '........'] },
  { day: '07-05', name: 'ふうりん', grid: [
    '.......K', '.......K', '.....KKK', '....Klll', '...Kllll', '...Kllll', '..KRlRlR', '..Klllll',
    '..KLLLLL', '.......K', '.......K', '.......y', '.......y', '.......y', '.......y', '........'] },
  { day: '07-06', name: 'あさがお', grid: [
    '.....KKKvKK.....', '....KBBBvBBK....', '...KBBBBvBBBK...', '..KBBBBBvBBBBK..',
    '.KBBBBBBvBBBBBK.', '.KvvvBvvvvBvvvK.', '.KBBBvvWWvvBBBK.', '.KBBBBvWWvBBBBK.',
    '.KBBBBvvvvBBBBK.', '.KBBBvvBBvvBBBK.', '..KBBvBBBBvBBK..', '...KvvBBBBvvK...',
    '...GKBBBBBBKGG..', '.GGG.KKGKKKGGG..', '..GG...G....G...', '.......G........'] },
  { day: '07-07', name: 'ささかざり', note: 'たなばた', grid: [
    '.......KK.......', '.....KKGGK......', '....KGGKGK.KK...', '....KK.KGKKGGK..',
    '..KKK..KGKGGK...', '.KRRK..KGKKK....', '.KRRK..KGK.KKK..', '..KKK..KGKKyyK..',
    '.......KGKKyyK..', '..KKK..KGK.KKK..', '.KLLK..KGK......', '.KLLK..KGK.KKK..',
    '..KKK..KGKKPPK..', '.......KGKKPPK..', '.......KGK.KKK..', '.......KKK......'] },
  { day: '07-08', name: 'ほし', grid: [
    '.......K', '......Ky', '......Ky', '.....Kyy', '.....KyW', 'KKKKKyyW', 'Kyyyyyyy', '.Kyyyyyy',
    '..Kyyyyy', '...Kyyyy', '..KyyyyY', '..KyyyyY', '.KyyyKYY', '.KyyK.KY', '.KKK...K', '........'] },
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
    '......KK', '.....Kyy', '....KyYy', '....KYyy', '....KyYy', '....KYyy', '..KKKyYy', '.KGGKYyy',
    '.KGGKyYy', '..KGGKyy', '..KGGKyy', '...KGGKy', '...KGGGG', '....KGGG', '.....KGG', '......KK'] },
  { day: '07-17', name: 'ハス', grid: [
    '......KK', '.....KPP', '...KKKPP', '..KPPKPP', '.KPPpKPP', 'KPPppKPP', 'KPPPpKPP', '.KPPPPPP',
    '..KKKKKK', '.KGGGGGG', 'KGGgGGGG', 'KGGGGGGG', 'KKKKKKKK', 'LLLLLLLL', 'BBBBBBBB', '........'] },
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
    '.......K', '......KR', '.....KRR', '....KRRR', '....KKKK', '....KWWW', '....KWWL', '....KWLW',
    '....KWWL', '...KKWWW', '..KRKWWW', '.KRRKWWW', 'KRRRKWWW', 'KKKKKKKK', '.....KOO', '......Ky'] },
  { day: '07-21', name: 'クラゲ', grid: [
    '....KKKK', '..KKllll', '.KlWllll', 'Klllllll', 'KllLllll', 'Klllllll', 'Klllllll', '.KKKKKKK',
    '..KvKvKv', '.KvKvKvK', '..KvKvKv', '.KvKvKvK', '..KvKvKv', '.KvKvKvK', '..KK.K.K', '........'] },
  { day: '07-22', name: 'むぎわらぼうし', grid: [
    '................', '................', '......KKKK......', '.....KyyyyK.....',
    '....KyyyynyK....', '...KyynyyyyyK...', '...KyyyyyynyK...', '..KKRRRRRRRRKK..',
    '.KyyRRRRRRRRyyK.', 'KnyyyyyynyyyyyyK', 'KyyyynyyyyyynyyK', 'KYYyyyyyynyyyYYK',
    '.KYYyynyyyyyYYK.', '..KKYYYYYYYYKK..', '....KKKKKKKK....', '................'] },
  { day: '07-23', name: 'ナス', grid: [
    '.......D', '......DD', '....DGGG', '...DGDGD', '....Kuuu', '...Kuuuu', '...Kuuuu', '..Kuvuuu',
    '..Kuvuuu', '..Kuvuuu', '..Kuuuuu', '..Kuuuuu', '..Kuuuuu', '...Kuuuu', '....KKKK', '........'] },
  { day: '07-24', name: 'イカ', grid: [
    '......KK', '.....KWW', '....KWWW', '...KWWWW', '..KWWWWW', '.KWWWWWW', 'KWWWWWWW', '.KKKWWWW',
    '...KWWWW', '...KWWKW', '...KWWWW', '...KKKKK', '..KWKWKW', '.KWKWKWK', '.KK.K.K.', '........'] },
  { day: '07-25', name: 'かきごおり', note: 'かきごおりの日', grid: [
    '........', '......WW', '....WWRR', '...WRRRR', '..WRRRRW', '.WRRRWRR', '.WWRRRRR', 'KKKKKKKK',
    '.Kllllll', '..Klllll', '...Kllll', '....KKKK', '......Kl', '....KKll', '...KKKKK', '........'] },
  { day: '07-26', name: 'うなどん', grid: [
    '................', '................', '................', '..KKKKKKKKKKKK..',
    '.KNoNNoNNoNNoNK.', '.KNNkNNNkNNNkNK.', 'KNNoNNoNNoNNoNNK', 'KKKKKKKKKKKKKKKK',
    'KkkkkkkkkkkkkkkK', '.KkRkkkkkkkkRkK.', '.KkkkkkkkkkkkkK.', '..KkkkkkkkkkkK..',
    '...KKKKKKKKKK...', '....KkkkkkkK....', '....KKKKKKKK....', '................'] },
  { day: '07-27', name: 'スイカ', note: 'スイカの日', grid: [
    '................', '................', '................', 'KKKKKKKKKKKKKKKK',
    'KRRRRRRRRRRRRRRK', 'KRRKRRRKRRRKRRRK', '.KRRRRRRRRRRRRK.', '.KRRRKRRRRKRRRK.',
    '..KRRRRRRRRRRK..', '..KWWWWWWWWWWK..', '...KGGGGGGGGK...', '....KGGGGGGK....',
    '.....KKKKKK.....', '................', '................', '................'] },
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
    '....KKKK', '..KKBBBB', '.KBBByBB', 'KBBPBBBy', 'KBBBBPBy', 'KBBWBBBy', 'KBBBBWBy', 'KBRRByyW',
    'KBRRByyW', 'KBBBBWBy', 'KBBWBBBy', 'KBBBBPBy', 'KBBPBBBy', '.KBBByBB', '..KKBBBB', '....KKKK'] },
  { day: '08-02', name: 'カニ', grid: [
    '.KK.KK..', 'KRKKRK..', 'KRRRRK.K', 'KRRRRKKW', '.KKRRK.K', '...KKKRR', '..KRRRRR', '.KRRRRRR',
    'KKRRRRRR', 'K.KRRRRR', 'KKKRRRRR', 'K..KRRRR', 'KK..KKKK', '..K.K...', '..K.K...', '........'] },
  { day: '08-03', name: 'はさみ', note: 'はさみの日', grid: [
    '....KK..', '....KAK.', '....KAAK', '.....KAK', '.....KAA', '......KA', '......KK', '......KK',
    '....KKRK', '...KRRRK', '..KRRKRR', '..KRK.KR', '..KRRKRR', '...KRRRK', '....KKK.', '........'] },
  { day: '08-04', name: 'はし', note: 'はしの日', grid: [
    '................', '.............RR.', '............RR..', '...........RR.RR',
    '..........RR.RR.', '.........NN.RR..', '........NN.RR...', '.......NN.NN....',
    '......NN.NN.....', '.....NN.NN......', '....NN.NN.......', '...NN.NN........',
    '..NN.NN...AAA...', '.NN.NN...AAAAA..', '...NN...........', '..NN............'] },
  { day: '08-05', name: 'タコ', grid: [
    '....KKKK', '..KKRRRR', '.KRWWRRR', '.KRWRRRR', 'KRRRRRRR', 'KRRRRRRR', 'KRRWWRRR', 'KRRWKRRR',
    'KRRRRRRR', '.KRRRRRR', '..KKRRRR', '.KRKRRRR', 'KRKRKRRK', 'KRKRKRRK', '.K.K.KK.', '........'] },
  { day: '08-06', name: 'ひまわり', grid: [
    '....KK.K', '..KKyyKy', '.KyyKKyy', '.KyKNNNN', 'KyyKNNkN', 'KyKNNkNN', 'KyyKNNkN', '.KyKNNNN',
    '.KyyKKyy', '..KKyyKy', '....KKKK', '...KK.KG', '..KGGKKG', '...KGGGG', '......KG', '......KK'] },
  { day: '08-07', name: 'バナナ', note: 'バナナの日', grid: [
    '................', '................', '............KK..', '...........KNNK.',
    '..........KyyK..', '..........KyyK..', '.........KyyyK..', '........KyyyyK..',
    '.......KyyyyK...', '......KyyyyK....', '....KKyyyyK.....', '..KKyyyyyK......',
    '.KyyyyyyK.......', '.KYYYYKK........', '..KKKK..........', '................'] },
  { day: '08-08', name: 'そろばん', note: 'そろばんの日', grid: [
    '................', '................', 'NNNNNNNNNNNNNNNN', 'Nkk.kk.aa.kk.kkN',
    'Naa.aa.kk.aa.aaN', 'NNNNNNNNNNNNNNNN', 'Nkk.aa.kk.kk.aaN', 'Nkk.kk.kk.kk.kkN',
    'Naa.kk.aa.kk.kkN', 'Nkk.kk.kk.aa.kkN', 'Nkk.kk.kk.kk.aaN', 'NNNNNNNNNNNNNNNN',
    '................', '................', '................', '................'] },
  { day: '08-09', name: 'クジラ', grid: [
    '......KK.KK.....', '.....KLLKLLK....', '......KKLKK.....', '.......KLK......',
    '...KKKKKKKK.....', '..KBBBBBBBBKK...', '.KBBBBBBBBBBBK.K', 'KBBBBBBBBBBBBKKB',
    'KBBWBBBBBBBBBBKB', 'KBBKBBBBBBBBBBKB', 'KWWWWWWBBBBBBKK.', 'KWWWWWWWBBBBK...',
    '.KKKKKKKKKKK....', '................', '................', '................'] },
  { day: '08-10', name: 'ライオン', note: 'せかいライオンの日', grid: [
    '..KK.KK.', '.KOOKOO.', 'KOOOKOOO', 'KOOKyyyy', 'KOOKyyyy', 'KOOKyKyy', 'KOOKyyyy', 'KOOKyyyK',
    'KOOKyyyy', 'KOOKyyKK', 'KOOKyyyy', 'KOOOKyyy', '.KOOOKKK', '..KKOKOO', '....KK.K', '........'] },
  { day: '08-11', name: 'テント', note: '山の日', grid: [
    '........', '........', '.......K', '......KO', '.....KOO', '....KOOO', '...KOOOk', '...KOOkk',
    '..KOOOkk', '..KOOkkk', '.KOOOkkk', '.KOOkkkk', 'KOOOkkkk', 'KKKKKKKK', 'GGGGGGGG', '........'] },
  { day: '08-12', name: 'トンボ', grid: [
    '.....KKK', '.....KBB', 'KKKK.KBB', 'KlllKKRR', 'KllllKRR', '.KKKKKRR', 'KKKK.KRR', 'KlllKKRR',
    'KllllKRR', '.KKKKKRR', '......KR', '......KR', '......KR', '......KR', '......KR', '......KK'] },
  { day: '08-13', name: 'マンボウ', grid: [
    '.......KKK......', '......KAAK......', '.....KAAAK......', '....KAAAAK......',
    '...KAAAAAAK.....', '..KAAAAAAAAKK...', '.KAAWAAAAAAAAK..', 'KAAKWAAAAAAAAAK.',
    'KAAAAAAAAAAAAAK.', '.KAAAAAAAAAAAaK.', '..KAAAAAAAAAAK..', '...KAAAAAAKK....',
    '....KAAAAK......', '.....KAAAK......', '......KAAK......', '.......KKK......'] },
  { day: '08-14', name: 'そうめん', grid: [
    '................', '................', '................', '................',
    '....KKKKKKKK....', '..KKWWWWWWWWKK..', '.KWWGWWWRWWGWWK.', 'KKKKKKKKKKKKKKKK',
    'KLLLLLLLLLLLLLLK', '.KLLLLLLLLLLLLK.', '..KLLLLLLLLLLK..', '...KKKKKKKKKK...',
    '....KLLLLLLK....', '....KKKKKKKK....', '................', '................'] },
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
    '....KK.K', '....KGKG', '...KKGGK', '..KGGGGG', '....KKKK', '...KyyYy', '..KyYyyY', '..KyyYyy',
    '..KyYyyY', '..KyyYyy', '..KyYyyY', '..KyyYyy', '..KyYyyY', '...KyyYy', '....KKKK', '........'] },
  { day: '08-18', name: 'サボテン', grid: [
    '......KK', '.....KPP', '.....KKK', '.....KGG', '.KK..KGG', 'KGGK.KGG', 'KGGK.KGG', 'KGGKKKGG',
    '.KGGGGGG', '..KKKGGG', '.....KGG', '...KKKKK', '...KOOOO', '...KOOOO', '....KOOO', '....KKKK'] },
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
    '......KK', '...KKKGG', '...KGGGG', '..KKKKKK', '.KRRRRRR', 'KRWWRRRR', 'KRWRRRRR', 'KRRRRRRR',
    'KRRRRRRR', 'KRRRRRRR', 'KRRRRRRR', '.KRRRRRR', '..KRRRRR', '...KKKKK', '........', '........'] },
  { day: '08-22', name: 'かみなり', grid: [
    '.......KKKKKKK..', '......KyyyyyyK..', '.....KyyyyyyK...', '....KyyyyyyK....',
    '...KyyyyyyK.....', '..KyyyyyyyKKKK..', '..KyyyyyyyyyyK..', '...KKKKKyyyyK...',
    '.......KyyyK....', '......KyyyK.....', '.....KyyyK......', '....KyyyK.......',
    '...KyyyK........', '..KyyyK.........', '..KyyK..........', '..KKK...........'] },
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
    '...........KK...', '..........KGGK..', '........KKGGK...', '.......KGGKKGGK.',
    '........KKKGGK..', '.......KOOOKK...', '......KOOOOOK...', '.....KOOoOOOK...',
    '....KOOOOOOK....', '...KOOoOOOK.....', '..KOOOOOOK......', '..KOOoOOK.......',
    '.KOOOOOK........', '.KOOOK..........', '.KOOOK..........', '.KKKK...........'] },
  /* ---------- 9がつ ---------- */
  { day: '09-01', name: 'ヘルメット', note: 'ぼうさいの日', grid: [
    '........', '........', '........', '.....KKK', '...KKyyy', '..KyyyyY', '.KyWyyyG', '.KyWyyGG',
    '.KyyyyyG', 'KKKKKKKK', 'KyyyyyyY', '.KKKKKKK', '........', '........', '........', '........'] },
  { day: '09-02', name: 'めだまやき', grid: [
    '................', '....KKKKKK......', '..KKWWWWWWKK....', '.KWWWWWWWWWWKK..',
    '.KWWWWKKKKWWWWK.', 'KWWWWKyyyyKWWWWK', 'KWWWKyyWyyyKWWWK', 'KWWWKyyyyyyKWWWK',
    'KWWWWKyyyYKWWWWK', 'KWWWWWKKKKWWWWWk', '.KWWWWWWWWWWWWK.', '..KWWWWWWWWWWK..',
    '...KKWWWWWWKK...', '.....KKKKKK.....', '................', '................'] },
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
    '......KK.KK.....', '.....KNNKGGK....', '...KKKKKKKKKK...', '..KVVVKVVVKVVK..',
    '.KVWVVKVVVKVVK..', '.KVVVVVVVVVVVK..', '..KKVVVVVVVKK...', '...KVVVKVVVK....',
    '...KVWVKVVVK....', '....KVVVVVK.....', '....KKVVVKK.....', '.....KVVVK......',
    '.....KVVVK......', '......KVK.......', '.......K........', '................'] },
  { day: '09-14', name: 'くるま', grid: [
    '................', '................', '................', '....KKKKKKKK....',
    '...KRRRRRRRRK...', '..KRKLLKKLLKRK..', '.KRRKLLKKLLKRRK.', 'KRRRRRRRRRRRRRRK',
    'KRRRRRRRRRRRRRyK', 'KRRRRRRRRRRRRRRK', 'KRRKKKKRRKKKKRRK', '.KKKaaKKKKaaKKK.',
    '...KaaK..KaaK...', '....KK....KK....', '................', '................'] },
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
    '.....KK.KK......', '..KK.KRKRK.KK...', '.KRRKKRRRKKRRK..', 'KRRRRKRRRKRRRRK.',
    '.KKRRRRRRRRRKK..', '..KRRKRRRKRRK...', '...KKKRRRKKK....', '......KDK.......',
    '......KGK.......', '......KGK.......', '......KGK.......', '......KGK.......',
    '......KGK.......', '......KGK.......', '......KGK.......', '......KKK.......'] },
  { day: '09-19', name: 'バスケットボール', grid: [
    '.....KKKKKK.....', '...KKOOKOOOKK...', '..KOKOOKOOOKOK..', '.KOOKKOKOOKKOOK.',
    '.KOOOKOKOOKOOOK.', 'KOOOOKOKOOKOOOOK', 'KOOOOOKKOKOOOOOK', 'KKKKKKKKKKKKKKKK',
    'KOOOOOKKOKOOOOOK', 'KOOOOOKKOKOOOOOK', 'KOOOOKOKOOKOOOOK', '.KOOOKOKOOKOOOK.',
    '.KOOKKOKOOKKOOK.', '..KOKOOKOOOKOK..', '...KKOOKOOOKK...', '.....KKKKKK.....'] },
  { day: '09-20', name: 'バス', note: 'バスの日', grid: [
    '................', '................', '................', '.KKKKKKKKKKKKKK.',
    'KyyyyyyyyyyyyyyK', 'KyKLLKKLLKKLLKyK', 'KyKLLKKLLKKLLKyK', 'KyyyyyyyyyyyyyyK',
    'KGGGGGGGGGGGGGGK', 'KyyyyyyyyyyyyyyK', 'KyyKKKKyyKKKKyyK', '.KKKaaKKKKaaKKK.',
    '...KaaK..KaaK...', '....KK....KK....', '................', '................'] },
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
    '..........KKKK..', '.........KyyyyK.', '..KKK....KyyyyK.', '.KnnnK...KyyyyK.',
    '.KnnKK....KKKK..', '.KnnK..KKK......', '..KKGKKnnnK.....', '....KGKnnK......',
    '....KGKKGK......', '....KGK.KGK.....', '...KGGK.KGK.....', '...KGK..KGGK....',
    '....KGK.KGK.....', '....KGK.KGK.....', '....KKK.KKK.....', '................'] },
  { day: '09-25', name: 'つきみだんご', note: 'じゅうごや', move: 'moon', grid: [
    '......KK', '.....KWW', '....KKKK', '...KWWKW', '...KKKKK', '..KWWKWW', '..KKKKKK', '.KWWKWWK',
    '.KKKKKKK', 'KNNNNNNN', 'KKKKKKKK', '.KNNNNNN', '.KNKKKNN', '.KNNNNNN', '.KK...KK', '........'] },
  { day: '09-26', name: 'ウサギ', grid: [
    '..KK....', '.KWWK...', '.KWPWK..', '.KWPWK..', '.KWPWKKK', '.KWWWWWW', 'KWWWWWWW', 'KWWKWWWW',
    'KWWWWWWW', 'KWPWWWWW', 'KWWWWWWP', '.KWWWWWW', '..KWWWWW', '...KKKKK', '........', '........'] },
  { day: '09-27', name: 'おつきさま', grid: [
    '......KKKK......', '....KKyyyyK.....', '...KyyyyyK......', '..KyyyyKK...KK..',
    '.KyyyyK....KyyK.', '.KyyyK......KK..', 'KyyyyK..........', 'KyyyyK..........',
    'KyyyyK.....KK...', '.KyyyK....KyyK..', '.KyyyyK....KK...', '..KyyyyKK.......',
    '...KyyyyyK......', '....KKyyyyK.....', '......KKKK......', '................'] },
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
    '....KKKK', '..KKnnnn', '.Knkknnn', '.Knnnnnn', 'Knnnnkkn', 'Knnnnnnn', 'Knnkknnn', 'Knnnnnnn',
    'Knnnnnkk', 'Knnkknnn', 'Knnnnnnn', '.Knnnnkn', '.Knnkknn', '..KKnnnn', '....KKKK', '........'] },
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
    '........', '.KKKKKKK', 'KyyKyyyy', 'KyyKyWyy', 'KyyKyyyy', '.KKKyyyy', '...Kyyyy', '....Kyyy',
    '.....Kyy', '......Ky', '......Ky', '....KKyy', '...KNNNN', '..KNNNNN', '..KKKKKK', '........'] },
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
    '..KK.KK.', '.KyyKyyK', 'KyyyKyyy', 'Kyyyyyyy', 'Kyyyyyyy', '.KyyYyyy', '.KyyyyYy', '..Kyyyyy',
    '...Kyyyy', '....Kyyy', '.....Kyy', '......KN', '......KN', '......KN', '......KK', '........'] },
  { day: '10-07', name: 'もみじ', grid: [
    '................', '.......KK.......', '......KRrK......', '......KRrK......',
    '.KKKKKKRrKKKKKK.', 'KRRRRRRRrRRRRRRK', '.KrrrrRRrRrrrrK.', '..KKRRrrrrRRKK..',
    '....KRRrrRRK....', '....KRrRRrRK....', '....KrrRRrrK....', '...KRrRNKRrRK...',
    '...KrKKN.KKrK...', '....K..N...K....', '.......N........', '.......N........'] },
  { day: '10-08', name: 'コウモリ', grid: [
    '........', '........', '........', '......K.', '......KK', 'K.....KK', 'KK...KKK', 'KKK.KKWK',
    'KKKKKKKK', '.KKKKKKK', '..KK.KKK', '...K..KK', '.......K', '........', '........', '........'] },
  { day: '10-09', name: 'はた', grid: [
    '..KK............', '.KAAKKKKKKKK....', '.KAAKRRRRRRRK...', '.KAAKRRyyyyRRK..',
    '.KAAKRyyyyyyRK..', '.KAAKRRyyyyRRK..', '.KAAKRRRRRRRK...', '.KAAKKKKKKKK....',
    '.KAAK...........', '.KAAK...........', '.KAAK...........', '.KAAK...........',
    'KKAAKK..........', 'KAAAAK..........', 'KKKKKK..........', '................'] },
  { day: '10-10', name: 'めがね', note: 'めのあいごデー', grid: [
    '................', '................', '................', '................',
    '................', '.KKKKK....KKKKK.', 'KLLLWLKKKKLLLWLK', 'KLLWLLK..KLLWLLK',
    'KLLLLLK..KLLLLLK', 'KLLLLLK..KLLLLLK', '.KKKKK....KKKKK.', '................',
    '................', '................', '................', '................'] },
  { day: '10-11', name: 'リンゴ', grid: [
    '.......K', '......KN', '....KKNG', '..KKRRKK', '.KRRRRRR', 'KRWWRRRR', 'KRWRRRRR', 'KRRRRRRR',
    'KRRRRRRR', 'KRRRRRRR', 'KRRRRRRR', '.KRRRRRR', '.KRRRRRR', '..KRRRRR', '...KKRKK', '........'] },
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
    '......KKKKKKKKKK', '....KKWWWWWWWWWK', '..KKWWKLLKLLKWWK', '.KWWWWWWWWWWWWWK',
    'KBBBBBBBBBBBBBBK', 'KWWWWWWWWWWWWWWK', 'KBBBBBBBBBBBBBBK', '.KKKKKKKKKKKKKKK',
    '..KaaK....KaaK..', '..KKKK....KKKK..', '................', '................'] },
  { day: '10-15', name: 'クマ', grid: [
    '.KKK....', 'KNNNK...', 'KNnNKKKK', '.KNNNNNN', '.KNNNNNN', 'KNNNNNNN', 'KNNKNNNN', 'KNNNNNNN',
    'KNNNNnnn', 'KNNNnKKK', '.KNNnnnn', '.KNNnKKn', '..KNNNNN', '...KNNNN', '....KKKK', '........'] },
  { day: '10-16', name: 'いね', grid: [
    '.KKK.KKK.KKK....', 'KyyK.KyyK.KyyK..', 'KyYK.KyYK.KyYK..', '.KKGKKKGKKKGK...',
    '...KGK.KGK.KGK..', '...KGK.KGK.KGK..', '...KGK.KGK.KGK..', '..KKGK.KGK.KGK..',
    '.KGGGK.KGK.KGK..', '..KKGK.KGKKGGK..', '...KGK.KGKGGK...', '...KGK.KGKKK....',
    '...KGK.KGK......', 'KKKKGKKKGKKKKKKK', 'KNNNNNNNNNNNNNNK', 'KKKKKKKKKKKKKKKK'] },
  { day: '10-17', name: 'キノコ', grid: [
    '....KKKK', '..KKRRRR', '.KRRWWRR', 'KRRWWRRR', 'KRRRRRRR', 'KRWRRRRW', 'KRRRRRRR', 'KKKKKKKK',
    '....KWWW', '....KWWW', '....KWWW', '....KWWW', '....KWWW', '....KWWW', '.....KKK', '........'] },
  { day: '10-18', name: 'ブーツ', grid: [
    '................', '..KKKKKK........', '..KWWWWK........', '..KNNNNK........',
    '..KNNNNK........', '..KNNNNK........', '..KNNNNK........', '..KNNNNK........',
    '..KNNNNKKKK.....', '..KNNNNNNNNKK...', '..KNNNNNNNNNNK..', '..KkkkkkkkkkkkK.',
    '..KkkK.KKKKKKK..', '..KKKK..........', '................', '................'] },
  { day: '10-19', name: 'ハンバーグ', grid: [
    '................', '................', '................', '................',
    '....KKKKKKK.....', '...KNNNNNNNK....', '..KNkNNNNNkNK...', '..KNNNNNNNNNK...',
    '.KKNNNNNNNNNKGGK', 'KWWKKKKKKKKKKOOK', 'KWWWWWWWWWWWWWWK', '.KaaaaaaaaaaaaK.',
    '..KKKKKKKKKKKK..', '................', '................', '................'] },
  { day: '10-20', name: 'コアラ', grid: [
    'KKKK....', 'KAAAK...', 'KAWWKKKK', 'KAWAAAAA', '.KAAAAAA', '.KAAAAAA', 'KAAKAAAA', 'KAAAAAKK',
    'KAAAAAKK', 'KAAAAAKK', '.KAAAAKK', '.KAAAAAA', '..KAAAAA', '...KAAAA', '....KKKK', '........'] },
  { day: '10-21', name: 'ミノムシ', grid: [
    '.......K', '.......K', '.......K', '......kN', '.....kNn', '.....NnN', '....kNkn', '....nNNk',
    '....NkNn', '....kNnN', '....NnkN', '.....NkN', '.....kNn', '......Nk', '.......k', '........'] },
  { day: '10-22', name: 'まほうのつえ', grid: [
    '.....K..........', '....KyK.....W...', '....KyK....W.W..', '.KKKyyyKKK..W...',
    'KyyyyyyyyyK.....', '.KKyyyyyKK......', '..KyyyyyK....W..', '..KyyyyyK.......',
    '..KyKKKyK.......', '.W.K...KNK......', '........KNK.....', '.........KNK....',
    '....P.....KNK...', '...........KNK..', '............KNK.', '.............KNK'] },
  { day: '10-23', name: 'クモのす', grid: [
    'K......K......K.', '.K.....K.....K..', '..K.KK.K.KK.K...', '...K..KKK..K....',
    '..K..K.K.K..K...', '..K.K..K..K.K...', '...K...K...K....', 'KKKKKKKKKKKKKKKK',
    '...K...K...K....', '..K.K..K..K.K...', '..K..K.KKK..K...', '...K..KKKKK.K...',
    '..K.KK.KKK.KK...', '.K.....K..K..K..', 'K......K......K.', '................'] },
  { day: '10-24', name: 'ドーナツ', grid: [
    '....KKKK', '..KKPPPP', '.KPPyPPW', '.KPPPPPP', 'KPLPPKKK', 'KPPPK...', 'KPPPK...', 'KPPPK...',
    'KPPPK...', 'KPPPK...', 'KnPPKKKK', '.KnnPPnn', '.Knnnnnn', '..KKnnnn', '....KKKK', '........'] },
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
    '.KKK....', 'KKKKK...', 'KKKKKKKK', '.KWWWWWW', '.KWWWWWW', 'KWWKKWWW', 'KWKKKWWW', 'KWKKKWWW',
    'KWWKKWWW', 'KWWWWWWK', 'KWWWWWWK', '.KWWWWWW', '..KWWWWW', '...KWWWW', '....KKKK', '........'] },
  { day: '10-29', name: 'まじょのぼうし', grid: [
    '..........K.....', '.........KuK....', '........KuuK....', '.......KuuuK....',
    '......KuuuuK....', '......KuuuuuK...', '.....KuuuuuuK...', '.....KyyyyyyyK..',
    '....KuuuuuuuuK..', '.KKuuuuuuuuuuKK.', 'KuuuuuuuuuuuuuuK', '.KKKKKKKKKKKKKK.',
    '................', '................', '................', '................'] },
  { day: '10-30', name: 'おばけ', grid: [
    '.....KKK', '...KKWWW', '..KWWWWW', '.KWWWWWW', '.KWWWWWW', 'KWWKWWWW', 'KWWKWWWW', 'KWPWWWWW',
    'KWWWWWWK', 'KWWWWWWW', 'KWWWWWWW', 'KWWWWWWW', 'KWWWWWWW', 'KWWKWWKW', '.KK.KK.K', '........'] },
  { day: '10-31', name: 'かぼちゃおばけ', note: 'ハロウィン', grid: [
    '......KK', '......KG', '...KKKKK', '..KOOOOO', '.KOOOOOO', 'KOOOKOOO', 'KOOKKKOO', 'KOOOOOOO',
    'KOOOOOOK', 'KOOKOOOO', 'KOOOKKKK', 'KOOOKOKK', '.KOOOOOO', '..KOOOOO', '...KKKKK', '........'] },
  /* ---------- 11がつ ---------- */
  { day: '11-01', name: 'イヌ', note: 'イヌの日', grid: [
    'KKK.....', 'KNNK.KKK', 'KNNKKnnn', 'KNNKnnnn', 'KNNKnnnn', 'KNNKnKnn', 'KNNKnnnn', '.KKKnWWn',
    '..KnWWKK', '..KnWWWK', '..KnWWPP', '...Knnnn', '....KNNN', '.....KKK', '........', '........'] },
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
    '....KKKK', '..KKnnnn', '.KnnOyyy', '.KnOyyRy', 'KnOyyRRy', 'KnOyGyyy', 'KnOyyyRy', 'KnOyyyyy',
    'KnOyRyyG', 'KnOyyRRy', 'KnOyyyyy', '.KnOyyRy', '.KnnOyyy', '..KKnnnn', '....KKKK', '........'] },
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
    '....KKKK', '..KKWWWW', '.KWWWWWW', 'KKWWWWWW', 'KnKWWKKK', 'KnnKnnnn', '.KKKnKnn', '..Knnnnn',
    '..Knnnnn', '..KnnnnP', '...KnnPP', '...Knnnn', '....Knnn', '.....KKK', '........', '........'] },
  { day: '11-17', name: 'おうち', grid: [
    '.......K', '......KR', '.....KRR', '....KRRR', '...KRRRR', '..KRRRRR', '.KRRRRRR', 'KKKKKKKK',
    '.Knnnnnn', '.KnLLnnK', '.KnLLnnN', '.KnnnnnN', '.KnnnnnN', '.KnnnnnN', '.KKKKKKK', '........'] },
  { day: '11-18', name: 'たまねぎ', grid: [
    '.......N', '.......N', '......No', '.....Koo', '....KoOo', '...KoOoo', '..KoOooo', '.KooOooo',
    '.KoOoooo', '.KoOoooo', '.KooOooo', '..KooOoo', '...KKooo', '....KKKK', '.....n.n', '....n..n'] },
  { day: '11-19', name: 'ゾウ', grid: [
    'KKKK....', 'KAAAKKKK', 'KAAKAAAA', 'KAAKAAAA', 'KAAKAAAA', 'KAAKAAKA', 'KAAKAAAA', '.KKKAAAA',
    '...KAAAA', '....KAAA', '.....KAA', '.....KAA', '.....KAA', '.....KAA', '......KK', '........'] },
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
    '..KKKKK.........', '.KyyyyyK........', 'KyyKKKyyKKKKKKKK', 'KyK...KyyyyyyyyK',
    'KyK...KyyyyyyyyK', 'KyyKKKyyKKKKyKKy', '.KyyyyyK...KyKKy', '..KKKKK....KKKKK',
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
    '......KK', '......KR', '...KKKKK', '...KAAAA', '...KAAyA', '...KAAAA', '...KAAKK', '...KKKKK',
    '.KKKBBBB', 'KAAKBBBy', 'KAAKBBBB', '.KKKBBBB', '...KKKKK', '...KAAKA', '...KAAKA', '...KKKKK'] },
  { day: '11-28', name: 'シカ', grid: [
    'N.N.....', 'N.N.N...', '.NNN....', '...NN...', 'KnK.KNNN', '.KnKNNNN', '..KNNNNN', '..KNKNNN',
    '...KNNNN', '....KNNe', '....KNee', '.....KeK', '......KK', '........', '........', '........'] },
  { day: '11-29', name: 'ほねつきにく', note: 'いいにくの日', grid: [
    '................', '............KKK.', '...........KWWWK', '.....KKKKKKWWWK.',
    '...KKNNNNNKWWK..', '..KNNNNNNNNKK...', '.KNNkNNNNNNNK...', '.KNNNNNNkNNNK...',
    '.KNNNNkNNNNNK...', '.KNNNNNNNNNNK...', '..KNNkNNNNNK....', '.KKNNNNNNKK.....',
    'KWWKkkkkK.......', 'KWWWK...........', '.KKK............', '................'] },
  { day: '11-30', name: 'ポインセチア', grid: [
    '........', '....KK..', '...KRRK.', '...KRRRK', '...KRRRR', '...KKRRR', '.KKRRRRR', 'KRRRRRRy',
    'KRRRRRRy', '.KKRRRRR', '...KKRRR', '...KRRRR', '...KRRRK', '...KRRK.', '....KK..', '........'] },
  /* ---------- 12がつ ---------- */
  { day: '12-01', name: 'ポップコーン', note: 'えいがの日', grid: [
    '..KKKK.K', '.KWWWWKW', 'KWWWWWWW', 'KWWyWWyW', 'KKKKKKKK', '.KRRWWRR', '.KRRWWRR', '.KRRWWRR',
    '..KRWWRR', '..KRWWRR', '..KRWWRR', '..KRWWRR', '..KRWWRR', '..KKKKKK', '........', '........'] },
  { day: '12-02', name: 'カレンダー', grid: [
    '................', '...K..K..K..K...', '.KKKKKKKKKKKKKK.', '.KRRRRRRRRRRRRK.',
    '.KRRRRRRRRRRRRK.', '.KWWWWWWWWWWWWK.', '.KWAWAWAWAWAWWK.', '.KWWWWWWWWWWWWK.',
    '.KWAWAWAWAWAWWK.', '.KWWWWWWWWWWWWK.', '.KWAWAWAWRWAWWK.', '.KWWWWWWWWWWWWK.',
    '.KWAWAWAWAWAWWK.', '.KWWWWWWWWWWWWK.', '.KKKKKKKKKKKKKK.', '................'] },
  { day: '12-03', name: 'ミカン', note: 'みかんの日', grid: [
    '......KK', '.....KGG', '...KKKKK', '..KOOOOO', '.KOOOOOO', 'KOOWOOOO', 'KOOOOOOO', 'KOOOOOOO',
    'KOOOOOOO', 'KOOOOOOO', 'KOOOOOOO', '.KOOOOOO', '.KOOOOOO', '..KOOOOO', '...KKKKK', '........'] },
  { day: '12-04', name: 'ネギ', grid: [
    '.KK.....', 'KGGK....', '.KGGK...', '..KGGK..', '...KGGKK', '....KGGG', '.....KGG', '.....KWW',
    '.....KWW', '.....KWW', '.....KWW', '.....KWW', '.....KWW', '.....KKK', '....KnKn', '........'] },
  { day: '12-05', name: 'トナカイ', grid: [
    'N...N...', 'N.N.N...', 'NNNNN...', '..NN....', 'KK..KKKK', 'KnKKNNNN', '.KKNNNNN', '...KNKNN',
    '...KNNNN', '....KNNn', '....KNnn', '....KnRR', '.....KKK', '........', '........', '........'] },
  { day: '12-06', name: 'キャンディケイン', grid: [
    '....KKKKKKK.....', '...KRWWRRWWK....', '..KRWWRRWWRK....', '..KWWRRKWRRWK...',
    '..KWRRK.KRWWK...', '..KRRK..KWWRK...', '...KK...KWRRK...', '........KRRWK...',
    '........KRWWK...', '........KWWRK...', '........KWRRK...', '........KRRWK...',
    '........KRWWK...', '........KWWRK...', '........KWRRK...', '........KRRWK...'] },
  { day: '12-07', name: 'リース', grid: [
    '....KKKK', '..KKGGGG', '.KGGyGGG', '.KGGGGGG', 'KGRGKKKK', 'KGGK....', 'KGGK....', 'KGGK....',
    'KGGK....', 'KGgK....', 'KGGKKKKK', '.KGGGRRR', '.KGGGRRR', '..KKGRKR', '....KKKK', '........'] },
  { day: '12-08', name: 'ベル', grid: [
    '......KK', '.....KRR', '....KKKK', '...Kyyyy', '...KyWyy', '..Kyyyyy', '..Kyyyyy', '..Kyyyyy',
    '.Kyyyyyy', '.Kyyyyyy', 'Kyyyyyyy', 'Kyyyyyyy', 'KKKKKKKK', '......KO', '......KK', '........'] },
  { day: '12-09', name: 'どせい', grid: [
    '................', '................', '................', '.....KKKKKK.....',
    '....KyyyyyyK....', '...KyyyyyyyyK...', '..KKyyyyyyyyKK..', 'KKOOyyyyyyyyOOKK',
    'KOOOOOOOOOOOOOOK', 'KKOOyyyyyyyyOOKK', '..KKyyyyyyyyKK..', '...KyyyyyyyyK...',
    '....KyyyyyyK....', '.....KKKKKK.....', '................', '................'] },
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
    '................', '................', '................', '................',
    '.....KK...KK....', '....KBBK.KBBK...', '....KBBKKKBBK...', '...KBBBBBBBBBK..',
    '..KBBBBBBBBBBBK.', '.KRRRRRRRRRRRRRK', '..KKKKKKKKKKKKK.', '.KWWWWWWWWWWWWWK',
    'KWWWWWWaaWWWWWWK', 'KWWWWWWWWWWWWWWK', 'KKKKKKKKKKKKKKKK', '................'] },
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
    '......KK', '......KW', '......KW', '......KW', '.....KWW', '....KWWW', '..KKWWWW', 'KKBBBBWW',
    'KWWWWWWW', '.KKKKKWW', '......KW', '......KW', '....KKWW', '...KWWWW', '...KKKKK', '........'] },
  { day: '12-18', name: 'エビフライ', grid: [
    '................', '............RRR.', '............RRR.', '............RRR.',
    '.........KKK.R..', '.......KKnonK...', '.....KKnnnnonK..', '....KnnonnnnK...',
    '...KnnnnonnnK...', '..KnonnnnonK....', '.KnnnonnnnK.....', '.KnnnnonnK......',
    '.KonnnnKK.......', '..KKKKK.........', '................', '................'] },
  { day: '12-19', name: 'かまくら', grid: [
    '........', '........', '....KKKK', '..KKWWWW', '.KWWWWWW', 'KWWWWWWW', 'KWWWWWWK', 'KWWWWWKk',
    'KWWWWWKk', 'KWWWWWKk', 'KWWWWWKk', 'KWWWWWKk', 'KWWWWWKk', 'KKKKKKKK', '........', '........'] },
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
    '......KK', '.....KGG', '....KRRR', '....KRRR', '..KKKKKK', '.KWWWWWW', 'KWWWWWWW', 'Kyyyyyyy',
    'KWWWWWWW', 'KWRRWRRW', 'Kyyyyyyy', 'KWWWWWWW', 'KKKKKKKK', 'Kaaaaaaa', '.KKKKKKK', '........'] },
  { day: '12-25', name: 'クリスマスツリー', note: 'クリスマス', grid: [
    '......KK', '.....Kyy', '.....KKK', '....KGGG', '...KGRGG', '..KGGGGG', '...KGGGG', '..KGGGyG',
    '.KGGGGGG', 'KGRGGGGG', '..KGGLGG', '.KGGGGGG', 'KGLGGGGG', 'KKKKKKKK', '.....KNN', '...KKKKK'] },
  { day: '12-26', name: 'プレゼント', grid: [
    '........', '...KK.KK', '..KyyKyy', '..KyyKyy', '.KKKKKKK', '.KRRRRKy', '.KRRRRKy', '.Kyyyyyy',
    '.KRRRRKy', '.KRRRRKy', '.KRRRRKy', '.KRRRRKy', '.KRRRRKy', '.KRRRRKy', '.KKKKKKK', '........'] },
  { day: '12-27', name: 'バケツ', grid: [
    '........', '....KKKK', '...K....', '..K.....', 'KKKKKKKK', 'KBlBBBBB', '.KBlBBBB', '.KBlBBBB',
    '.KBBBBBB', '..KBBBBB', '..KBBBBB', '..KBBBBB', '...KKKKK', '........', '........', '........'] },
  { day: '12-28', name: 'うすときね', grid: [
    '...........KKKK.', '..........KNNNNK', '..........KNNNNK', '...........KKKK.',
    '..........KN....', '.........KN.....', '........KN......', '...KWWWWWWWK....',
    '..KNNNNNNNNNK...', '..KNkNNNNNkNK...', '...KNNNNNNNK....', '....KNNNNNK.....',
    '...KNNNNNNNK....', '..KNNNNNNNNNK...', '..KKKKKKKKKKK...', '................'] },
  { day: '12-29', name: 'しめかざり', grid: [
    '.....KKK', '....KOOO', '..KKKKOO', '.KGGKnNn', 'KGGnNnNn', '.KKnNnNn', '..KKWWKW', '...KWWKW',
    '..KKWWKW', '...KWWKW', '....KKnn', '.....Knn', '....Knnn', '....KnKn', '....KK.K', '........'] },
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
