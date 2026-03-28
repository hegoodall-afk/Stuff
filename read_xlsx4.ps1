Add-Type -AssemblyName System.IO.Compression.FileSystem
$path = 'c:\Users\hegoo\OneDrive\Desktop\Stuff-1\ScamWizards.xlsx'
$zip = [System.IO.Compression.ZipFile]::OpenRead($path)

# Rels
$relsEntry = $zip.Entries | Where-Object { $_.FullName -eq 'xl/_rels/workbook.xml.rels' }
$relsReader = New-Object System.IO.StreamReader($relsEntry.Open())
$relsContent = $relsReader.ReadToEnd()
$relsReader.Close()
Write-Output $relsContent

$zip.Dispose()
