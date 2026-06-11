from scapy.all import sniff, IP, TCP, UDP
import logging

logger = logging.getLogger(__name__)

class PacketAnalyzer:
    def __init__(self):
        self.stats = {
            "tcp": 0,
            "udp": 0,
            "icmp": 0,
            "other": 0
        }
        self.top_talkers = {}

    def process_packet(self, packet):
        if IP in packet:
            src_ip = packet[IP].src
            self.top_talkers[src_ip] = self.top_talkers.get(src_ip, 0) + len(packet)

            if TCP in packet:
                self.stats["tcp"] += 1
            elif UDP in packet:
                self.stats["udp"] += 1
            elif packet.haslayer("ICMP"):
                self.stats["icmp"] += 1
            else:
                self.stats["other"] += 1

    def start_sniffing(self, interface=None, count=100):
        logger.info(f"Starting packet capture on {interface or 'default'}...")
        sniff(iface=interface, prn=self.process_packet, count=count, store=False)

    def get_summary(self):
        return {
            "protocol_stats": self.stats,
            "top_talkers": dict(sorted(self.top_talkers.items(), key=lambda item: item[1], reverse=True)[:10])
        }
