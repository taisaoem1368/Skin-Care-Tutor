# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

- **skin-care-quiz** (React + Vite, previewPath: `/`): Web app ôn tập chăm sóc da
  - 60 câu hỏi từ đề cương chăm sóc da
  - Chế độ Ôn Tập: học từng câu, xem đáp án ngay, lưu tiến trình localStorage
  - Chế độ Thi Thử: câu hỏi xáo trộn, nộp bài cuối, lưu localStorage
  - Trang kết quả dạng ô lưới, bấm xem chi tiết từng câu

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
