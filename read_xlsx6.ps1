Add-Type -AssemblyName System.IO.Compression.FileSystem
$path = 'c:\Users\hegoo\OneDrive\Desktop\Stuff-1\ScamWizards.xlsx'
$zip = [System.IO.Compression.ZipFile]::OpenRead($path)

# Shared strings
$ssEntry = $zip.Entries | Where-Object { $_.FullName -eq 'xl/sharedStrings.xml' }
$ssReader = New-Object System.IO.StreamReader($ssEntry.Open())
$ssXml = [xml]$ssReader.ReadToEnd()
$ssReader.Close()
$ssNs = New-Object System.Xml.XmlNamespaceManager($ssXml.NameTable)
$ssNs.AddNamespace('x','http://schemas.openxmlformats.org/spreadsheetml/2006/main')
$shared = @()
foreach ($si in $ssXml.SelectNodes('//x:si',$ssNs)) { $shared += $si.InnerText }

# Workbook
$wbEntry = $zip.Entries | Where-Object { $_.FullName -eq 'xl/workbook.xml' }
$wbReader = New-Object System.IO.StreamReader($wbEntry.Open())
$wbXml = [xml]$wbReader.ReadToEnd()
$wbReader.Close()
$wbNs = New-Object System.Xml.XmlNamespaceManager($wbXml.NameTable)
$wbNs.AddNamespace('x','http://schemas.openxmlformats.org/spreadsheetml/2006/main')
$wbNs.AddNamespace('r','http://schemas.openxmlformats.org/officeDocument/2006/relationships')

# Parse sheets directly from XML
$sheets = $wbXml.workbook.sheets.sheet
Write-Output "=== SHEETS ==="
foreach ($s in $sheets) {
    Write-Output "Name: $($s.name) rId: $($s.'r:id')"
}

$zip.Dispose()
