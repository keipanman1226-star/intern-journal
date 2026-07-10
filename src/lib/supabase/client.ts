import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Database の型を生成していないため、明示的に `any` スキーマを指定する。
// (最近の @supabase/supabase-js は Database 未指定だとテーブル行の型が
//  `never` に解決されてしまうため、意図的に any を渡して回避している)
let client: ReturnType<typeof createSupabaseClient<any, any, any>> | undefined;

/**
 * ブラウザ用の Supabase クライアント(シングルトン)。
 * GitHub Pages のような静的ホスティングではサーバーが存在しないため、
 * 認証・データ取得はすべてこのクライアントからブラウザ上で直接行う。
 * セッションは自動的に localStorage に保存される。
 */
export function createClient() {
  if (client) return client;
  client = createSupabaseClient<any, any, any>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  return client;
}
