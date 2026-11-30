
import { Background } from '@/components/Background/Background';
import { GlassTemplate } from '@/components/glass/GlassTemplate';
import { FluxLinesFlow } from '@/components/FluxLines';


export default function Home() {
  return (
<div className='w-full min-h-screen relative flex justify-center items-center px-3 py-6 sm:px-0 sm:py-0'>
  <Background/>
  <GlassTemplate/>
</div>
  );
}
