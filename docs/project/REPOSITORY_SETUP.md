# ModelCents — Repository Synchronization and Setup

The public GitHub repository already exists: <https://github.com/manas0615/ModelCents>.

- Owner: `manas0615`
- Repository: `ModelCents`
- Default branch: `main`
- Existing first commit: `c1a54636f340e708d2ad238614baf3f4da1decda` (`first commit`)

**Do not re-run `git init`, do not recreate the remote, and do not rewrite the first commit.** The first commit is part of the genuine Day 1 history. The next commit should use a meaningful Conventional Commit message.

## 1. Reconcile local state before copying files

From the local project folder, run:

```powershell
git status --short
git log --oneline -3
git remote -v
git branch --show-current
```

Confirm that the current directory is the repository and the origin points to `https://github.com/manas0615/ModelCents.git` (GitHub may normalize case). Do not overwrite local files if `git status` shows work that has not been reviewed.

## 2. Add the foundation pack

Extract the latest `ModelCents_Repository_Starter_Pack.zip` into the repository root, preserving the file layout. Merge/replace only after reviewing the local diff. Do not create an extra nested `modelcents-foundation/` folder.

The pack contains the exact mandatory Markdown filenames plus supplementary planning and research documents. It intentionally does not contain a fake CI workflow or application code. The actual `.github/workflows/ci.yml` must be added after the stack and real lint/type-check/test commands are selected.

## 3. Review and commit

```powershell
git status --short
git add -N .
git diff --stat
git diff -- README.md BUILD_LOG.md PRICING_SOURCES.md docs/project/ASSUMPTIONS.md docs/research/RESEARCH_LOG.md
```

Then stage and commit the reviewed foundation/research changes:

```powershell
git add .
git commit -m "docs: add ModelCents project foundation and provider research"
git push origin main
```

If Git reports that your local branch is behind the remote, stop and inspect before pulling or pushing. Do not force-push or reset the branch.

## 4. Verify the push

```powershell
git status --short
git log --oneline -3
git remote -v
git branch --show-current
```

Expected state after a successful push: branch `main`, clean working tree, origin points to the public ModelCents repository, and the new documentation commit appears above the original `first commit`.

## 5. Security and evidence rules

- Never commit `.env`, API keys, database credentials, email credentials, or other secrets.
- `.env.example` contains names/placeholders only, never real values.
- Do not claim tests, deployment, customer interviews, pricing verification, or benchmark validation unless evidence exists.
- Do not add a CI workflow that only echoes success. Implement real lint, type-check, and test commands after the stack is approved.
- Do not rewrite the initial commit or manufacture backdated commits. The next commit follows the actual current date and work performed.
