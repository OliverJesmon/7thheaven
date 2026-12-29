'use client'
import { BriefcaseIcon, ClockIcon, DeviceMobileCameraIcon, NavigationArrowIcon,CoffeeIcon, MagnifyingGlassIcon,PlantIcon, ClockClockwiseIcon, MapPinIcon, MedalIcon, PhoneIcon, ShieldSlashIcon, ChefHatIcon, StarIcon, CityIcon, CakeIcon, StorefrontIcon } from '@phosphor-icons/react'
import AboutUs from '@/components/shadcn-studio/blocks/about-us-page-01/about-us-page-01'
import Blog from '@/components/shadcn-studio/blocks/blog-component-15/blog-component-15'
import ContactUs from '@/components/shadcn-studio/blocks/contact-us-page-01/contact-us-page-01'
import Features from '@/components/shadcn-studio/blocks/features-section-01/features-section-01'
import Footer from '@/components/shadcn-studio/blocks/footer-component-01/footer-component-01'
import Gallery from '@/components/shadcn-studio/blocks/gallery-component-01/gallery-component-01'
import Header from '@/components/shadcn-studio/blocks/hero-section-41/header'
import HeroSection from '@/components/shadcn-studio/blocks/hero-section-41/hero-section-41'
import TestimonialsComponent from '@/components/shadcn-studio/blocks/testimonials-component-18/testimonials-component-18'
import type { NavigationSection } from '@/components/shadcn-studio/blocks/menu-navigation'
import type { TestimonialItem } from '@/components/shadcn-studio/blocks/testimonials-component-18/testimonials-component-18'


const navigationData: NavigationSection[] = [
  {
    title: 'About Us',
    href: '#'
  },
  {
    title: 'Features',
    href: '#'
  },
  {
    title: 'Testimonies',
    href: '#'
  },
  {
    title: 'Contact us',
    href: '#'
  }
]

const menudata = [
  {
    id: 1,
    img: 'https://res.cloudinary.com/dzsftowb/image/upload/v1797227411/cake-1_1.png',
    imgAlt: 'plate-1',
    userComment: 'The ambiance is perfect and the cake is absolutely delicious. Highly recommended!',
    userAvatar: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798504091/vds.jpg'
  },
  {
    id: 2,
    img: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798474514/cake2_1.png',
    imgAlt: 'plate-2',
    userComment: 'The staff is friendly and the menu is exceptional.',
    userAvatar: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798504230/di.jpg'
  },
  {
    id: 3,
    img: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798498252/choco_1.png',
    imgAlt: 'plate-3',
    userComment: 'Every cake is crafted with care. This place never disappoints!',
    userAvatar: 'https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-57.png'
  },
  {
    id: 4,
    img: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798498253/purple_1.png',
    imgAlt: 'plate-4',
    userComment: 'Great atmosphere and incredible flavors. A must-visit place!',
    userAvatar: 'https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-58.png'
  },
  {
    id: 5,
    img: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798498253/decor_1.png',
    imgAlt: 'plate-3',
    userComment: 'Every cake is crafted with care. This place never disappoints!',
    userAvatar: 'https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-57.png'
  }
]

const stats = [
  {
    icon: (
      <ChefHatIcon />
    ),
    value: '15+',
    description: 'Years of Baking'
  },
  {
    icon: (
      <StorefrontIcon />
    ),
    value: '350+',
    description: 'Outlets'
  },
  {
    icon: (
      <CityIcon />
    ),
    value: '125+',
    description: 'Cities'
  },
  {
    icon: (
      <ClockClockwiseIcon />
    ),
    value: '7 min',
    description: 'Live Cakes'
  }
]

const gallerySections = [
  {
    images: [
      {
        src: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798500147/gallery02.avif',
        alt: 'Coastal cliffs and ocean view'
      }
    ]
  },
  {
    type: 'grid',
    images: [
      {
        src: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798498836/gallery1.avif',
        alt: 'Silhouettes on beach'
      },
      {
        src: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798499165/gallery3.avif',
        alt: 'Snowy mountain peaks'
      },
      {
        src: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798499265/gallery6.avif',
        alt: 'Rolling green hills'
      },
      {
        src: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798500773/gallery16.avif',
        alt: 'Sunset landscape'
      }
    ]
  },
  {
    type: 'grid',
    images: [
      {
        src: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798499761/gallery9.avif',
        alt: 'Silhouettes on beach'
      },
      {
        src: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798499892/gallery0.avif',
        alt: 'Snowy mountain peaks'
      },
      {
        src: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798500402/gallery14.avif',
        alt: 'Rolling green hills'
      },
      {
        src: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798500957/cupxcake.avif',
        alt: 'Sunset landscape'
      }
    ]
  },
  {
    images: [
      {
        src: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798500589/gallery15.avif',
        alt: 'Coastal cliffs and ocean view'
      }
    ]
  }
]

