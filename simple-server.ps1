# Simple HTTP Server Script with Maintenance Mode
# Using PowerShell's HttpListener to serve files

$port = 8000
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://0.0.0.0:$port/")
$root = Get-Location
$maintenanceFile = Join-Path $root "maintenance.txt"
$maintenancePage = Join-Path $root "503.html"

Write-Host "Server started at http://localhost:$port"
Write-Host "Current directory: $root"
Write-Host "Press Ctrl+C to stop the server"

try {
    $listener.Start()
    
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        # Check if maintenance mode is enabled
        if ([System.IO.File]::Exists($maintenanceFile)) {
            $response.StatusCode = 503
            $response.ContentType = 'text/html'
            
            if ([System.IO.File]::Exists($maintenancePage)) {
                # Use the custom 503 page if it exists
                $buffer = [System.IO.File]::ReadAllBytes($maintenancePage)
                $response.ContentLength64 = $buffer.Length
                $response.OutputStream.Write($buffer, 0, $buffer.Length)
                Write-Host "Request: $($request.Url.LocalPath) - 503 Service Unavailable (Maintenance Mode)"
            } else {
                # Fallback to simple message
                $buffer = [System.Text.Encoding]::UTF8.GetBytes("503 - Service Unavailable (Maintenance Mode)")
                $response.ContentLength64 = $buffer.Length
                $response.OutputStream.Write($buffer, 0, $buffer.Length)
                Write-Host "Request: $($request.Url.LocalPath) - 503 Service Unavailable (Maintenance Mode, no custom page)"
            }
            $response.OutputStream.Close()
            continue
        }
        
        # Get requested file path
        $filePath = Join-Path $root ($request.Url.LocalPath -replace '^/', '')
        
        # If path points to a directory, try to load index.html
        if ([System.IO.Directory]::Exists($filePath)) {
            $filePath = Join-Path $filePath "index.html"
        }
        
        # Set default content type
        $response.ContentType = 'text/html'
        
        try {
            # Read file content
            if ([System.IO.File]::Exists($filePath)) {
                # Set correct MIME type based on file extension
                $extension = [System.IO.Path]::GetExtension($filePath).ToLower()
                switch ($extension) {
                    '.html' { $response.ContentType = 'text/html' }
                    '.css' { $response.ContentType = 'text/css' }
                    '.js' { $response.ContentType = 'application/javascript' }
                    '.jpg' { $response.ContentType = 'image/jpeg' }
                    '.png' { $response.ContentType = 'image/png' }
                    '.gif' { $response.ContentType = 'image/gif' }
                    '.svg' { $response.ContentType = 'image/svg+xml' }
                }
                
                # Read and send file content
                $buffer = [System.IO.File]::ReadAllBytes($filePath)
                $response.ContentLength64 = $buffer.Length
                $response.OutputStream.Write($buffer, 0, $buffer.Length)
                Write-Host "Request: $($request.Url.LocalPath) - 200 OK"
            } else {
                # File not found
                $response.StatusCode = 404
                $buffer = [System.Text.Encoding]::UTF8.GetBytes("404 - File Not Found")
                $response.ContentLength64 = $buffer.Length
                $response.OutputStream.Write($buffer, 0, $buffer.Length)
                Write-Host "Request: $($request.Url.LocalPath) - 404 Not Found"
            }
        } catch {
            # Handle exceptions
            $response.StatusCode = 500
            $buffer = [System.Text.Encoding]::UTF8.GetBytes("500 - Server Error")
            $response.ContentLength64 = $buffer.Length
            $response.OutputStream.Write($buffer, 0, $buffer.Length)
            Write-Host "Request: $($request.Url.LocalPath) - 500 Error: $_"
        } finally {
            # Close response stream
            $response.OutputStream.Close()
        }
    }
} catch {
    Write-Host "Failed to start server: $_"
} finally {
    # Ensure listener is stopped
    if ($listener.IsListening) {
        $listener.Stop()
        $listener.Close()
    }
    Write-Host "Server stopped"
}