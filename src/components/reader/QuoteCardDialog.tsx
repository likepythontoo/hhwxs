import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  quote: string;
  title: string;
  author: string;
}

const W = 900;
const H = 1200;

const wrap = (ctx: CanvasRenderingContext2D, text: string, maxWidth: number) => {
  const lines: string[] = [];
  text.split(/\n/).forEach((para) => {
    let line = "";
    for (const ch of para) {
      if (ctx.measureText(line + ch).width > maxWidth) { lines.push(line); line = ch; }
      else line += ch;
    }
    lines.push(line);
  });
  return lines;
};

const QuoteCardDialog = ({ open, onOpenChange, quote, title, author }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const draw = (img?: HTMLImageElement) => {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, "#f8f0dc");
        g.addColorStop(1, "#ecdcb8");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = "#8b1e1e";
        ctx.lineWidth = 3;
        ctx.strokeRect(40, 40, W - 80, H - 80);
        ctx.lineWidth = 1;
        ctx.strokeRect(54, 54, W - 108, H - 108);

        ctx.fillStyle = "#8b1e1e";
        ctx.font = "bold 120px serif";
        ctx.fillText("“", 90, 220);

        ctx.fillStyle = "#3b2a1a";
        ctx.font = "40px 'Noto Serif SC', serif";
        const lines = wrap(ctx, quote.slice(0, 220), W - 220).slice(0, 12);
        const startY = 300;
        lines.forEach((l, i) => ctx.fillText(l, 120, startY + i * 68));

        const endY = startY + lines.length * 68 + 50;
        ctx.fillStyle = "#7a6a55";
        ctx.font = "30px 'Noto Serif SC', serif";
        ctx.textAlign = "right";
        ctx.fillText(`—— ${author}《${title.slice(0, 18)}》`, W - 120, Math.min(endY, H - 260));
        ctx.textAlign = "left";

        // seal
        ctx.fillStyle = "#a4161a";
        ctx.fillRect(W - 210, H - 220, 100, 100);
        ctx.fillStyle = "#f8f0dc";
        ctx.font = "bold 40px serif";
        ctx.fillText("红湖", W - 200, H - 178);
        ctx.fillText("文社", W - 200, H - 132);

        if (img) ctx.drawImage(img, 110, H - 220, 90, 90);
        ctx.fillStyle = "#3b2a1a";
        ctx.font = "bold 34px 'Noto Serif SC', serif";
        ctx.fillText("红湖文学社 · 墨香阁", 215, H - 170);
        ctx.fillStyle = "#7a6a55";
        ctx.font = "22px sans-serif";
        ctx.fillText("hhwxs.lovable.app", 215, H - 135);
        setUrl(canvas.toDataURL("image/png"));
      };
      const img = new Image();
      img.onload = () => draw(img);
      img.onerror = () => draw();
      img.src = logo;
    }, 50);
    return () => clearTimeout(timer);
  }, [open, quote, title, author]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader><DialogTitle className="font-serif">金句分享卡片</DialogTitle></DialogHeader>
        <canvas ref={canvasRef} width={W} height={H} className="hidden" />
        {url ? <img src={url} alt="金句分享卡片" className="w-full rounded border border-border" /> : <div className="aspect-[3/4] animate-pulse rounded bg-secondary" />}
        <Button asChild disabled={!url}>
          <a href={url} download={`红湖金句-${title.slice(0, 10)}.png`}><Download className="mr-2 h-4 w-4" />保存图片</a>
        </Button>
        <p className="text-center text-xs text-muted-foreground">手机上也可以长按图片保存后分享</p>
      </DialogContent>
    </Dialog>
  );
};

export default QuoteCardDialog;
