import Image from 'next/image'
import { PlaceHolderImages } from '@/lib/placeholder-images'

const AppLogo = () => {
  const logoImage = PlaceHolderImages.find(p => p.id === 'logo');

  return (
    <div className="flex items-center gap-3">
      {logoImage && (
        <Image
          src={logoImage.imageUrl}
          alt={logoImage.description}
          width={40}
          height={40}
          className="rounded-lg"
          data-ai-hint={logoImage.imageHint}
        />
      )}
      <span className="text-xl font-bold tracking-tight text-primary font-headline">
        WebOnboard
      </span>
    </div>
  )
}

export default AppLogo
