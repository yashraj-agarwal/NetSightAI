import time
import socket
from scapy.all import ARP, Ether, srp, IP, ICMP, sr1

def discover_network(ip_range: str):
    """Discovers devices on a local subnet using ARP requests."""
    print(f"Starting ARP discovery for {ip_range}...")
    arp_request = ARP(pdst=ip_range)
    broadcast = Ether(dst="ff:ff:ff:ff:ff:ff")
    arp_request_broadcast = broadcast / arp_request
    
    answered_list, _ = srp(arp_request_broadcast, timeout=2, verbose=False)
    
    devices = []
    for element in answered_list:
        ip = element[1].psrc
        mac = element[1].hwsrc
        
        # Try to resolve hostname
        try:
            hostname = socket.gethostbyaddr(ip)[0]
        except socket.herror:
            hostname = "Unknown"
            
        devices.append({
            "ip_address": ip,
            "mac_address": mac,
            "hostname": hostname
        })
    return devices

def ping_host(ip: str) -> float:
    """Pings a single host and returns latency in ms. Returns -1.0 if offline."""
    packet = IP(dst=ip)/ICMP()
    start = time.time()
    reply = sr1(packet, timeout=2, verbose=False)
    end = time.time()
    
    if reply:
        return round((end - start) * 1000, 2)
    return -1.0
