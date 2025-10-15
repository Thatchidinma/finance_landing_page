import './App.css'
import Navbar from './components/Navbar'
import BannerImage from "./assets/images/hero-image.png"
import Button from './components/Button'
import ArrowDownCircle from './components/icons/ArrowDownCircle'

function App() {

  return (
    <div className='h-screen relative'>
      <Navbar />
      <main className='grid md:grid-cols-2 bg-[url(/hero-bg.png)] bg-auto bg-no-repeat bg-bottom-left bg-fixed'>
        <div className="flex flex-col items-center md:items-start justify-center md:justify-start pt-20 lg:pt-[185.24px] gap-10 md:gap-[77px] md:pl-[133px]">
          <div className="flex flex-col gap-2 md:gap-[27px] px-4 md:px-0">
            <h1 className="font-bold text-2xl md:text-5xl text-center md:text-start">
              Mutual Investment
            </h1>
            <p className="dark:text-[#A9A9A9] text-center md:text-start text-sm md:text-2xl">
              At Finance we care about your future. We help you invest the way you want. So you can relax, have fun and let your fund grow.
            </p>
          </div>
          <Button lineUnder>Learn more</Button>
        </div>
        <img src={BannerImage} alt='banner image' />
      </main>
      <a href='#' className="absolute animate-bounce bottom-12 left-1/2 text-primary">
        <ArrowDownCircle/>
      </a>
    </div>
  )
}

export default App
