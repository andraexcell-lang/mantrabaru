$ErrorActionPreference = 'Continue'
Set-Location 'E:\GOOSE\mantra-riset'
$files = Get-ChildItem 'docs/uji-replika-edge/shots' -Filter *.jpg | Sort-Object Name | ForEach-Object { $_.FullName.Replace('\','/').Replace('E:/GOOSE/mantra-riset/','') }
$i = 0
$batch = 0
while ($i -lt $files.Count) {
  $batch++
  $chunk = $files[$i..([Math]::Min($i+7, $files.Count-1))]
  $i += 8
  & git add $chunk
  & git commit -q -m "Screenshot uji klik (bagian $batch): $($chunk.Count) halaman"
  for ($try = 1; $try -le 3; $try++) {
    $out = & git push origin main 2>&1 | Out-String
    if ($out -match 'main -> main') { Write-Host "bagian $batch OK ($try)"; break }
    Write-Host "bagian $batch gagal percobaan $try; ulang..."
    Start-Sleep -Seconds 5
  }
}
& git log --oneline -1 origin/main
