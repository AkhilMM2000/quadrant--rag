# Qdrant RAG

## Development

Use Node.js 24 or later. Set `QDRANT_HOST` and, if your Qdrant instance requires authentication, `QDRANt_API_KEY` in `.env`.

```sh
npm install
npm run dev
```

The watcher reruns `src/indexing.ts` when you save it or a module it imports. The script creates the `items` collection if it is missing. Press `Ctrl+C` to stop the watcher.
