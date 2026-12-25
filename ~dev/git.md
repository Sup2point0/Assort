# `git checkout future-reference`
<!-- #SQUARK live!
| dest = dev/git
| head = <code>git checkout future-reference</code>
| title = Git Gud
| desc = Really important Git commands to remember.
| series = dev / resources / lists
| update = 2026 December 25
-->

Unfortunately command line commands take a pretty significant amount of repetition and regular usage to sink in. I mean, I somehow managed to forget `mkdir` creates a folder, so... probably better to note down the really important ones here rather than have to dig up an old Stack Overflow post every time :v


<br>


## Core

Remember `git clone` creates a new folder for the cloned repo, so we don’t need to create it ourselves beforehand.

On Windows, which has case-insensitive filepaths, use `git mv` to rename a file to a different case.


<br>


## Metadata

### Counting Commits

Count how many commits have been made in a repo:

```bash
git rev-list --count HEAD
```

Count how many commits behind/ahead a `feature` branch is compared to `main`:

```bash
git rev-list --left-right --count feature..main
```


<br>


## Pulling & Pushing

### Pushing
Push only up to a certain local commit with `SHA`:

```bash
git push origin SHA:main
```


<br>


## Messing with History

Best if we have not yet pushed to remote. If we did, then we’ll need a `git push --force`.

### Undoing Commits
Revert last commit, but keep the changes locally:

```bash
git reset --soft HEAD^
```

Revert and *discard* the changes (dangerous):

```bash
git reset --hard HEAD^
```

Revert the last *N* commits:

```bash
git reset --soft HEAD~1
git reset --soft HEAD~2
git reset --soft HEAD~N
```

Retrace to a particular commit ID:

```bash
git reset 1f1e33
```


<br>


## Tackling the Submodules

Given a project `superior` and a subproject `interior` which will be a submodule within the project...

### Add, but then you gotta clone too

```bash
git submodule add https://github.com/Sup2point0/interior
git submodule update --init
```

### We’re not on a branch!

```bash
cd interior
git checkout main
```

### Update

```bash
git submodule update --remote
```

### Delete, and delete properly

```bash
git rm interior
```
