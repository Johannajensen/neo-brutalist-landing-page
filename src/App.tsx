import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { OneTakeCinema } from './components/OneTakeCinema';
import { MarqueeTicker } from './components/MarqueeTicker';
import { HorizontalShowcase } from './components/HorizontalShowcase';
import { InteractivePlayground } from './components/InteractivePlayground';
import { MetricsCounter } from './components/MetricsCounter';
import { CallToAction } from './components/CallToAction';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const timer = setTimeout(refresh, 200);
    window.addEventListener('load', refresh);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', refresh);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#141414] text-[#f3f3f3] selection:bg-[#8ed500] selection:text-[#141414] overflow-x-clip">
      {/* 极客准星光标 */}
      <CustomCursor />

      {/* 顶部 HUD 导航栏 */}
      <Navbar />

      {/* 主体内容 */}
      <main>
        {/* 01-02. 一镜到底主舞台：首屏唤醒 -> 推近旋转 -> 4层爆炸拆解 -> 180°背板 -> 警戒门幕转场 */}
        <OneTakeCinema />

        {/* 全站唯一速率同步跑马灯 */}
        <MarqueeTicker />

        {/* 03. 横向滑轨场景生态（4个独立可交互工作模式） */}
        <HorizontalShowcase />

        {/* 04. 3D CAD 实时实体调校实验室 */}
        <InteractivePlayground />

        {/* 05. 按内容出场度量看板 */}
        <MetricsCounter />

        {/* 06. 酸性野兽派预购转化 */}
        <CallToAction />
      </main>

      {/* 页脚 */}
      <Footer />
    </div>
  );
}

export default App;
