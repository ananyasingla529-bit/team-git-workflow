# Team Git Workflow

A small to-do web app used to practise a team-style Git and GitHub workflow.

This is a solo project. Pull requests were self-reviewed, because GitHub does not let authors approve their own pull requests.

## Features
- Add a task with the Add button or the Enter key
- Empty tasks are ignored
- The input box clears after each task
- Mark a task as done with a checkbox
- Delete a task

Tasks are not saved, so they disappear when the page is refreshed.

## How to run
1. Clone or download this repository.
2. Open `index.html` in a browser.

## Branches
| Branch | Purpose |
|---|---|
| `main` | Stable, released version |
| `dev` | Finished work is combined and checked here |
| `feature/*`, `docs/*` | One branch for each task |

```
feature branch  ->  pull request  ->  dev  ->  release pull request  ->  main
```

`main` and `dev` are protected, so changes go through pull requests.

## Workflow practised
- Issue templates for bugs and features
- A pull request template and review comments
- A merge conflict created on purpose and resolved (see pull request #6)

See [CONTRIBUTING.md](CONTRIBUTING.md) for the rules.

## Author
Ananya Singla