const featuresList = [
  {
    icon: (
      <ClockClockwiseIcon />
    ),
    title: 'Live Kitchen',
    description:
      "Watch your cake being made fresh, in about 7 minutes.",
    cardBorderColor: 'ring-destructive/40 hover:ring-destructive',
    avatarTextColor: 'text-destructive',
    avatarBgColor: 'bg-destructive/10'
  },
  {
    icon: (
      <CakeIcon />
    ),
    title: '3D Designer Cakes',
    description:
      'Custom shapes and designs for birthdays and special occasions.',
    cardBorderColor: 'ring-green-600/40 hover:ring-green-600 dark:ring-green-400/40 dark:hover:ring-green-400',
    avatarTextColor: 'text-green-600 dark:text-green-400',
    avatarBgColor: 'bg-green-600/10 dark:bg-green-400/10'
  },
  {
    icon: (
      <MagnifyingGlassIcon />
    ),
    title: 'Wide Dessert Range',
    description:
      'Cupcakes, French macarons, tarts, brownies, cheesecakes and cannoli.',
    cardBorderColor: 'ring-amber-600/40 hover:ring-amber-600 dark:ring-amber-400/40 dark:hover:ring-amber-400',
    avatarTextColor: 'text-amber-600 dark:text-amber-400',
    avatarBgColor: 'bg-amber-600/10 dark:bg-amber-400/10'
  },
  {
    icon: (
      <PlantIcon />
    ),
    title: 'Pure Vegetarian',
    description:
      'A vegetarian menu the whole family can share.',
      cardBorderColor: 'ring-primary/40 hover:ring-primary',
      avatarTextColor: 'text-primary',
      avatarBgColor: 'bg-primary/10'

  },
  {
    icon: (
      <CoffeeIcon />
    ),
    title: 'Cafe Favourites',
    description:
      'Pizzas, pasta, burgers, waffles and hot and cold beverages.',
    cardBorderColor: 'ring-sky-600/40 hover:ring-sky-600 dark:ring-sky-400/40 dark:hover:ring-sky-400',
    avatarTextColor: 'text-sky-600 dark:text-sky-400',
    avatarBgColor: 'bg-sky-600/10 dark:bg-sky-400/10'
  },
  {
    icon: (
      <NavigationArrowIcon />
    ),
    title: 'Near You',
    description:
      'Hundreds of outlets across India, with a presence abroad too.',
    cardBorderColor: 'ring-primary/40 hover:ring-primary',
    avatarTextColor: 'text-primary',
    avatarBgColor: 'bg-primary/10'
  }
]

const blogPosts = [
  {
    title: 'A family business grows up',
    description: 'The incredible business trajectory of 7th Heaven, one of India’s largest bakery chains.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfom7UNGhm3KnUgSvlhI37atZyrRJiE7F9xSSgg0I1ZA&s=10',
    imageAlt: 'ThePrint',
    date: '30 November, 2021 02:32 pm IST',
    category: 'Founders',
    author: 'PR Spot',
    authorLink: 'https://theprint.in/author/pr-spot/',
    blogLink: 'https://theprint.in/theprint-valuead-initiative/the-incredible-business-trajectory-of-7th-heaven-one-of-indias-largest-bakery-chains/774180/',
    categoryLink: '#'
  },
  {
    title: 'From online orders to stores',
    description: 'The Journey of 7th Heaven - From an Online Business to India’s Largest & most well spread Bakery Chain.',
    imageUrl: 'https://technopark.in/storage/company/16747913120425008001_Asianet.jpg',
    imageAlt: 'Asianet',
    date: 'Nov 02 2020, 07:38 PM IST',
    category: 'Our Story',
    author: 'Team Asianet Newsable',
    authorLink: 'https://newsable.asianetnews.com/author/team-asianet-newsable',
    blogLink: 'https://newsable.asianetnews.com/business/the-journey-of-7th-heaven-from-an-online-business-to-india-s-largest-most-well-spread-bakery-chain-qj69yq',
    categoryLink: '#'
  },
  {
    title: 'The journey of 7th Heaven - From an online business to India’s largest & most well-distributed bakery chain',
    description: 'Ranging from elaborate 3D-designer cakes to desserts like macaroons and mug cakes, the dessert chain has an impressive menu packed with a plethora of options.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8JFnwqO80fJ-nSWP9l-zUQna1MvgL-8wLLjPvrUU0pg&s=10',
    imageAlt: 'hindustantimes',
    date: 'Nov 2, 2020, 18:51:11 IST',
    category: 'Our Story',
    author: 'HT Correspondent',
    authorLink: 'https://www.hindustantimes.com/author/ht-correspondent-101608310334880',
    blogLink: 'https://www.hindustantimes.com/brand-post/the-journey-of-7th-heaven-from-an-online-business-to-india-s-largest-most-well-distributed-bakery-chain/story-Ik0uSsdQZk71JWdssb2rqL.html',
    categoryLink: '#'
  },
  {
    title: 'The 7th Heaven Way - How a family run cake shop rose to become the largest and most well spread bakery chain in India',
    description: 'With the launch of their first international store in Dubai, the journey has begun internationally.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUy_z9mr8HNBcT2-FeWMDQlLdSJYSSK-vszLJMADK2jA&s=10',
    imageAlt: 'DNA',
    date: 'Nov 03, 2020, 02:36 PM IST',
    category: 'Our Story',
    author: 'DNA Web Team',
    authorLink: 'https://www.dnaindia.com/authors/dna-web-team',
    blogLink: 'https://www.dnaindia.com/business/report-the-7th-heaven-way-how-a-family-run-cake-shop-rose-to-become-the-largest-and-most-well-spread-bakery-chain-in-india-2854083',
    categoryLink: '#'
  },
  {
    title: 'How this Psychology teacher turned entrepreneur saw sweet success with her chain of dessert stores',
    description: 'Swati Chugh runs 7th Heaven a dessert chain that has 150 stores in 75 cities and 21 states.',
    imageUrl: 'https://images.yourstory.com/cs/4/8e7cc4102d6c11e9aa979329348d4c3e/Untitleddesign28-1589800293544.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1200&q=75',
    imageAlt: 'YourStory',
    date: 'Tuesday May 19, 2020',
    category: 'Founders',
    author: 'Rekha Balakrishnan',
    authorLink: 'https://yourstory.com/author/rekha-balakrishnan',
    blogLink: 'https://yourstory.com/herstory/2020/05/teacher-woman-entrpreneur-desserts-chain',
    categoryLink: '#'
  },

]

