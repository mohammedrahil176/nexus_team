import React, { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download } from 'lucide-react';

interface QRCodeDisplayProps {
  url: string;
  name: string;
}

export default function QRCodeDisplay({ url, name }: QRCodeDisplayProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  const downloadQR = () => {
    if (!svgRef.current) return;

    const svgData = new XMLSerializer().serializeToString(svgRef.current);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const objectUrl = URL.createObjectURL(svgBlob);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width + 48;
      canvas.height = img.height + 48;
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 24, 24);

        const pngFile = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.download = `${name.replace(/\s+/g, '_')}_QR.png`;
        downloadLink.href = pngFile;
        downloadLink.click();
      }
      URL.revokeObjectURL(objectUrl);
    };
    img.src = objectUrl;
  };

  return (
    <div className="flex flex-col items-center gap-4 p-5 bg-white rounded-2xl border border-slate-200">
      <div className="p-2 bg-white rounded-lg">
        <QRCodeSVG
          value={url}
          size={200}
          level="H"
          includeMargin={false}
          ref={svgRef}
        />
      </div>
      <button
        type="button"
        onClick={downloadQR}
        className="w-full inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
      >
        <Download className="w-4 h-4" />
        <span>Download QR PNG</span>
      </button>
    </div>
  );
}
