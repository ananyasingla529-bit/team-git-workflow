# Contributing

## 1. Start with an issue
Create an issue using the bug report or feature request template.

## 2. Create a branch from `dev`
```bash
git switch dev
git pull
git switch -c feature/short-name
```
Use `feature/` for features and `docs/` for documentation.

## 3. Commit
Write short messages that start with a type:

| Type | Used for |
|---|---|
| `feat:` | A new feature or visible change |
| `fix:` | A bug fix or conflict resolution |
| `docs:` | Documentation |
| `chore:` | Setup and maintenance |

## 4. Open a pull request
```bash
git push -u origin feature/short-name
```
- Set the base branch to `dev`.
- Fill in the pull request template.
- Keep each pull request to one task.

## 5. Review
- Check the Files changed tab and test in a browser.
- Leave a comment about what was checked.
- If there is another contributor, ask them to review. While the project is solo, the author self-reviews.

## 6. Resolve merge conflicts
```bash
git switch your-branch
git fetch origin
git merge origin/dev
```
Edit the file, choose the correct text and remove the `<<<<<<<`, `=======` and `>>>>>>>` lines. Then:
```bash
git add file-name
git commit -m "fix: resolve conflict with dev"
git push
```

## 7. Release
Open a pull request from `dev` to `main`. Add `Closes #number` for each finished issue.
