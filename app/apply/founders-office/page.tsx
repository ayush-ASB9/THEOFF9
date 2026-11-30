import type { Metadata } from 'next'
import ApplyForm from '../../apply-form'

export const metadata: Metadata = {
  title: "Founder's Office Intern | THEOFF9 Careers",
  description: "Apply for THEOFF9's Founder's Office Intern role.",
}

export default function FoundersOfficePage() {
  return <ApplyForm roleKey="founders-office" />
}
