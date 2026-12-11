export const LOCALE_COOKIE = "lang";

export const locales = ["en", "ja"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function resolveLocale(value: string | undefined): Locale {
  return value === "ja" ? "ja" : defaultLocale;
}

const en = {
  common: {
    logOut: "Log out",
    language: "Language",
  },
  home: {
    write: "Write",
    signIn: "Sign in",
    signedInAs: "Signed in as",
  },
  notes: {
    title: "Title",
    body: "Write",
    save: "Save",
    loadFailed: "Could not load notes.",
    empty: "No notes yet.",
    loading: "Loading",
    edit: "Edit",
    delete: "Delete",
    cancel: "Cancel",
    saving: "Saving...",
    confirmDelete: "Delete this note?",
    missingNote: "Missing note.",
    titleRequired: "A title is required.",
    saveFailed: "Could not save the note.",
    deleteFailed: "Could not delete the note.",
  },
  login: {
    title: "Sign in",
    email: "Email",
    password: "Password",
    submit: "Sign in",
    pending: "Signing in...",
    forgot: "Forgot password",
    create: "Create account",
    failed: "Could not sign in. Check your connection and try again.",
  },
  signUp: {
    title: "Create account",
    email: "Email",
    password: "Password",
    submit: "Create account",
    pending: "Creating account...",
    confirmEmail: "Check your email to confirm your account.",
    failed: "Could not create the account. Check your connection.",
  },
  forgot: {
    title: "Reset password",
    email: "Email",
    submit: "Send link",
    pending: "Sending...",
    sent: "If that email exists, a reset link is on the way.",
    failed: "Could not send the link. Check your connection and try again.",
  },
  update: {
    title: "New password",
    password: "New password",
    submit: "Save",
    pending: "Saving...",
    failed: "Could not save the password. Check your connection.",
  },
  authError: {
    title: "Link expired",
    message: "Request a new link and try again.",
    signIn: "Sign in",
  },
};

export type Messages = typeof en;

const ja: Messages = {
  common: {
    logOut: "ログアウト",
    language: "言語",
  },
  home: {
    write: "書く",
    signIn: "ログイン",
    signedInAs: "ログイン中:",
  },
  notes: {
    title: "題名",
    body: "本文",
    save: "保存",
    loadFailed: "ノートを読み込めませんでした。",
    empty: "ノートはまだありません。",
    loading: "読み込み中",
    edit: "編集",
    delete: "削除",
    cancel: "キャンセル",
    saving: "保存中...",
    confirmDelete: "このノートを削除しますか？",
    missingNote: "ノートが見つかりません。",
    titleRequired: "題名を入力してください。",
    saveFailed: "ノートを保存できませんでした。",
    deleteFailed: "ノートを削除できませんでした。",
  },
  login: {
    title: "ログイン",
    email: "メールアドレス",
    password: "パスワード",
    submit: "ログイン",
    pending: "ログイン中...",
    forgot: "パスワードをお忘れですか",
    create: "アカウントを作成",
    failed: "ログインできませんでした。接続を確認して、もう一度お試しください。",
  },
  signUp: {
    title: "アカウントを作成",
    email: "メールアドレス",
    password: "パスワード",
    submit: "アカウントを作成",
    pending: "作成中...",
    confirmEmail: "アカウントを確認するため、メールをご確認ください。",
    failed: "アカウントを作成できませんでした。接続を確認してください。",
  },
  forgot: {
    title: "パスワードを再設定",
    email: "メールアドレス",
    submit: "リンクを送信",
    pending: "送信中...",
    sent: "このメールアドレスが登録されていれば、再設定リンクを送信しました。",
    failed: "リンクを送信できませんでした。接続を確認して、もう一度お試しください。",
  },
  update: {
    title: "新しいパスワード",
    password: "新しいパスワード",
    submit: "保存",
    pending: "保存中...",
    failed: "パスワードを保存できませんでした。接続を確認してください。",
  },
  authError: {
    title: "リンクの有効期限が切れました",
    message: "新しいリンクをリクエストして、もう一度お試しください。",
    signIn: "ログイン",
  },
};

export const messages: Record<Locale, Messages> = { en, ja };
