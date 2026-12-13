import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion';
import { PortfolioPage } from './pages/PortfolioPage';

export function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <PortfolioPage />
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
