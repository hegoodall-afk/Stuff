Add-Type -AssemblyName System.IO.Compression.FileSystem
$path = 'c:\Users\hegoo\OneDrive\Desktop\Stuff-1\ScamWizards.xlsx'
$zip = [System.IO.Compression.ZipFile]::OpenRead($path)

# List all entries to debug
Write-Output "=== All xl/ entries ==="
$zip.Entries | Where-Object { $_.FullName -like 'xl/*' } | ForEach-Object { Write-Output $_.FullName }
$zip.Dispose()
