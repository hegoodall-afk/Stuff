& 'c:\Users\hegoo\OneDrive\Desktop\Stuff-1\read_xlsx8.ps1' | Where-Object {
    ($_ -match '^=== SHEET') -or ($_ -notmatch '^\s*(\|\s*)*$')
}
