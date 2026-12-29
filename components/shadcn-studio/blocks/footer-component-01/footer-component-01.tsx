import { Separator } from '@/components/ui/separator'

import Logo from '@/components/shadcn-studio/logo'

import FacebookIcon from '@/assets/svg/facebook-icon'
import InstagramIcon from '@/assets/svg/instagram-icon'
import TwitterIcon from '@/assets/svg/twitter-icon'
import YoutubeIcon from '@/assets/svg/youtube-icon'

const Footer = () => {
  return (
    <footer className='bg-black'>
      <div className='mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 max-md:flex-col sm:px-6 sm:py-6 md:gap-6 md:py-8  text-white'>
        <a href='#'>
          <div className='flex items-center gap-3'>
            <img src='https://res.cloudinary.com/dzsftowb/image/upload/v1798501691/logo.avif' className="h-[90px] w-[90px]" alt='logo' />
          </div>
        </a>

        <div className='flex items-center gap-5 whitespace-nowrap'>
          <a href='#' className='opacity-80 transition-opacity duration-300 hover:opacity-100'>
            About Us
          </a>
          <a href='#' className='opacity-80 transition-opacity duration-300 hover:opacity-100'>
            Features
          </a>
          <a href='#' className='opacity-80 transition-opacity duration-300 hover:opacity-100'>
          Testimonies
          </a>
          <a href='#' className='opacity-80 transition-opacity duration-300 hover:opacity-100'>
          Contact Us
          </a>
        </div>

        <div className='flex items-center gap-4'>
          <a href='https://www.facebook.com/7thHeaven.in'>
            <FacebookIcon className='size-5' />
          </a>
          <a href='https://www.instagram.com/7thheavendesserts'>
            <InstagramIcon className='size-5' />
          </a>
          <a href='https://www.linkedin.com/company/7th-heaven-desserts/home/'>
            <TwitterIcon className='size-5' />
          </a>
          <a href='https://www.youtube.com/@7thheavencakesdessertsfran185'>
            <YoutubeIcon className='size-5' />
          </a>
        </div>
      </div>

      <Separator />

      <div className='mx-auto flex max-w-7xl justify-center px-4 py-8 sm:px-6 text-white  '>
        <p className='text-center font-medium text-balance'>
          {`©${new Date().getFullYear()}`}{' '}
          <a href='#' className='hover:underline'>
            7th Heaven
          </a>
          , Made with ❤️ for better web.
        </p>
      </div>
    </footer>
  )
}

export default Footer
