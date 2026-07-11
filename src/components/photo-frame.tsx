import { resume } from '#/data/resume'
import { Badge } from '#/components/ui/badge'
import { Star } from 'lucide-react'

function PhotoFrame() {
  return (
    <div className="relative mx-auto w-64 max-w-full sm:w-80 lg:w-[360px]">
      <div className="relative aspect-4/5 overflow-hidden border-3 border-ink bg-gold shadow-brutal-xl">
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <span className="text-6xl">👨‍💻</span>
          <span className="font-display text-2xl">{resume.name}</span>
          <span className="border-2 border-ink bg-paper px-2 py-1 text-xs font-bold shadow-brutal-sm">
            {resume.title}
          </span>
        </div>
        <img
          src={resume.photoUrl}
          alt=""
          className="absolute inset-0 size-full object-cover"
          ref={(el) => {
            if (el && el.complete && el.naturalWidth === 0) {
              el.style.display = 'none'
            }
          }}
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
      </div>
      <Badge
        color="coral"
        className="absolute -top-4 -right-3 rotate-3 uppercase"
      >
        {resume.subTitle}
      </Badge>
      <span className="absolute -bottom-4 -left-3 inline-flex -rotate-6 border-2 border-ink bg-blue p-2 text-white shadow-brutal-sm">
        <Star className="size-5 fill-gold text-ink" />
      </span>
    </div>
  )
}

export default PhotoFrame
