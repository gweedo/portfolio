$b = git branch --show-current 2>$null
if ($b -eq 'main') {
  $ts = Get-Date -Format 'yyyyMMdd-HHmm'
  git checkout -b "work/$ts"
}
