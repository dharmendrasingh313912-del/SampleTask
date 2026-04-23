declare namespace NodeJS {
  interface ProcessEnv {
    DB_CONNECTION_STRING?: string;
    NEXT_PUBLIC_MAPTILER_API_KEY?: string;
    NEXT_PUBLIC_OFFLINE_MODE?: string;
    NEXT_PUBLIC_SHOW_QUERY_DEVTOOLS?: string;
  }
}
