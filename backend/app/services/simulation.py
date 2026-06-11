import random
from typing import List

class NetworkSimulation:
    def __init__(self, num_devices: int = 500):
        self.num_devices = num_devices
        self.devices = []
        self._initialize_devices()

    def _initialize_devices(self):
        device_types = ["Router", "Switch", "Server", "Workstation", "IoT"]
        for i in range(self.num_devices):
            self.devices.append({
                "id": i + 1,
                "ip_address": f"10.0.{i // 256}.{i % 256}",
                "mac_address": f"00:1A:2B:3C:{(i // 256):02X}:{(i % 256):02X}",
                "hostname": f"sim-device-{i+1}",
                "device_type": random.choice(device_types),
                "is_online": True
            })

    def generate_telemetry(self) -> List[dict]:
        telemetry_data = []
        for device in self.devices:
            if not device["is_online"]:
                continue
            
            # Simulate random network conditions
            latency = random.uniform(5.0, 100.0)
            packet_loss = random.uniform(0.0, 5.0)
            
            # Introduce occasional spikes
            if random.random() < 0.05:  # 5% chance of an anomaly
                latency += random.uniform(100.0, 500.0)
                packet_loss += random.uniform(10.0, 50.0)

            telemetry_data.append({
                "device_id": device["id"],
                "latency_ms": round(latency, 2),
                "packet_loss_percent": round(packet_loss, 2),
                "status": "ONLINE"
            })
        return telemetry_data
