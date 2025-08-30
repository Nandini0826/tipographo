import React, { useRef, useEffect } from 'react';
import { Assets } from '../assets/Assets';
import Matter from 'matter-js';

const Info: React.FC = () => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const words = "Welcome to the Info Page".split(" ");

  useEffect(() => {
    const Engine = Matter.Engine,
      Render = Matter.Render,
      Runner = Matter.Runner,
      Bodies = Matter.Bodies,
      Composite = Matter.Composite;

    const engine = Engine.create();
    const world = engine.world;

    const render = Render.create({
      element: canvasRef.current!,
      engine: engine,
      options: {
        width: window.innerWidth,
        height: 320, // same as image height
        background: 'transparent', // keep image visible
        wireframes: false,
      },
    });

    // Boundaries
    const floor = Bodies.rectangle(
      window.innerWidth / 2,
      340,
      window.innerWidth,
      40,
      { isStatic: true }
    );
    Composite.add(world, [floor]);

    // Create falling words
    words.forEach((word, i) => {
      const body = Bodies.rectangle(150 + i * 120, 0, word.length * 20, 40, {
        render: {
          fillStyle: '#E1F0F5',
        },
      });
      body.label = word;
      Composite.add(world, body);
    });

    Render.run(render);
    const runner = Runner.create();
    Runner.run(runner, engine);

    return () => {
      Render.stop(render);
      Runner.stop(runner);
      Matter.World.clear(world, false);
      Matter.Engine.clear(engine);
      render.canvas.remove();
      render.textures = {};
    };
  }, []);

  return (
    <div className="relative w-full h-80">
      {/* Background image */}
      <img src={Assets.gallery} alt="" className="absolute w-full h-80 object-cover" />

      {/* Falling text overlay */}
      <div
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-80 pointer-events-none"
      />
    </div>
  );
};

export default Info;
