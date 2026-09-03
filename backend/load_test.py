import asyncio
import argparse
import time
import json
import random
import sys
from datetime import datetime

# Simple load generator simulating N devices pushing telemetry to Redis
async def load_test(num_devices: int, duration_sec: int):
    print(f"Starting load test for {num_devices} devices over {duration_sec} seconds...")
    try:
        import redis.asyncio as redis
    except ImportError:
        print("Please install redis: pip install redis")
        sys.exit(1)

    r = redis.Redis(host='localhost', port=6379, decode_responses=True)
    
    start_time = time.time()
    events_generated = 0
    
    async def simulate_device(device_id: int):
        nonlocal events_generated
        while time.time() - start_time < duration_sec:
            telemetry = {
                "device_id": device_id,
                "latency_ms": round(random.uniform(5.0, 150.0), 2),
                "packet_loss_percent": round(random.uniform(0.0, 10.0), 2),
                "timestamp": datetime.utcnow().isoformat()
            }
            await r.publish("telemetry_stream", json.dumps(telemetry))
            events_generated += 1
            await asyncio.sleep(1) # Send 1 event per second per device

    # Start all devices
    tasks = [asyncio.create_task(simulate_device(i)) for i in range(1, num_devices + 1)]
    await asyncio.gather(*tasks)
    
    end_time = time.time()
    actual_duration = end_time - start_time
    
    print("\n--- Load Test Results ---")
    print(f"Total Events Generated: {events_generated}")
    print(f"Throughput: {events_generated / actual_duration:.2f} events/sec")
    
    await r.close()

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="NetSight AI Telemetry Load Tester")
    parser.add_argument("--devices", type=int, default=100, help="Number of simulated devices")
    parser.add_argument("--duration", type=int, default=10, help="Duration in seconds")
    args = parser.parse_args()
    
    asyncio.run(load_test(args.devices, args.duration))
