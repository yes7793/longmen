$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add('http://0.0.0.0:8000/')
$listener.Start()
Write-Host 'Server started at http://localhost:8000'

while ($listener.IsListening) {
    $context = $listener.GetContextAsync().GetAwaiter().GetResult()
    $request = $context.Request
    $response = $context.Response
    
    $path = $request.Url.LocalPath
    if ($path -eq '/') {
        $path = '/index.html'
    }
    
    $filePath = Join-Path (Get-Location) $path.Replace('/', '\')
    
    if (Test-Path $filePath -PathType Leaf) {
        $content = [System.IO.File]::ReadAllBytes($filePath)
        $response.ContentLength64 = $content.Length
        $response.OutputStream.Write($content, 0, $content.Length)
    } else {
        $response.StatusCode = 404
        $content = [System.Text.Encoding]::UTF8.GetBytes('404 Not Found')
        $response.ContentLength64 = $content.Length
        $response.OutputStream.Write($content, 0, $content.Length)
    }
    
    $response.Close()
}