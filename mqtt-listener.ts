import mqtt from 'mqtt';
import { PromptDjMidi } from './components/PromptDjMidi';

// Connect to your Mosquitto WebSocket broker
const client = mqtt.connect('ws://192.168.50.10:9001/ws');

window.addEventListener('DOMContentLoaded', () => {
  const pdjMidi = document.querySelector('prompt-dj-midi') as PromptDjMidi;
  if (!pdjMidi) {
    console.error('PromptDjMidi component not found!');
    return;
  }

  client.on('connect', () => {
    console.log('Connected to MQTT broker');
    // Subscribe to a single topic like music/knob/all
    client.subscribe('music/knob/all');
  });

  client.on('error', (err) => {
    console.error('MQTT connection error:', err);
  });

  client.on('message', (topic, message) => {
    console.log(`MQTT message received on topic: ${topic}`);
    console.log('Message content:', message.toString());
    
    if (topic === 'music/knob/all') {
      try {
        const data = JSON.parse(message.toString());
        console.log('Parsed MQTT data:', data);
        
        // Use the public method to update prompts
        pdjMidi.updatePromptsFromMqtt(data);

      } catch (err) {
        console.error('Failed to parse knob payload:', err);
      }
    }
  });
});
