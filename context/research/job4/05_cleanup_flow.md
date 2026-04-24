# Cleanup Flow

Created: 2026-04-20

## Principle

Cleanup should be separate from checking.

Reason:

- A guard that deletes files can hide mistakes.
- A guard that fails clearly helps review.
- Deletion needs stricter path safety than reporting.

## Safe Cleanup Contract

Cleanup may remove only known generated temp paths under the deploy output.

Allowed deletion candidates:

- `site/.tmp_check`
- `site/.cache`
- `site/tmp`
- `site/temp`
- `site/__pycache__`
- `site/.pytest_cache`
- `site/.mypy_cache`
- `site/.ruff_cache`

Conditional deletion candidates:

- Nested `.tmp*` directories under `site`, only after they are resolved inside `site`.
- Nested generated-site folders, only when every detector confirms accidental generated output.

## Required Safety Checks

Before deletion:

- Resolve `site_dir`.
- Resolve every candidate path.
- Confirm every candidate is inside `site_dir`.
- Confirm the candidate still exists.
- Confirm the candidate matches a known rule.
- Print planned deletion.
- Require `--apply` to delete.

PowerShell deletion should be avoided inside the Python guard because quoting and path edge cases are easier to centralize in Python.

## Dry-Run Output

Dry-run should print:

```text
DRY RUN remove directory site/.tmp_check
```

It should also print:

- Number of files under the candidate.
- Total bytes under the candidate.
- Reason for deletion eligibility.

## Apply Output

Apply mode should print:

```text
REMOVED site/.tmp_check files=230 bytes=11491838
```

## Recovery

Generated site output is recoverable by running:

```powershell
python run.py -check
```

However, a deleted local snapshot is not recoverable unless it exists elsewhere. Therefore cleanup should focus on generated temp output, not source or research files.

## Preferred Future Habit

Use these locations:

- `site` for deploy output only.
- `.cache/tmp` for temporary build output.
- `.cache/check_site` for validation builds if a stable check output folder is needed.
- `context/research` for analysis and planning.

Avoid these locations:

- `site/.tmp_check`
- `site/tmp`
- `site/check`
- `site/archive`

Anything inside `site` should be treated as production deploy input.
