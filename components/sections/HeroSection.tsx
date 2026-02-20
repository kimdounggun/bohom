import Image from 'next/image'
import { Profile } from '@/types'

interface HeroSectionProps {
  profile: Profile
}

export default function HeroSection({ profile }: HeroSectionProps) {
  const hasImage = !!profile.profile_image_url

  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center overflow-hidden bg-gradient-to-b from-primary-50 via-white to-slate-50">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%230ea5e9\' fill-opacity=\'0.04\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <div
          className={`flex flex-col ${hasImage ? 'lg:flex-row lg:items-center lg:gap-16' : ''}`}
        >
          <div className={`${hasImage ? 'lg:flex-1 lg:order-1' : ''}`}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 mb-4 tracking-tight">
              {profile.name}
            </h1>
            {profile.title && (
              <p className="text-xl md:text-2xl text-primary-600 mb-6 font-medium">
                {profile.title}
              </p>
            )}
            {profile.introduction && (
              <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {profile.introduction}
              </p>
            )}
          </div>

          {hasImage && (
            <div className="mt-12 lg:mt-0 lg:flex-1 lg:order-2 lg:flex lg:justify-end">
              <div className="relative w-full max-w-md mx-auto lg:mx-0 lg:max-w-none aspect-[3/4] lg:aspect-[4/5] max-h-[70vh]">
                <div className="absolute inset-0 rounded-2xl overflow-hidden border-2 border-white shadow-xl ring-1 ring-slate-200/50">
                  <Image
                    src={profile.profile_image_url}
                    alt={profile.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
