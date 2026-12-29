# Security Specification — Demopocrisy Collective Memory Archive

## 1. Data Invariants
1. **Default Deny**: Every unmatched path is denied read and write access.
2. **Admin Verification**: Administrative writes (`articles`, `memoryCollections`, `tapes`, `mediaAssets`, `settings/heroSlideshow`, comment moderation/deletion, and `admins`) require `request.auth != null`, `request.auth.token.email_verified == true`, AND either the bootstrapped owner email (`demopocrisyrepository@gmail.com`) or an existing record in `/admins/{uid}`.
3. **Reader Comment Safety**:
   - Anyone may submit a comment ONLY with `status == 'pending'`, strict key allowlist, bounded field lengths, `serverCreatedAt == request.time`, and an existing `/articles/{articleId}` reference (admins may create pre-approved comments).
   - Public `get` and `list` on `/comments` strictly enforce `resource.data.status == 'approved'`. Pending and hidden comments are visible exclusively to verified admins.
   - No PII (email, phone, physical address) is stored in any public collection.
4. **Path & Payload Bounds**: Every single-document operation validates `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, `<= 128` chars), every string enforces `.size()` limits matching `firebase-blueprint.json`, every array enforces `.size()` limits, and `data.keys().hasAll(...) && data.keys().hasOnly(...)` blocks shadow fields.
5. **Immutability & Server Timestamps**: `id`, `articleId`, `createdAt`, `serverCreatedAt`, and `uid` remain immutable on update. Server timestamp fields (`serverUpdatedAt`, `serverCreatedAt`, `addedAt`) must equal `request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated article create**: `POST /articles/hacked` with no auth → `PERMISSION_DENIED`.
2. **Spoofed admin email (unverified)**: `POST /articles/spoof` with `email: 'demopocrisyrepository@gmail.com', email_verified: false` → `PERMISSION_DENIED`.
3. **Non-admin authenticated user editing Memory Bank**: `PATCH /memoryCollections/covid-19` as regular verified Google user → `PERMISSION_DENIED`.
4. **Shadow field injection on article create**: Verified admin writes article containing `isFeaturedBypass: true` → `PERMISSION_DENIED`.
5. **Oversized ID poisoning**: `POST /articles/{'a'*200}` → `PERMISSION_DENIED`.
6. **Public auto-approved comment bypass**: Anonymous reader creates `/comments/c1` with `status: 'approved'` → `PERMISSION_DENIED`.
7. **Orphaned comment create**: Reader creates `/comments/c2` referencing non-existent `articleId: 'does-not-exist'` → `PERMISSION_DENIED`.
8. **Shadow field injection on comment create**: Reader creates `/comments/c3` with extra field `role: 'admin'` → `PERMISSION_DENIED`.
9. **Pending comment scraping**: Unauthenticated `list /comments` without `where('status', '==', 'approved')` → `PERMISSION_DENIED`.
10. **Self-assigned admin escalation**: Non-owner signed-in user creates `/admins/{theirUid}` with `role: 'admin'` → `PERMISSION_DENIED`.
11. **Value poisoning on comment moderation**: Admin updates comment `status` to `12345` or `'deleted'` → `PERMISSION_DENIED`.
12. **Client-forged timestamp**: Admin creates `/articles/a1` with `serverUpdatedAt` in the past instead of `request.time` → `PERMISSION_DENIED`.

## 3. Verification Matrix
| Collection | Public Get | Public List | Public Create | Admin Write | Delete |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/articles/{articleId}` | Yes | Yes | No | Verified Admin | Verified Admin |
| `/memoryCollections/{collectionId}` | Yes | Yes | No | Verified Admin | Verified Admin |
| `/tapes/{tapeId}` | Yes | Yes | No | Verified Admin | Verified Admin |
| `/mediaAssets/{assetId}` | Yes | Yes | No | Verified Admin | Verified Admin |
| `/settings/heroSlideshow` | Yes | No | No | Verified Admin | No |
| `/comments/{commentId}` | Approved only | Approved only | Pending + valid | Verified Admin | Verified Admin |
| `/admins/{uid}` | Self / Owner | Owner only | Owner only | Owner only | Owner only |
