Write-Host "Starting ffmpeg download..."
$client = New-Object System.Net.WebClient
$client.DownloadFile('https://www.gyan.dev/ffmpeg/builds ffmpeg-6.1-win64-gpl-shared-5.zip', 'C:\ffmpeg.zip')
Write-Host "Download complete"