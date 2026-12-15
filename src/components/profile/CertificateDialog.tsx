import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  name: string;
  term: string;
  role?: string | null;
  memberId: string;
}

const W = 900;
const H = 1200;

export const certificateNo = (term: string, id: string) =>
  `HHWX-${(term.match(/\d{4}/)?.[0] ?? "0000")}-${id.replace(/-/g, "").slice(0, 6).toUpperCase()}`;

const CertificateDialog = ({ open, onOpenChange, name, term, role, memberId }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [url, setUrl] = useState("");
  const no = certificateNo(term, memberId);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => {
      const c = canvasRef.current; const ctx = c?.getContext("2d");
      if (!c || !ctx) return;
      const draw = (img?: HTMLImageElement) => {
        const g = ctx.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, "#faf3e0"); g.addColorStop(1, "#ead7ae");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = "#8b1e1e"; ctx.lineWidth = 6; ctx.strokeRect(36, 36, W - 72, H - 72);
        ctx.lineWidth = 1.5; ctx.strokeRect(56, 56, W - 112, H - 112);
        ctx.strokeStyle = "#b8923a"; ctx.strokeRect(66, 66, W - 132, H - 132);
        if (img) { ctx.globalAlpha = 0.07; ctx.drawImage(img, W / 2 - 260, H / 2 - 260, 520, 520); ctx.globalAlpha = 1; ctx.drawImage(img, W / 2 - 55, 110, 110, 110); }
        ctx.textAlign = "center";
        ctx.fillStyle = "#8b1e1e"; ctx.font = "bold 64px 'Noto Serif SC', serif";
        ctx.fillText("入 社 纪 念", W / 2, 300);
        ctx.fillStyle = "#b8923a"; ctx.font = "24px 'Noto Serif SC', serif";
        ctx.fillText("河北科技学院 · 红湖文学社", W / 2, 345);
        ctx.fillStyle = "#3b2a1a"; ctx.font = "bold 76px 'Noto Serif SC', serif";
        ctx.fillText(name.slice(0, 8), W / 2, 500);
        ctx.fillStyle = "#b8923a"; ctx.fillRect(W / 2 - 160, 525, 320, 2);
        ctx.fillStyle = "#3b2a1a"; ctx.font = "32px 'Noto Serif SC', serif";
        const lines = [`于${term}加入红湖文学社${role ? `，任${role}` : ""}。`, "以热爱落笔，书万古山河。", "愿君笔耕不辍，与红湖共赴文心。"];
        lines.forEach((l, i) => ctx.fillText(l.slice(0, 24), W / 2, 620 + i * 64));
        ctx.fillStyle = "#7a6a55"; ctx.font = "24px sans-serif";
        ctx.fillText(`纪念编号 ${no}`, W / 2, 880);
        ctx.textAlign = "right"; ctx.font = "28px 'Noto Serif SC', serif"; ctx.fillStyle = "#3b2a1a";
        ctx.fillText("红湖文学社 谨制", W - 140, 1010);
        ctx.fillText(new Date().toLocaleDateString("zh-CN"), W - 140, 1055);
        ctx.textAlign = "left";
        ctx.fillStyle = "#a4161a"; ctx.fillRect(130, 950, 110, 110);
        ctx.fillStyle = "#faf3e0"; ctx.font = "bold 44px serif";
        ctx.fillText("红湖", 141, 996); ctx.fillText("文社", 141, 1046);
        setUrl(c.toDataURL("image/png"));
      };
      const img = new Image(); img.onload = () => draw(img); img.onerror = () => draw(); img.src = logo;
    }, 50);
    return () => clearTimeout(t);
  }, [open, name, term, role, no]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] max-w-md overflow-y-auto">
        <DialogHeader><DialogTitle className="font-serif">入社纪念证书</DialogTitle></DialogHeader>
        <canvas ref={canvasRef} width={W} height={H} className="hidden" />
        {url ? <img src={url} alt="入社纪念证书" className="w-full rounded border border-border" /> : <div className="aspect-[3/4] animate-pulse rounded bg-secondary" />}
        <Button asChild disabled={!url}>
          <a href={url} download={`红湖入社纪念-${name}.png`}><Download className="mr-2 h-4 w-4" />保存证书</a>
        </Button>
        <p className="text-center text-xs text-muted-foreground">手机上也可以长按图片保存后分享</p>
      </DialogContent>
    </Dialog>
  );
};

export default CertificateDialog;
