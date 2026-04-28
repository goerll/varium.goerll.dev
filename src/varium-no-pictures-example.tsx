import { VariantPicker } from './VariantPicker.min.js'
import { variants } from './TestimonialsSection.variants'

export function VariumNoPicturesExample() {
  return (
    <>
      {/* VARIUM:START slot="testimonials" */}
      <VariantPicker variants={variants} slot="testimonials" defaultVariant="Quiet Band" />
      {/* VARIUM:END */}
    </>
  )
}
