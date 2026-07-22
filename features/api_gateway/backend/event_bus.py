import asyncio
from typing import Callable, Dict, List, Any

class MockEventBus:
    """
    A simple in-memory mock event bus demonstrating publish/subscribe mechanisms 
    using asyncio queues.
    """
    def __init__(self):
        self.subscribers: Dict[str, List[Callable]] = {}
        self.queue = asyncio.Queue()
        self.running = False
        self._task = None

    def subscribe(self, event_type: str, callback: Callable):
        """Subscribe a callback to a specific event type."""
        if event_type not in self.subscribers:
            self.subscribers[event_type] = []
        self.subscribers[event_type].append(callback)
        print(f"[EventBus] Subscribed to '{event_type}'")

    async def publish(self, event_type: str, payload: Any):
        """Publish an event to the bus."""
        print(f"[EventBus] Publishing '{event_type}': {payload}")
        await self.queue.put((event_type, payload))

    async def _process_events(self):
        """Background task to process events from the queue."""
        while self.running:
            try:
                # Use a timeout to allow checking self.running periodically
                event_type, payload = await asyncio.wait_for(self.queue.get(), timeout=0.1)
                
                if event_type in self.subscribers:
                    for callback in self.subscribers[event_type]:
                        try:
                            if asyncio.iscoroutinefunction(callback):
                                await callback(payload)
                            else:
                                callback(payload)
                        except Exception as e:
                            print(f"[EventBus] Subscriber error: {e}")
                
                self.queue.task_done()
            except asyncio.TimeoutError:
                continue
            except asyncio.CancelledError:
                break
            except Exception as e:
                print(f"[EventBus] Error processing event: {e}")

    async def start(self):
        """Start processing events."""
        self.running = True
        self._task = asyncio.create_task(self._process_events())
        print("[EventBus] Started")

    async def stop(self):
        """Stop processing events."""
        self.running = False
        if self._task:
            await self._task
        print("[EventBus] Stopped")


# ==========================================
# Demonstration of pub/sub mechanism
# ==========================================
async def demonstrate_event_bus():
    bus = MockEventBus()
    await bus.start()

    # 1. Leaderboard service subscribes to 'user.name.updated'
    async def on_user_name_updated(payload: dict):
        user_id = payload.get("user_id")
        new_name = payload.get("new_name")
        print(f"  -> [LeaderboardService] Received event: Updating name for user {user_id} to '{new_name}' in leaderboard records")

    bus.subscribe("user.name.updated", on_user_name_updated)

    # 2. UserProfile service publishes 'user.name.updated'
    print("\n[UserProfileService] User changes their name...")
    await bus.publish("user.name.updated", {"user_id": "12345", "new_name": "AliceTheGreat"})
    
    # 3. Publish another event to show isolation (no one is subscribed to this)
    await bus.publish("user.avatar.updated", {"user_id": "12345", "avatar": "image.png"})

    # Wait a moment to ensure background tasks process the events
    await asyncio.sleep(0.5)
    
    await bus.stop()

if __name__ == "__main__":
    asyncio.run(demonstrate_event_bus())
