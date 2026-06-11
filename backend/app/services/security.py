from datetime import datetime, timezone

class SecurityMonitor:
    def __init__(self):
        self.failed_connections = {}
        self.port_scan_threshold = 50

    def detect_port_scan(self, src_ip: str, dest_port: int):
        # A simple naive port scan detection logic
        if src_ip not in self.failed_connections:
            self.failed_connections[src_ip] = set()
        
        self.failed_connections[src_ip].add(dest_port)
        
        if len(self.failed_connections[src_ip]) > self.port_scan_threshold:
            return {
                "alert": "PORT_SCAN_DETECTED",
                "src_ip": src_ip,
                "severity": "HIGH",
                "timestamp": datetime.now(timezone.utc).isoformat()
            }
        return None
