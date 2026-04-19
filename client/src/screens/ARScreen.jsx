import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function ARScreen() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const navigate = useNavigate();
  const [stream, setStream] = useState(null);

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      .then(s => {
        setStream(s);
        if (videoRef.current) videoRef.current.srcObject = s;
      }).catch(err => console.error("Camera error:", err));

    return () => {
      if (stream) stream.getTracks().forEach(t => t.stop());
    };
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    let frameId;
    const drawContent = () => {
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.fillStyle = 'rgba(99, 102, 241, 0.8)';
      const yOffset = Math.sin(Date.now() / 200) * 20;
      ctx.beginPath();
      ctx.moveTo(150, 150 + yOffset);
      ctx.lineTo(200, 250 + yOffset);
      ctx.lineTo(100, 250 + yOffset);
      ctx.fill();
      frameId = requestAnimationFrame(drawContent);
    };
    drawContent();
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-screen w-full relative bg-black">
      <video ref={videoRef} autoPlay playsInline className="absolute inset-0 w-full h-full object-cover" />
      <canvas ref={canvasRef} width="300" height="500" className="absolute inset-0 w-full h-full pointer-events-none" />
      
      <button onClick={() => { if(stream) stream.getTracks().forEach(t=>t.stop()); navigate('/home'); }} 
        className="absolute top-12 right-6 bg-red-500 text-white px-4 py-2 rounded-full font-bold z-20">
        EXIT AR
      </button>

      <div className="absolute bottom-12 left-6 right-6 p-6 glass rounded-2xl z-20 flex flex-col items-center">
        <div className="text-secondary text-2xl font-bold mb-1">↑ Go Straight</div>
        <div className="text-gray-300">20m to Library Turn</div>
      </div>
    </motion.div>
  );
}
