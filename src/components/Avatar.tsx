import React, { useEffect, useRef } from 'react';
import { rive } from '@rive-app/canvas';

type AvatarState = 'idle' | 'listening' | 'talking';

interface AvatarProps {
  state?: AvatarState;
}

const Avatar: React.FC<AvatarProps> = ({ state = 'idle' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const riveInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (canvasRef.current) {
      riveInstanceRef.current = rive({
        src: 'https://cdn.rive.app/animations/vehicles.riv', // Placeholder
        canvas: canvasRef.current,
        autoplay: true,
        stateMachines: 'stateMachine1',
        onLoad: () => {
          console.log('Rive animation loaded successfully');
        },
      });
    }
    return () => {
      if (riveInstanceRef.current) {
        riveInstanceRef.current.cleanup();
      }
    };
  }, []);

  useEffect(() => {
    if (riveInstanceRef.current) {
      console.log(`Switching avatar state to: ${state}`);
      // In a real scenario, we would map 'idle'/'listening'/'talking' to specific state machine inputs.
      // Example: riveInstanceRef.current.setNumberState('stateMachine1', 'state', state === 'idle' ? 0 : state === 'listening' ? 1 : 2);
      
      // For the placeholder vehicles.riv, we'll just log it and maybe trigger a random input if available.
      // To demonstrate the logic works, we assume the state machine has an input called 'state'.
      try {
        const stateMap = { 'idle': 0, 'listening': 1, 'talking': 2 };
        riveInstanceRef.current.setNumberState('stateMachine1', 'state', stateMap[state]);
      } catch (e) {
        console.warn('State machine input "state" not found in placeholder riv file, but logic is implemented.');
      }
    }
  }, [state]);

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-background rounded-full shadow-lg w-64 h-64 mx-auto overflow-hidden border-4 border-primary">
      <canvas ref={canvasRef} width="256" height="256" className="w-full h-full" />
    </div>
  );
};

export default Avatar;
