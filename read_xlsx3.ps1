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
$sheets = $wbXml.SelectNodes('//x:sheet',$wbNs)

# Rels
$relsEntry = $zip.Entries | Where-Object { $_.FullName -eq 'xl/_rels/workbook.xml.rels' }
$relsReader = New-Object System.IO.StreamReader($relsEntry.Open())
$relsXml = [xml]$relsReader.ReadToEnd()
$relsReader.Close()
$relsNs = New-Object System.Xml.XmlNamespaceManager($relsXml.NameTable)
$relsNs.AddNamespace('r','http://schemas.openxmlformats.org/package/2006/relationships')
$rels = @{}
foreach ($rel in $relsXml.SelectNodes('//r:Relationship',$relsNs)) { $rels[$rel.Id] = $rel.Target }

foreach ($sheet in $sheets) {
    $name = $sheet.GetAttribute('name')
    $rid = $sheet.GetAttribute('r:id','http://schemas.openxmlformats.org/officeDocument/2006/relationships')
    $rawTarget = $rels[$rid]
    # rels target starts with "../worksheets/..." so normalize
    $target = $rawTarget -replace '^\.\./','xl/'
    Write-Output "=== SHEET: $name ($target) ==="
    $shEntry = $zip.Entries | Where-Object { $_.FullName -eq $target }
    if (-not $shEntry) { Write-Output "  (not found: $target)"; continue }
    $shReader = New-Object System.IO.StreamReader($shEntry.Open())
    $shXml = [xml]$shReader.ReadToEnd()
    $shReader.Close()
    $shNs = New-Object System.Xml.XmlNamespaceManager($shXml.NameTable)
    $shNs.AddNamespace('x','http://schemas.openxmlformats.org/spreadsheetml/2006/main')
    foreach ($row in $shXml.SelectNodes('//x:row',$shNs)) {
        $cells = @()
        foreach ($c in $row.SelectNodes('x:c',$shNs)) {
            $t = $c.GetAttribute('t')
            $vNode = $c.SelectSingleNode('x:v',$shNs)
            $val = if ($vNode) { $vNode.InnerText } else { '' }
            if ($t -eq 's' -and $val -ne '') { $val = $shared[[int]$val] }
            $cells += $val
        }
        Write-Output ($cells -join ' | ')
    }
}
$zip.Dispose()
