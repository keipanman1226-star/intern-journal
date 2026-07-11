import TinySegmenter from "tiny-segmenter";

// TinySegmenterは辞書を持たない統計的な分かち書きのため品詞判定ができない。
// 頻出する助詞・助動詞・汎用語をストップワードとして除外することで、
// 自己分析の参考になりそうな語だけをおおまかに残す。
const STOPWORDS = new Set([
  "の","に","は","を","た","が","で","て","と","し","れ","さ","ある","いる",
  "も","する","から","な","こと","として","い","や","れる","など","なっ",
  "ない","この","ため","その","あっ","よう","また","もの","という","あり",
  "まで","られ","なる","へ","か","だ","これ","によって","により","おり",
  "より","による","ず","なり","られる","において","ば","なかっ","なく",
  "しかし","について","せ","だっ","その後","できる","それ","う","ので",
  "なお","のみ","でき","き","つ","における","および","いう","さらに",
  "でも","ら","たり","その他","たち","ます","ん","なら","特に","せる",
  "及び","これら","とき","では","にて","ほか","ながら","うち","そして",
  "とともに","ただし","かつて","それぞれ","または","お","ほど","ものの",
  "ほとんど","といった","です","とも","ところ","ここ","でしょう","ました",
  "ません","でした","ですが","した","して","され","します","でき",
  "こと","もの","ところ","よう","ため","そう","これ","それ","あれ","どう",
  "私","僕","自分","今回","以下","以上","感じ","思い","思っ","感じる",
  "感じた","気づき","気づい","非常","とても","かなり","本当","実際",
  "一番","一つ","二つ","三つ","少し","多く","多い","色々","様々","全体",
  "全体的",
]);

// 数字・英数字のみのトークン(記号や単位の残骸)
const NOISE_PATTERN = /^[0-9０-９a-zA-Zａ-ｚＡ-Ｚ]+$/;
// 記号・空白のみのトークン
const SYMBOL_PATTERN =
  /^[\s　-〿!-/:-@[-`{-~、。・「」『』（）()【】[\]…!?"'"']+$/;

export interface KeywordCount {
  word: string;
  count: number;
}

export function extractKeywords(texts: string[], limit = 15): KeywordCount[] {
  const segmenter = new TinySegmenter();
  const counts = new Map<string, number>();

  for (const text of texts) {
    if (!text) continue;
    const tokens = segmenter.segment(text);
    for (const rawToken of tokens) {
      const token = rawToken.trim();
      if (token.length < 2) continue;
      if (STOPWORDS.has(token)) continue;
      if (NOISE_PATTERN.test(token)) continue;
      if (SYMBOL_PATTERN.test(token)) continue;
      counts.set(token, (counts.get(token) ?? 0) + 1);
    }
  }

  return Array.from(counts.entries())
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word, "ja"))
    .slice(0, limit);
}
