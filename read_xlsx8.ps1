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

# Rels - build map from rId to sheet file
$relsEntry = $zip.Entries | Where-Object { $_.FullName -eq 'xl/_rels/workbook.xml.rels' }
$relsReader = New-Object System.IO.StreamReader($relsEntry.Open())
$relsXml = [xml]$relsReader.ReadToEnd()
$relsReader.Close()

$rels = @{}
foreach ($rel in $relsXml.Relationships.Relationship) {
    if ($rel.Type -like '*worksheet*') {
        $rels[$rel.Id] = 'xl/' + $rel.Target
    }
}

# Workbook - get sheet names with rIds using XPath
$wbEntry = $zip.Entries | Where-Object { $_.FullName -eq 'xl/workbook.xml' }
$wbReader = New-Object System.IO.StreamReader($wbEntry.Open())
$wbXml = [xml]$wbReader.ReadToEnd()
$wbReader.Close()

$wbNs2 = New-Object System.Xml.XmlNamespaceManager($wbXml.NameTable)
$wbNs2.AddNamespace('x','http://schemas.openxmlformats.org/spreadsheetml/2006/main')
$wbNs2.AddNamespace('r','http://schemas.openxmlformats.org/officeDocument/2006/relationships')

foreach ($sheet in $wbXml.SelectNodes('//x:sheet',$wbNs2)) {
    $name = $sheet.GetAttribute('name')
    $rid = $sheet.GetAttribute('id','http://schemas.openxmlformats.org/officeDocument/2006/relationships')
    $target = $rels[$rid]
    Write-Output "=== SHEET: $name (rId=$rid, target=$target) ==="
    if (-not $target) { continue }
    $shEntry = $zip.Entries | Where-Object { $_.FullName -eq $target }
    if (-not $shEntry) { Write-Output "  (file not found)"; continue }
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