const testimonials: TestimonialItem[] = [
  {
    name: 'Delnaaz Irani',
    role: 'Film & TV Shows Actress',
    company: 'Orbit',
    avatar: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798504230/di.jpg',
    rating: 4,
    content: "I wish you all the very best and keep spreading happiness and sweetness through your cupcakes and delicacies and desserts, and yes, you have to send me 175 cupcakes."
  },
  {
    name: 'Vindu Dara Singh',
    role: 'Actor',
    avatar: 'https://res.cloudinary.com/dzsftowb/image/upload/v1798504091/vds.jpg',
    rating: 5,
    content: "Wherever I go, whichever city, so many places I keep seeing those beautiful cake shops, beautiful outlets, and I hope that very soon you're going to touch that magical figure of 200."
  }
]

const contactInfo = [
  {
    title: 'Franchise Enquiries',
    icon: (
      <ClockIcon />
    ),
    description: 'Monday-Friday\n9:00 am to 9:00 pm'
  },
  {
    title: 'Flexible Formats',
    icon: (
      <BriefcaseIcon />
    ),
    description: 'Classic to Cafe models, from 300 to 600 sq ft'
  },
  {
    title: 'Our Address',
    icon: (
      <MapPinIcon />
    ),
    description: 'Unit No. 11, Shankala Industrial Estate, Gogate Wadi, Aarey Road, near Goregaon Station (E), Mumbai 400063, India'
  },
  {
    title: 'Get in Touch',
    icon: (
      <PhoneIcon />
    ),
    description: '+91 9372794027\n+91 8879448372'
  }
]

const HeroSection41Block = () => {
  return (
    <div className='overflow-x-hidden'>
      {/* Header Section */}
      <Header navigationData={navigationData} />

      {/* Main Content */}
      <main className='flex flex-col pt-17.5'>
        <HeroSection menudata={menudata} />
      </main>
    </div>
  )
}

const AboutUsPage01Block = () => {
  return <AboutUs stats={stats} />
}

const GalleryComponent01Block = () => {
  return <Gallery sections={gallerySections} />
}

const FeaturesSection01Block = () => {
  return <Features featuresList={featuresList} />
}

const BlogComponent15Block = () => {
  return <Blog blogPosts={blogPosts} />
}

const TestimonialsComponent18Block = () => {
  return <TestimonialsComponent testimonials={testimonials} />
}

const ContactUsPage01Block = () => {
  return <ContactUs contactInfo={contactInfo} />
}

const FooterComponent01Block = () => {
  return <Footer />
}

const HomePage = () => {
  return (
    <div className='flex flex-col'>
      <HeroSection41Block />

      <AboutUsPage01Block />

      <GalleryComponent01Block />

      <FeaturesSection01Block />

      <BlogComponent15Block />

      <TestimonialsComponent18Block />

      <ContactUsPage01Block />

      <FooterComponent01Block />
    </div>
  )
}

export default HomePage
